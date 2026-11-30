# 01 — Decision log

Every decision about the product and the tech is written here with a number.
Agents must follow these decisions. Only the owner can change one.

**Status meanings**

- **LOCKED**: the owner decided. Do not question it.
- **DEFAULT**: the planner chose it and the owner has not objected yet. Treat it as locked
  unless the owner changes it.
- **OPEN**: not decided yet. Nobody may build anything that depends on it.

When a decision changes, do not delete it. Mark it `REPLACED by D-xxx` and add a new one.

---

## Business

| ID    | Decision                                                                                                                                                                                             | Status |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| D-001 | Single seller (the owner). No marketplace, no other sellers.                                                                                                                                         | LOCKED |
| D-002 | Only paid themes. No free themes.                                                                                                                                                                    | LOCKED |
| D-003 | One-time purchase per theme. No subscriptions, no all-access plan.                                                                                                                                   | LOCKED |
| D-004 | Buying a theme gives **lifetime updates**: the buyer can download every current and future version.                                                                                                  | LOCKED |
| D-005 | Updates are delivered by **email notification + manual download**. No automatic updates in WordPress, no license keys in the MVP.                                                                    | LOCKED |
| D-006 | One license type: "use on unlimited sites you own or build for clients". The database still stores a `licenseType` field (only value: `"standard"`) so tiers can be added later.                     | LOCKED |
| D-007 | No shopping cart. One checkout buys exactly one theme.                                                                                                                                               | LOCKED |
| D-008 | Currency: USD only. Prices are stored as integer cents.                                                                                                                                              | LOCKED |
| D-009 | Coupons are included in the MVP (percent or fixed amount, all or selected themes, optional expiry and usage limit).                                                                                  | LOCKED |
| D-010 | Every theme version has a changelog. It is shown on the theme page and used in update emails.                                                                                                        | LOCKED |
| D-011 | A refund removes the buyer's access to that theme automatically.                                                                                                                                     | LOCKED |
| D-012 | Admin can grant a theme to a customer manually (no payment).                                                                                                                                         | LOCKED |
| D-013 | English only. Left-to-right only.                                                                                                                                                                    | LOCKED |
| D-014 | Only a **full** refund removes access. A partial refund (e.g. a goodwill discount after purchase) keeps access.                                                                                      | LOCKED |
| D-015 | A theme version can never be deleted and its zip can never be replaced. A wrong upload is fixed by uploading a new, higher version. A new version number must be higher than the current latest one. | LOCKED |
| D-016 | When a theme is unpublished it disappears from the store, but people who own it can still download it and still get update emails.                                                                   | LOCKED |
| D-017 | A theme's slug (its URL part) can be changed only while the theme is a draft. After first publish it is fixed.                                                                                       | LOCKED |
| D-018 | Changed by the owner on 2026-11-17. Every field of a coupon can be changed after creation (code, type, value, themes, expiry date, usage limit, active), and a coupon can be deleted, also when orders used it. Orders keep their own amounts and a copy of the code. | LOCKED |
| D-019 | Changelog entries are structured: each line has a type (`new`, `improved`, `fixed`, `removed`) and a short text.                                                                                     | LOCKED |

## Egyptian wallet payments

| ID    | Decision                                                                                                                                                                                                                                                                     | Status  |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| D-100 | **Superseded by D-171 (hidden, code kept).** Customers whose country is Egypt can pay with an Egyptian wallet (Vodafone Cash, InstaPay, …) by **manual transfer**. Polar does not support these wallets. The owner checks the transfer and approves or rejects it in the admin panel. There is no wallet API integration. | LOCKED  |
| D-101 | **Superseded by D-171 (hidden, code kept).** Wallet price in EGP = `ceil(USD price after coupon × exchange rate)` in **whole pounds**. The exchange rate is set by the admin in Settings. The EGP amount is fixed on the payment request when it is created.                                                              | DEFAULT |
| D-102 | Each user has a `country` (ISO code, e.g. `EG`). Email registration asks for it (pre-selected from the `cf-ipcountry` request header when present). Google users without a country are asked at their first checkout. It can be changed in Settings.                         | DEFAULT |
| D-103 | We have our own checkout page `/checkout/[slug]` for every customer. Coupons are typed and checked **there by our server**, for both methods. Polar receives the matching discount id; customers cannot type codes on Polar's page.                                          | LOCKED  |
| D-104 | The transfer screenshot is stored in the **private** bucket. Only the admin can view it, through a signed URL.                                                                                                                                                               | DEFAULT |
| D-105 | **Superseded by D-171 (hidden, code kept).** A wallet order is refunded by hand: the owner returns the money outside the site, then clicks "Mark as refunded", which removes access.                                                                                                                                      | LOCKED  |

