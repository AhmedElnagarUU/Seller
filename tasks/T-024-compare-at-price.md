# T-024: Compare-at price (struck-through old price, "Save N%")

- Depends on: T-023 (all earlier tasks merged)
- Read first: `AGENTS.md`; `docs/01-decisions.md` D-163 (added with this task); `docs/03-data-model.md` themes table;
  `docs/02-architecture.md` sections 5 and 9; `docs/10-testing.md`.
  Copy the price handling in `src/features/themes/theme.schemas.ts`, the mapper pattern in `theme.mapper.ts`
  and the field pattern in `ThemeForm.tsx`.

## Why

The owner decided that a theme can show a discount, like most online stores: ~~$79~~ $49 "Save 37%".
It is display only. Customers always pay `priceCents`.

## Goal

1. A theme has an optional `compareAtPriceCents` (integer cents, `null` by default). When set it must be higher than `priceCents`.
2. The admin theme form has a field "Compare-at price (optional)" after Price (hint: "Shown struck through. Leave empty for no discount."), prefilled on edit.
3. The theme card, the theme page and the admin theme table show a `PriceTag`: when the compare-at price is higher than the
   price, the compare-at price struck through, the real price and a "Save N%" badge (N rounded down). Otherwise only the price.

**Not in this task:** coupons, checkout, orders, wallet payments and Polar sync. They keep using `priceCents` only.
No new route, no new environment variable, no new package.

## Packages

None.

## Files

```
docs/01-decisions.md                          (already updated with this task: D-163)
docs/03-data-model.md                         (already updated with this task: themes table)
tasks/README.md                               (already updated with this task: T-024 row)

src/features/themes/theme.model.ts            (change) compareAtPriceCents: { type: Number, default: null }
src/features/themes/theme.schemas.ts          (change) optional form field compareAtPrice (dollars as text) → compareAtPriceCents
src/features/themes/theme.types.ts            (change) compareAtPriceCents: number | null on card, admin and admin list DTOs
src/features/themes/theme.mapper.ts           (change) map the field in card, admin and admin list DTOs
src/features/themes/theme.repository.ts       (change) ThemeFields includes compareAtPriceCents
src/features/themes/theme.service.ts          (change) toFields saves it (create and update)
src/features/themes/theme.actions.ts          (change) readThemeValues reads "compareAtPrice"
src/features/themes/components/ThemeCard.tsx          (change) PriceTag size sm
src/features/themes/components/ThemeDetail.tsx        (change) PriceTag size lg
src/features/themes/components/admin/ThemeForm.tsx    (change) the new field
src/features/themes/components/admin/ThemeTable.tsx   (change) PriceTag size sm
src/shared/lib/money.ts                       (change) discountPercent(priceCents, compareAtPriceCents): number | null
src/shared/lib/money.test.ts                  (change) tests below
src/shared/ui/PriceTag.tsx                    (new) <del> old price, <ins> price, Badge success "Save N%"; sr-only "Was" / "Now"
src/shared/test/factories.ts                  (change) compareAtPriceCents: null by default
src/features/themes/theme.schemas.test.ts     (change) tests below
src/features/themes/theme.service.test.ts     (change) tests below, and `compareAtPriceCents: null` in the `buildInput` helper
```

Rules for the schema: empty (or missing) → `null`. When set: same range as the price ($1.00–$1,000.00, `PRICE_MESSAGE`)
and greater than the price, otherwise a field error on `compareAtPrice`: "The compare-at price must be higher than the price."

## Required tests

`src/shared/lib/money.test.ts`
- [ ] discountPercent › returns null when there is no compare-at price or it is not higher than the price
- [ ] discountPercent › rounds down (4900 vs 7900 → 37)

`src/features/themes/theme.schemas.test.ts`
- [ ] themeInputSchema › accepts an empty compare-at price as null and a higher one in cents
- [ ] themeInputSchema › rejects a compare-at price that is not higher than the price (exact message)

`src/features/themes/theme.service.test.ts` (real in-memory MongoDB)
- [ ] createTheme/updateTheme › saves and clears compareAtPriceCents
- [ ] getPublishedThemeBySlug › returns compareAtPriceCents in the DTO

Break check (≥ 3): drop the "higher than" check in the schema; drop the field in the mapper; round instead of floor in `discountPercent`.

## Do NOT

- Do not change coupons, checkout, orders, wallet payments or the Polar sync.
- Do not add a route, an environment variable or a package.
- Do not change or delete any existing test (only add the new ones and the `buildInput` default).
- No `any`, no `@ts-ignore`, no `eslint-disable`.

## Verify

```
pnpm lint && pnpm typecheck && pnpm check:styles && pnpm check:focused && pnpm test
```

Commit: `T-024: compare-at price`
