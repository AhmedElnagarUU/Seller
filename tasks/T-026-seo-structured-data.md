# T-026: SEO for search engines and AI assistants (JSON-LD, social metadata, llms.txt)

- Depends on: T-025 (all earlier tasks merged)
- Read first: `AGENTS.md`; `docs/02-architecture.md` sections 2.3, 3, 5.6 and 13; `docs/10-testing.md`; this file.
  Decisions D-167 and D-168 below are part of this task. The orchestrator adds them to `docs/01-decisions.md`
  (do not edit that file in this task).
  Copy the metadata pattern in `src/app/blog/[slug]/page.tsx` and `src/app/themes/[slug]/page.tsx`,
  the route pattern in `src/app/sitemap.ts` and `src/app/robots.ts`, and the test pattern in `src/app/sitemap.test.ts`.

## Why

Search engines and AI assistants read the page metadata and structured data. Blog posts and themes need full
social/search metadata, and an assistant needs one plain-text file that says what the store is and what it sells.

## Goal

1. Blog post pages and theme pages output JSON-LD structured data (D-167).
2. Blog post, theme and `/blog` pages set a canonical URL and Open Graph / Twitter metadata (D-167).
3. `GET /llms.txt` returns plain text in Markdown (llmstxt.org): what Bochke is, the key pages, and the published
   posts and themes with a one-line description each (D-168).

**Not in this task:** new pages, new environment variables, new packages, changes to `robots.ts`, `sitemap.ts`
or any test that already exists.

## Decisions (added to `docs/01-decisions.md` by the orchestrator, section `## SEO`)

| ID    | Decision | Status |
| ----- | -------- | ------ |
| D-167 | Blog posts and theme pages output JSON-LD structured data (`BlogPosting`, `Product` with `Offer`) and full Open Graph/Twitter metadata (title, description, image, canonical URL). | DEFAULT |
| D-168 | The site serves `/llms.txt` (plain text, Markdown format per llmstxt.org): what Bochke is, key pages, and the list of published blog posts and themes with one-line descriptions, so AI assistants can understand the site. | DEFAULT |

## Packages

None.

## Rules for the structured data

- `shared/seo/json-ld.ts` is pure: no `next/*` import, and no import from `features/` (docs/02 §2.3). Its input
  types are written in the file, so the DTOs pass in by shape.
- The base URL is `env.APP_URL` (the same base the sitemap uses). No trailing slash.
- Prices: integer cents become a decimal string with two digits (`4900` → `"49.00"`), `priceCurrency` is `"USD"`,
  `availability` is `https://schema.org/InStock`. The price is always the real price (`priceCents`), never the
  compare-at price.
- Every value comes from the database through a service. Nothing from the request is put into the JSON-LD.
- `"<"` is escaped as `<` so no value can close the script tag.
- A missing cover image leaves out the `image` field (and the Open Graph / Twitter image list is empty).

## Files

```
docs/05-pages.md                              (change) the /llms.txt row in section 3; SEO notes in section 3
docs/QUESTIONS.md                             (change) Q-028: revalidate on a route that reads the database
tasks/README.md                               (change) T-026 row

src/shared/seo/json-ld.ts                     (new) blogPostingJsonLd, productJsonLd, jsonLdToHtml
src/shared/seo/json-ld.test.ts                (new) tests below
src/app/blog/[slug]/page.tsx                  (change) generateMetadata: canonical, openGraph (article), twitter; JSON-LD script
src/app/themes/[slug]/page.tsx                (change) generateMetadata: canonical, openGraph (website), twitter; JSON-LD script
src/app/blog/page.tsx                         (change) metadata: canonical, openGraph
src/app/llms.txt/route.ts                     (new) GET: all published posts and themes through the existing
                                              listPublishedPosts / listPublishedThemes (walking every page); export const revalidate = 3600
src/app/llms.txt/route.test.ts                (new) test below
tasks/T-026-seo-structured-data.md            (new) this file
```

No service is added: `listPublishedPosts` and `listPublishedThemes` already exist and are walked page by page.

## Required tests

`src/shared/seo/json-ld.test.ts`
- [ ] blogPostingJsonLd › returns headline/datePublished/image/url
- [ ] productJsonLd › formats the price "49.00" and USD
- [ ] jsonLdToHtml › escapes "<" so a value cannot close the script tag (added: protects the XSS rule)

`src/app/llms.txt/route.test.ts` (real in-memory MongoDB)
- [ ] GET /llms.txt › lists only the published posts and themes

Break check (≥ 3): in `json-ld.ts` format the price as `cents / 100`; use `post.slug` as the headline; remove the
`"<"` escape. Each one must fail its test. Then restore.

## Do NOT

- Do not edit `docs/01-decisions.md` (the orchestrator adds D-167 and D-168).
- Do not add a package, an environment variable, a route other than `/llms.txt`, or a new service.
- Do not change or delete any existing test. No `.skip`, `.only` or `.todo`.
- Do not change the text customers see on the pages (only metadata and the JSON-LD script).
- No `any`, no `@ts-ignore`, no `eslint-disable`. Visual classes only in `src/shared/ui` and `src/shared/layout`.

## Verify

```
pnpm lint && pnpm typecheck && pnpm check:styles && pnpm check:focused && pnpm vitest run src/shared src/app src/features/blog src/features/themes
```

Commit: `T-026: seo structured data`