## Customer engagement

| ID    | Decision                                                                                                                                                                                                     | Status  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| D-110 | Customers can **favorite themes** and **follow categories**.                                                                                                                                                 | LOCKED  |
| D-111 | In-app notification center (bell + page) for every customer. Email copies follow the per-type switches in `00-product.md` 3.7. Payment and feedback-reply emails cannot be turned off.                       | LOCKED  |
| D-112 | Admin announcements: audience = all customers, owners of one theme, or one customer. Optional email copy, only to customers with announcement emails on.                                                     | LOCKED  |
| D-113 | Feedback inbox: logged-in customers send feedback (subject + message); admin reads, replies (as notification + email) and resolves.                                                                          | LOCKED  |
| D-114 | Best sellers are ranked by `themes.stats.salesCount` (paid, non-refunded orders, both methods). Shown on the home page and the customer dashboard.                                                           | LOCKED  |
| D-115 | Search = case-insensitive "contains" match on theme name and tagline (escaped regex), plus category filter and sort. No search engine.                                                                       | DEFAULT |
| D-116 | Notifications to many people (new version, new theme in category, announcement) are created by a **notification job** processed in batches by the cron route, never inside the admin's request.              | DEFAULT |
| D-117 | Unsubscribe = the settings link in the email footer (login needed). No one-click unsubscribe token in the MVP.                                                                                               | DEFAULT |
| D-118 | Bulk emails use Resend's batch API (100 per request) with an idempotency key per batch. In-app notifications are always created; emails follow the user's switches. Admins never receive bulk notifications. | DEFAULT |
| D-119 | `EMAIL_TRANSPORT=console` prints emails instead of sending them (local development, E2E). Refused when `APP_ENV=production`.                                                                                | DEFAULT |

## Admin

| ID    | Decision                                                                                                                                                                               | Status  |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| D-120 | Admin can **disable / enable** customer accounts. A disabled user cannot log in and all their sessions are deleted. Their data stays.                                                  | LOCKED  |
| D-121 | Disabling is built with a `disabled` user field and a Better Auth session hook that refuses new sessions for disabled users. Verified (better-auth 1.7.17): `databaseHooks.session.create.before` throws `APIError("FORBIDDEN", { message: "ACCOUNT_DISABLED" })` for disabled users. | DEFAULT |
| D-122 | Admin can revoke **any** ownership (not only grants), with a reason.                                                                                                                   | LOCKED  |
| D-123 | Activity log of important events (list in `00-product.md` 4.8). Kept for 1 year. Downloads are counted, not logged there.                                                              | LOCKED  |
| D-124 | Revenue is always reported **per currency** (USD and EGP separately). Never converted or added together.                                                                               | DEFAULT |

## Accounts

| ID    | Decision                                                                                                             | Status |
| ----- | -------------------------------------------------------------------------------------------------------------------- | ------ |
| D-020 | Auth library: **Better Auth**.                                                                                       | LOCKED |
| D-021 | Login methods: **email + password** and **Google**. No magic link.                                                   | LOCKED |
| D-022 | Customers must have an account to buy. No guest checkout.                                                            | LOCKED |
| D-023 | Email must be verified before buying. (Google accounts count as verified.)                                           | LOCKED |
| D-024 | Roles: `customer` and `admin` only. Admin accounts are the emails listed in the `ADMIN_EMAILS` environment variable. | LOCKED |

## Payments

