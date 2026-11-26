# T-022: Live demo opens the demo site in a new tab (no preview page, D-153)

- Depends on: T-021 (all earlier tasks merged)
- Read first: `AGENTS.md`; `docs/01-decisions.md` D-153 (added with this task) and D-061 (replaced by D-153);
  `docs/00-product.md` 3.1 item 4; `docs/05-pages.md` section 3 (`/themes/[slug]`); `docs/10-testing.md` (E2E flow 1);
  `docs/DECISION-JOURNAL.md` 2.6. Copy the existing button pattern in `src/shared/ui/ButtonAnchor.tsx` and `ButtonLink.tsx`.

## Why

The owner decided (2026-11-23) that the live demo is no longer shown inside the store. T-019 built a preview page
(`/themes/[slug]/preview`) that frames the demo in an iframe. Demo sites often block being framed, and the page was more
code for little gain. The "Live demo" button now opens `theme.demoUrl` in a new browser tab.

## Goal

1. The "Live demo" button on the theme page (`/themes/[slug]`) is a plain link to `theme.demoUrl`, opened in a new tab
   (`target="_blank" rel="noopener noreferrer"`). It is shown only when `demoUrl` is set. The text stays "Live demo".
2. The preview page, its layout, its components and the iframe helpers are deleted. Nothing in `src` or `e2e` refers to them.
3. The e2e storefront test checks the link (href, target, rel) instead of the preview page.

**Not in this task:** any change to the theme model, the theme schema or the admin theme form (the "Demo URL" field and
the https check already exist and already save `demoUrl`). No new route, no new environment variable, no new text.

## Packages

None.

## Files

```
docs/01-decisions.md                     (already updated with this task: D-153, D-061 replaced)
docs/00-product.md                       (already updated with this task: 3.1 item 4)
docs/05-pages.md                         (already updated with this task: preview row removed, Live demo row)
docs/10-testing.md                       (already updated with this task: E2E flow 1)
docs/DECISION-JOURNAL.md                 (already updated with this task: 2.6)
FLOW.md                                  (already updated with this task: the diagram labels)
tasks/T-019-account-info-pages-seo.md    (already updated with this task: note under the title)

src/shared/ui/ButtonAnchor.tsx                       (change) optional target="_blank" prop; rel always has noopener noreferrer then
src/features/themes/components/ThemeDetail.tsx        (change) "Live demo" = ButtonAnchor href={demoUrl} target="_blank"
src/shared/config/security-headers.ts                 (change) comment only: the preview sentence removed
e2e/storefront.spec.ts                                (change) the two tests in the Required tests list below

DELETE src/app/themes/[slug]/preview/page.tsx
DELETE src/app/themes/[slug]/preview/layout.tsx
DELETE src/features/themes/components/DemoPreview.tsx
DELETE src/shared/layout/PreviewBar.tsx
DELETE src/shared/ui/EmbedFrame.tsx
DELETE src/shared/layout/FullScreenFrame.tsx
```

`ButtonAnchor.tsx` change, exactly:

- Add the prop `target?: "_blank"`, passed to the `<a>`.
- When `target` is `"_blank"`, the `rel` attribute always contains `noopener` and `noreferrer`. A `rel` given by the caller is kept
  (its values are added to these two, no duplicates). When `target` is not `"_blank"`, `rel` is passed through unchanged.
- Nothing else changes.

## Required tests

`e2e/storefront.spec.ts` (Playwright; not run in this task's gates, see Verify)
- [ ] a visitor filters by category, opens a theme and finds its live demo link → `/themes`, choose the first category in "Category", click "Apply" → only the first theme's card is visible; open it; the link "Live demo" has `href` `https://example.com/demo`, `target` `_blank`, and `rel` containing `noopener`
- [ ] a theme without a demo URL has no live demo link → `/themes/<second slug>` shows its heading; there is no link "Live demo"

The two tests were renamed because their old names no longer described them (the preview page is gone).

Break check (≥ 3, for the unit/e2e-level checks that can run here, see Verify): remove `target` from the `<a>` in `ButtonAnchor`;
drop `noreferrer` from the `rel` when `target` is `_blank`; point the button back at `/themes/<slug>/preview`.
(The e2e tests cannot run here without the full stack; the break check is done by reading the code, and is noted in the report.)

## Do NOT

- Do not add a preview page, a route, an iframe, a device switch or a new environment variable.
- Do not change the theme model, `theme.schemas.ts`, the admin `ThemeForm.tsx` or any test that is not listed above.
- Do not change the text "Live demo", or any other text the customer sees.
- Do not add `target="_blank"` to any other link or button.
- Do not delete or change `docs/QUESTIONS.md` history or old task files (T-019 is kept as history; only its note is added).
- No `any`, no `@ts-ignore`, no `eslint-disable`.

## Verify

```
pnpm lint && pnpm typecheck && pnpm check:styles && pnpm test
grep -rn "preview\|EmbedFrame\|PreviewBar\|FullScreenFrame\|DemoPreview" src e2e
```

The grep must show no reference (the react-email `<Preview>` component in `src/features/emails/templates/` is unrelated and is ignored).
Playwright (`pnpm e2e`) needs the full stack (MongoDB, storage, the app server) and is run in CI, not here.

Commit: `T-022: live demo opens the demo site in a new tab`