| ID    | Decision                                                                                                                                                                                                                                | Status |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| D-030 | Payment provider: **Polar**. It may be replaced later.                                                                                                                                                                                  | LOCKED |
| D-031 | **MongoDB is the source of truth** for themes, orders, ownership and coupons. Polar only takes the payment and tells us about it by webhook.                                                                                            | LOCKED |
| D-032 | All Polar code lives behind a `PaymentProvider` interface. No other part of the code imports the Polar SDK directly. This makes replacing Polar a one-folder change.                                                                    | LOCKED |
| D-033 | Themes and coupons are created only in **our** admin panel. Our server creates or updates the matching Polar product and discount through the Polar API and stores the Polar IDs. Nobody edits products in the Polar dashboard by hand. | LOCKED |
| D-034 | Ownership is granted **only** by: the Polar webhook, an admin approving a wallet payment, or an admin grant. Never by the checkout success page.                                                                                        | LOCKED |
| D-035 | Webhooks are verified by signature and handled idempotently (the same event processed twice changes nothing).                                                                                                                           | LOCKED |
| D-036 | We do not use Polar's built-in "benefits" (file downloads, license keys). We deliver files ourselves.                                                                                                                                   | LOCKED |

## Tech stack

| ID    | Decision                                                                                                                                                                                                                                                                                                                    | Status                |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| D-040 | Framework: **Next.js** (App Router) with TypeScript in strict mode. The exact version is pinned in T-001.                                                                                                                                                                                                                   | LOCKED                |
| D-041 | Database: **MongoDB** with **Mongoose**.                                                                                                                                                                                                                                                                                    | LOCKED                |
| D-042 | Styling: **Tailwind CSS only**. No component library (no shadcn, MUI, etc.). We build our own small set of UI components.                                                                                                                                                                                                   | LOCKED                |
| D-043 | Input validation: **zod**.                                                                                                                                                                                                                                                                                                  | LOCKED                |
| D-044 | Package manager: **pnpm**.                                                                                                                                                                                                                                                                                                  | LOCKED                |
| D-045 | Tests: **Vitest** for unit tests. **Playwright** for a few end-to-end tests of the main flows.                                                                                                                                                                                                                              | LOCKED                |
| D-046 | Lint/format: ESLint + Prettier.                                                                                                                                                                                                                                                                                             | LOCKED                |
| D-047 | Email sending: **Resend**. Bulk update emails are sent in batches.                                                                                                                                                                                                                                                          | LOCKED                |
| D-048 | Hosting: the owner's existing **DigitalOcean VPS**. Details in `11-deployment.md` (D-140 – D-147).                                                                                                                                                                          | LOCKED |
| D-049 | Theme `.zip` files are stored in **private** object storage and downloaded through short-lived signed URLs. They are never public and never served from the Next.js `public/` folder.                                                                                                                                       | LOCKED                |
| D-050 | Database hosting: **MongoDB Atlas**.                                                                                                                                                                                                                                                                                        | LOCKED                |
| D-051 | File storage uses the **standard S3 API** (`@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner`). The provider (Amazon S3, DigitalOcean Spaces, Cloudflare R2…) is chosen **only by environment variables** (endpoint, region, keys, bucket names). No provider-specific code. The provider is **Cloudflare R2** (D-054). | LOCKED                |
| D-052 | Two buckets: a **private** bucket for `.zip` files and a **public** bucket for theme images. Public access is set by bucket policy, not per-object ACLs.                                                                                                                                                                    | REPLACED by D-055     |
| D-053 | The database stores **object keys** (e.g. `themes/abc/images/x.webp`), never full file URLs. URLs are built at runtime from an env variable, so changing provider or CDN needs no database change.                                                                                                                          | LOCKED                |
| D-054 | Storage provider: **Cloudflare R2** for production and staging (no egress fees, so downloads cost nothing). An S3 stand-in (moto, `docker-compose.yml`) in local development, E2E and CI — MinIO was used first, but its images can no longer be pulled (Q-011, changed 2026-11-19). Setup in `07-delivery-updates.md` section 9.                                                                                                                        | LOCKED                |
| D-055 | Two buckets: a **private** bucket (theme `.zip` files, wallet proof screenshots) and a **public** bucket (theme images). The public bucket is made public at the **bucket level** (R2 custom domain; MinIO anonymous read). Code never sets ACLs.                                                                           | LOCKED                |
| D-056 | Every upload goes **directly from the browser to storage** with a presigned PUT URL. Files never pass through the Next.js server. The server checks the stored object (HEAD, and for zips a SHA-256 read) before saving anything in the database.                                                                           | DEFAULT               |
| D-057 | Download limit: **30 downloads per user per rolling 60 minutes**.                                                                                                                                                                                                                                                           | DEFAULT               |
| D-058 | Theme images are stored **as uploaded** (no resizing on our side). Allowed: JPG, PNG, WebP, max 3 MB, 400–6000 px on each side. `next/image` makes the smaller sizes.                                                                                                                                                       | REPLACED by D-159     |
| D-059 | Uploaded files that never got saved to the database (the admin closed the form) stay in storage. No clean-up job in the MVP; the cost is negligible.                                                                                                                                                                        | DEFAULT               |

## Code structure

| ID    | Decision                                                                                                                                                                                                                                                                       | Status |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| D-084 | **Feature-based folders**: `src/features/<feature>/` holds that feature's model, repository, service, mapper, actions, schemas, types, constants and components. Shared code lives in `src/shared/` (UI components in `shared/ui`). `src/app/` only holds thin Next.js routes. | LOCKED |
| D-085 | Forms use **server actions** (not API routes). **Services and repositories never import from Next.js**, so they can move to another backend (e.g. Express) later.                                                                                                              | LOCKED |
| D-086 | Layers are always: page/action → service → repository → model. **No layer is ever skipped**, even for simple reads.                                                                                                                                                            | LOCKED |
| D-087 | Features use each other **only through services**. Never import another feature's repository or model.                                                                                                                                                                         | LOCKED |
| D-088 | No `index.ts` barrel files. Import from the real file with the `@/` alias.                                                                                                                                                                                                     | LOCKED |
| D-089 | KISS coding rules in `02-architecture.md` section 3 apply to all code.                                                                                                                                                                                                         | LOCKED |
| D-090 | Model types are generated from the Mongoose schema with `InferSchemaType`. Never write the same type by hand.                                                                                                                                                                  | LOCKED |
| D-091 | Better Auth uses its own `MongoClient` from the `mongodb` package (pinned to the **same version Mongoose uses**, so one driver), created once in `src/shared/db/mongo-client.ts`. Mongoose keeps its own connection. Same database, same URI. | LOCKED |
| D-092 | `APP_ENV` (`local`, `ci`, `staging`, `production`) says where the app runs. Every "refuse in production" rule (fake payments, console emails) checks `APP_ENV=production`, never `NODE_ENV`. | LOCKED |

## Styling and tests

| ID    | Decision                                                                                                                                                                                                                                                                                                           | Status  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| D-130 | **Styling is separated from logic.** All design values (colors, fonts, radius, shadows) live in one tokens file. Only `shared/ui` and `shared/layout` may use visual Tailwind classes. Feature components may use only layout classes. Enforced by `pnpm check:styles`. Details in `02-architecture.md` section 9. | LOCKED  |
| D-131 | **Tests test real logic.** Service tests run against a real in-memory MongoDB. Only external services (Polar, S3, Resend) are replaced, by fake implementations. Every task lists its required test cases. Details in `10-testing.md`.                                                                             | LOCKED  |
| D-132 | GitHub Actions runs lint, typecheck, style check, unit/integration tests with coverage, build and E2E on every Pull Request. A PR is merged only when everything is green.                                                                                                                                         | DEFAULT |
| D-133 | A **fake payment provider** exists for local development and E2E tests. The app refuses to start with it when `APP_ENV=production`.                                                                                                                                                                               | DEFAULT |
| D-134 | Coverage minimum: 80% of lines and branches in `features/**/*.service.ts`, `*.mapper.ts`, `*.schemas.ts` and `shared/lib`.                                                                                                                                                                                         | DEFAULT |

## Deployment

| ID | Decision | Status |
|---|---|---|
| D-140 | Production and staging run on the owner's VPS with Docker Compose and Caddy. MongoDB stays on Atlas. | DEFAULT |
| D-141 | Each environment builds its own Docker image on the VPS from a git ref, with its env file as a BuildKit secret. No image registry. | DEFAULT |
| D-142 | Deploy = `deploy/deploy.sh` over SSH. Staging gets `main`, production gets a tested git tag. A few seconds of downtime is accepted. | DEFAULT |
| D-143 | Backups: nightly `mongodump` to a private R2 bucket, kept 30 days; restore tested every 3 months. | DEFAULT |
| D-144 | 5th route handler `GET /api/health` (MongoDB ping, no auth, no details). | DEFAULT |
| D-145 | Monitoring = UptimeRobot on `/api/health` + Docker logs. No error-tracking service in the MVP. | DEFAULT |
| D-146 | Cloudflare proxies the site with an Origin Certificate, SSL mode Full (strict). | DEFAULT |
| D-147 | On server start the app creates missing collections and syncs indexes (`ensureDatabase`). | DEFAULT |
| D-148 | `downloadLogs` rows are deleted after 1 year (TTL index). | DEFAULT |
| D-149 | **Superseded by D-171 (hidden, code kept).** Wallet proof screenshots are deleted by an R2 lifecycle rule on the `wallet-proofs/` prefix after 365 days. The wallet payment record stays. | DEFAULT |
| D-150 | Our own limits on auth (security fix before launch, T-021): 5 failed logins per email + IP and 50 per IP in 15 minutes; 3 password-reset / verification emails per address per hour. Better Auth's router limits do not cover our server actions. The client IP comes from `cf-connecting-ip`, then `x-forwarded-for`. | DEFAULT |
| D-151 | Security headers on every page (`src/shared/config/security-headers.ts`, wired in `next.config.ts`): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`; HSTS (1 year) on staging and production; no `X-Powered-By`. A Content-Security-Policy is not in the MVP (Next.js inline scripts need nonces); revisit after launch. | DEFAULT |
| D-152 | Admin = an email in `ADMIN_EMAILS` **that is verified** (`isAdminUser`). Before this fix, registering with the admin address before the owner gave admin access. | LOCKED |
| D-153 | The "Live demo" button opens the theme's `demoUrl` in a **new browser tab** (`target="_blank" rel="noopener noreferrer"`). There is no preview page and no iframe: the store keeps only the `demoUrl` link, which the admin sets in the theme form. Reason: simpler, and demo sites often block being framed. Replaces D-061. | LOCKED |

## Demos

| ID    | Decision                                                                                                                                                       | Status |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| D-060 | Theme demos are real WordPress sites, run **outside this codebase**. Recommended setup: one WordPress Multisite on a separate droplet, one sub-site per theme. | LOCKED |
| D-061 | The store only stores a `demoUrl` per theme and shows it on a preview page (`/themes/[slug]/preview`) with a top bar and the demo in an iframe.                | REPLACED by D-153 |

## Blog

| ID    | Decision | Status |
| ----- | -------- | ------ |
| D-154 | The store has a **blog**. Only the admin writes posts. No comments, tags, blog categories, authors, scheduled publishing or rich-text editor in the MVP. | DEFAULT |
| D-155 | A post body is **Markdown**, shown with the existing `MarkdownText` (no raw HTML). A post may have **one cover image** (JPG/PNG/WebP, max 3 MB) in the public bucket under `blog/<postId>/`, uploaded with the same presigned-PUT flow as theme images. | DEFAULT |
| D-156 | A post is `draft` or `published`. `publishedAt` is set the **first** time it is published and kept after unpublish/republish. Drafts are never shown to visitors (`notFound()`). | DEFAULT |
| D-157 | Deleting a post is permanent (after a confirm step) and also deletes its cover image from the bucket. Blog actions are not written to the activity log. | DEFAULT |
| D-158 | Public pages: `/blog` (10 posts per page, newest `publishedAt` first) and `/blog/[slug]`. A "Blog" link is added to the store header and footer. Published posts are listed in `sitemap.xml`. | DEFAULT |
| D-159 | Theme images and blog covers are stored as uploaded (no resizing). Allowed: JPG, PNG, WebP, max 3 MB, **300–6000 px** on each side (was 400). `next/image` makes the smaller sizes. Replaces D-058. | DEFAULT |
| D-169 | **Every theme image is 1376 x 768 pixels (ratio 43:24).** The owner chose this size. The store shows theme images in a 43:24 frame (cards, theme page, home page); other sizes are still accepted (D-159) but are cropped to fit. The admin image form tells the owner the best size. | LOCKED |
| D-160 | Icons come from `lucide-react` (approved by the owner). Icons are decorative (`aria-hidden`) unless they are the only content of a control, then the control has an `aria-label`. | DEFAULT |
| D-161 | Look: a dark design in two palettes — the **store** (warm near-black with an orange primary, pill buttons) and the **dashboard** (account + admin: neutral near-black with a blue primary, 8px buttons, fixed layout where the sidebar and the content scroll separately). All values live in `src/styles/tokens.css`. | REPLACED by D-166 (store part only) |
| D-162 | The store's name is **Bochke**. The logo is the wordmark BOCHKE (thin, wide-spaced capitals), built in code as `src/shared/ui/Logo.tsx`; brand colors `--color-brand` #173c49 and `--color-brand-light` #d0d8da. | LOCKED |
| D-163 | A theme may have an optional **compare-at price** (`compareAtPriceCents`, the "was" price). It is shown only when it is higher than the price: the compare-at price struck through, the real price, and a "Save N%" badge (N rounded down). Customers always pay `priceCents`; coupons, checkout, orders and Polar are unchanged. | DEFAULT |
| D-164 | Bochke also builds **custom themes**. Visitors (no login needed) send a request from `/contact`; it is saved (`projectRequests`) and emailed to `SUPPORT_EMAIL` with the visitor's email as reply-to. No payment, quote or chat in the app — the seller replies by email. | DEFAULT |
| D-165 | Project request form is rate-limited: max 3 requests per IP per hour (same mechanism as D-150, T-021). A hidden honeypot field silently drops bots. | DEFAULT |
| D-166 | The store look follows a dark "design marketplace" style: neutral near-black, blue primary, pill buttons, big rounded image-first product cards, a sticky buy bar on the theme page. Replaces the store part of D-161 (the dashboard part stays). | DEFAULT |
| D-167 | Blog posts and theme pages output JSON-LD structured data (`BlogPosting`, `Product` with `Offer`) and full Open Graph/Twitter metadata (title, description, image, canonical URL). | DEFAULT |
| D-168 | The site serves `/llms.txt` (Markdown per llmstxt.org): what Bochke is, key pages, and the published blog posts and themes with one-line descriptions, so AI assistants can understand the site. Rendered on each request (`force-dynamic`), like the sitemap. | DEFAULT |
| D-170 | The store look is **dark mode with an orange accent**, using the dark palette of getartcraft.com: background `#121316`, raised surfaces `#18191d` / `#1c1d21` / `#232429`, text `#f2f1ee` (strong `#fff`, muted 60%), borders `#f2f1ee` at 15% and 40%. The main button is inverted (off-white `#fff` with near-black `#0b0b0c` text); orange (`#ff7a1a`, hover `#ff9444`) is the accent for highlights, focus, links and italic title words. Fonts: Archivo (headings), Inter (text), Instrument Serif italic (accent words), Geist Mono (labels), loaded with `next/font/google`. 4px radius, mono uppercase labels, a landing page laid out like the owner reference design (`UI-refrance/`) with a centered hero and floating theme images. The dashboard uses the same orange. All values stay in `src/styles/tokens.css`. Replaces D-166 and the blue primary of D-161. | DEFAULT |
| D-171 | Changed by the owner on 2026-11-30. **Egyptian mobile wallet payments are hidden.** Polar card checkout is the only payment method. The wallet code stays in the repo behind one constant, `WALLET_PAYMENTS_ENABLED` (`src/features/wallet-payments/wallet-payment.constants.ts`), set to `false`; it is not an environment variable. While it is off: the wallet option, pages (`/account/wallet-payments/*`, `/admin/wallet-payments/*` return 404), admin menu item, settings form and wallet text are hidden, and the wallet actions refuse. PayPal may be added later (not decided, not built). Older wallet decisions (D-100 to D-105, D-124, D-149) are superseded while the switch is off. | LOCKED |

## Agent workflow

| ID    | Decision                                                                                                    | Status |
| ----- | ----------------------------------------------------------------------------------------------------------- | ------ |
| D-080 | Implementing agent: **OpenCode** with **DeepSeek**. It follows `AGENTS.md`.                                 | LOCKED |
| D-081 | The planner (strong model) writes all docs and task files, and writes T-001 to T-004 (setup, UI kit, auth, one complete example feature) as reference code, built by a cheaper model under the planner's review. | LOCKED |
| D-082 | One task = one branch = one Pull Request = one GitHub Issue.                                                | LOCKED |
| D-083 | The task file in `/tasks` is the full spec. The GitHub Issue only tracks status and links to the task file. | LOCKED |

---

## OPEN — waiting for the owner

| ID    | Question                                | Planner's recommendation                                                                                                                                                                                                                                                                                         |
| ----- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O-003 | Store domain name and demo domain name? | Owner does not have one yet. Code must read the site URL from an env variable, never hard-code it. **Buy the domain at Cloudflare (or move its DNS to Cloudflare)**: the R2 public images bucket needs a custom domain such as `images.<domain>` (D-054). Until then, staging may use the bucket's `r2.dev` URL. |
