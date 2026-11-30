# Open questions from implementing agents

When a task or doc does not tell you what to do, add an entry here **instead of guessing**.
The owner or planner answers it, updates the relevant doc, then marks it answered.

## Format

```
### Q-<number>: <short title>
- Task: T-XXX
- Asked by: <agent / model name>
- Question: <what is unclear, one or two sentences>
- Options I see: <optional: A) ... B) ...>
- Status: OPEN
- Answer: <filled in by owner/planner>
- Doc updated: <file + section, filled in by owner/planner>
```

## Questions

### Q-001: tailwindcss 4.6.7 does not exist
- Task: T-001
- Asked by: Claude (implementing agent)
- Question: The task pins `tailwindcss` 4.6.7, but the npm registry has no such version (latest is 4.3.4).
- Options I see: A) 4.3.4, same as `@tailwindcss/postcss` (used for now so the build works). B) another version.
- Status: ANSWERED
- Answer: A) 4.3.4. Planner error: the versions of tailwindcss (4.3.4) and zod (4.6.7) were swapped in the task. zod upgraded to 4.6.7.
- Doc updated: tasks/T-001-project-setup.md

### Q-002: Docker image tags for mongo, minio, mc
- Task: T-001
- Asked by: Claude (implementing agent)
- Question: The task says tags are "pinned in T-001" but gives none. I used `mongo:8.0.4` (verified, works). For `minio/minio:RELEASE.2025-04-22T22-12-26Z` and `minio/mc:RELEASE.2025-04-16T18-13-26Z` I could not verify the tags (Docker Hub pull was denied in my sandbox; MinIO may have stopped publishing images there).
- Options I see: A) keep these tags. B) owner names tags or another registry for MinIO.
- Status: ANSWERED (planner checks on first CI run)
- Answer (planner, 2026-11-19): mongo `8.0.4` stays; for MinIO see Q-011: the first GitHub Actions run (run 44632402411) failed the same way: `pull access denied for minio/mc`. MinIO is replaced in `docker-compose.yml` by `motoserver/moto:5.2.5` on port 9000, which creates both buckets on start (`docs/07-delivery-updates.md` §10). `docker compose up -d --wait` and the full e2e suite (58/58) pass with it.
- Doc updated: —

### Q-003: MONGODB_URI in vitest `test.env`
- Task: T-001
- Asked by: Claude (implementing agent)
- Question: The task says `test.env` holds every env variable, but a fixed `MONGODB_URI` there overrides the in-memory URI that `global-setup.ts` sets, so tests cannot connect. I left `MONGODB_URI` out of `test.env`.
- Options I see: A) keep it out (current). B) pass the URI with vitest `provide`/`inject`.
- Status: ANSWERED
- Answer: A) Keep MONGODB_URI out of test.env; global-setup.ts provides it.
- Doc updated: tasks/T-001-project-setup.md (Tests section)

### Q-004: /dev/ui returns 404 in the e2e run (production build)
- Task: T-002
- Asked by: Claude (implementing agent)
- Question: The task says `/dev/ui` must `notFound()` when `env.NODE_ENV === "production"`, and the e2e tests open `/dev/ui`. But `playwright.config.ts` runs `pnpm build && pnpm start`, which is a production build, so `/dev/ui` is 404 and all 3 ui-kit tests fail. They pass only when the whole run is started with `NODE_ENV=test pnpm e2e` (Next then builds and serves with NODE_ENV=test).
- Options I see: A) the e2e command sets `NODE_ENV=test` (in `package.json` script or `playwright.config.ts` `webServer.env`); the page stays as specified. B) guard with a new env variable instead. C) e2e runs against `next dev`.
- Status: ANSWERED
- Answer: Planner error. The page is guarded by a new env flag `ENABLE_DEV_PAGES` (default false; true in .env.example and CI). Implemented by the planner.
- Doc updated: docs/02-architecture.md section 10, tasks/T-002-ui-kit.md

### Q-005: EMAIL_TRANSPORT=console is refused by the production build that e2e uses
- Task: T-003
- Asked by: Claude (implementing agent)
- Question: `env.ts` must refuse `EMAIL_TRANSPORT=console` when `NODE_ENV=production` (D-119), but `playwright.config.ts` runs `pnpm build && pnpm start`, which is `NODE_ENV=production`. So `pnpm e2e` fails at `next build` with "Invalid or missing environment variables: EMAIL_TRANSPORT" (same kind of problem as Q-004). I implemented the rule as specified and ran the e2e locally with `NODE_ENV=test pnpm e2e`.
- Options I see: A) the e2e command sets `NODE_ENV=test` (`package.json` script or `webServer.env`). B) a dedicated flag (like `ENABLE_DEV_PAGES`) that allows `console` in the e2e build. C) e2e runs a real `resend` transport against a local fake (not possible without network).
- Status: ANSWERED
- Answer: Planner error. New env `APP_ENV` (D-092); console emails are refused only when `APP_ENV=production`. Implemented by the planner; plain `pnpm build` / `pnpm e2e` work again.
- Doc updated: 01-decisions D-092, 02-architecture §10, 06-payments, 09-emails

### Q-006: requireUser() cannot know the current path
- Task: T-003
- Asked by: Claude (implementing agent)
- Question: `02-architecture.md` section 8 says `requireUser()` redirects to `/login?next=<current path>`, but a server component cannot read its own path (no middleware is allowed, and Next.js gives no pathname). I gave the helpers an optional parameter: `requireUser(currentPath = "/")` and `requireVerifiedUser(currentPath = "/")`; pages pass their own path (`requireUser("/account")`).
- Options I see: A) keep the parameter (current). B) allow a small `x-pathname` header set by a proxy file. C) each page checks `getCurrentUser()` and redirects itself.
- Status: ANSWERED
- Answer: Accepted: `requireUser(currentPath)` / `requireVerifiedUser(currentPath)` with the page passing its own path. Every later task lists the path.
- Doc updated: docs/02-architecture.md §8

### Q-007: First sign-up on an empty database sends 2 verification emails
- Task: T-003
- Asked by: Claude (implementing agent, reported as an observation)
- Question: On a brand-new database, the first sign-up printed two verification emails (one with an unsaved user id). Likely Better Auth's MongoDB transaction retrying while collections are created inside it. Not seen on a database that already has the collections.
- Status: ANSWERED
- Answer: `ensureDatabase()` creates every collection on server start (D-147), built in T-020.
- Doc updated: docs/11-deployment.md §7

### Q-008: Files that T-004 needs but does not list
- Task: T-004
- Asked by: Claude (implementing agent)
- Question: Fixed in review: (A) the unused `adminUserId` parameter was removed from the services; (B) forms keep what the user typed after an error (`ActionResult` failure has `values`, helpers `submittedValue` and `formKey`; passwords are never echoed); (C) invalid ids in admin URLs give 404 (`parseObjectId` in `shared/db/ids.ts`); (D) `TextField` has `step` and `inputMode`, and `noValidate` was removed. Still open: (1) `ThemeCard` needs "the UI kit image frame" (4:3, `object-cover`), but no such file is listed and `object-cover` is not allowed in features, so I added `src/shared/ui/ImageFrame.tsx`. (2) `e2e/home.spec.ts` expected the old home heading "Theme Store"; the task replaces the home page, so I changed that test to the new heading "Premium WordPress themes". (3) Coverage (D-134) needed tests for the new `shared/lib` helpers, so I added `form-data.test.ts`, `regex.test.ts`, `action-result.test.ts`. (4) The category description has no error message in the spec, so I used "Use up to 300 characters.". (5) The `/admin/themes` table has no cover thumbnail yet (images come with the upload task). (6) "Live demo" links straight to `demoUrl`, because the `/themes/[slug]/preview` page does not exist yet.
- Options I see: A) accept the open points. B) tell me which ones to change.
- Status: ANSWERED
- Answer: Planner accepts all remaining points: ImageFrame joins the UI kit; the home.spec heading change; the extra shared/lib tests; "Use up to 300 characters." for the category description; the admin cover thumbnail and the /preview link come with the images and preview tasks.
- Doc updated: —

### Q-009: `validationFailure` and `failureFrom` cannot be returned from an action with data
- Task: T-006
- Asked by: Claude (implementing agent)
- Question: `createImageUploadUrlAction` must return `ActionResult<PresignedUpload>`, but `validationFailure` and `failureFrom` in `src/shared/lib/action-result.ts` return `ActionResult` (data `undefined`), so TypeScript refuses the `return`. That file is not in the T-006 file list. I added a small local function `asUploadFailure` in `theme-image.actions.ts` that only narrows the type. T-008 (zip upload URL) will hit the same problem.
- Options I see: A) keep the local function. B) change the two helpers to return only the failure part of `ActionResult` (it fits every `ActionResult<T>`) and remove the local function.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): fixed (option B). `validationFailure` and `failureFrom` now return `ActionFailure` (the failure half of `ActionResult`), which fits every `ActionResult<T>`. The three local `asUploadFailure` copies were removed.
- Doc updated:

### Q-010: Theme images do not show on a local machine (Next.js blocks `localhost` image sources)
- Task: T-006
- Asked by: Claude (implementing agent)
- Question: Uploads work and the image is saved, but `next/image` (used by `ImageFrame`) refuses to load it locally. The server logs `upstream image http://localhost:9000/store-images/... hostname resolved to private IP ["127.0.0.1"] ... use images.dangerouslyAllowLocalIP = true`, and the admin and store pages show a broken image. Production is not affected (the R2 public address is not a private IP). T-006 says not to change `next.config.ts`, so I changed nothing. The e2e tests still pass because they check the database and the labels, not the picture.
- Options I see: A) in `next.config.ts` set `images.dangerouslyAllowLocalIP: true` only when `APP_ENV` is `local` or `ci`. B) leave it: images are broken in local development and e2e only.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): fixed (option A). `next.config.ts` sets `images.dangerouslyAllowLocalIP` only when `APP_ENV` is `local` or `ci`; staging and production keep Next.js's default protection.
- Doc updated:

### Q-011: The MinIO images of `docker-compose.yml` could not be pulled (follow-up of Q-002)
- Task: T-006
- Asked by: Claude (implementing agent)
- Question: `docker pull minio/minio:RELEASE.2025-04-22T22-12-26Z` and `minio/mc:RELEASE.2025-04-16T18-13-26Z` both answer "pull access denied ... repository does not exist or may require 'docker login'" in my sandbox (the `mongo:8.0.4` image pulls fine from the same registry). It may be only my sandbox. I ran `e2e/theme-images.spec.ts` against another local S3-compatible server on port 9000 with the same two buckets, and all 4 tests passed. Please run `docker compose up -d` and `pnpm e2e` once on a normal machine or in CI to confirm against real MinIO.
- Options I see: A) the tags pull fine elsewhere: nothing to do. B) they do not: pin other MinIO images in `docker-compose.yml`.
- Status: ANSWERED
- Answer (planner, 2026-11-19): the first GitHub Actions run (run 44632402411) failed the same way: `pull access denied for minio/mc`. MinIO is replaced in `docker-compose.yml` by `motoserver/moto:5.2.5` on port 9000, which creates both buckets on start (`docs/07-delivery-updates.md` §10). `docker compose up -d --wait` and the full e2e suite (58/58) pass with it.
- Doc updated:

### Q-012: `auth.service.test.ts` fails about 1 run in 5 (not caused by T-007)
- Task: T-007
- Asked by: Claude (implementing agent)
- Question: The first test of `src/features/auth/auth.service.test.ts` ("registerUser › creates the user with country and default settings") sometimes fails with `MongoServerError: Unable to write to collection 'themestore-test.user' due to catalog changes; please retry the operation`. I measured it by running that one file many times: 1 of 15 runs fails on the T-004 code (before my tasks), and 5 of 24 on the current code. It looks like a race: Better Auth creates the first user in a transaction while Mongoose is still building the indexes of the `user` collection for `UserModel`. When it happens, `pnpm test` or `pnpm test:coverage` fails and a re-run passes. I did not change any existing test or the test setup (not in my file list).
- Options I see: A) in `src/shared/test/setup.ts`, `await UserModel.init()` in `beforeAll` so the indexes exist before any test runs. B) leave it and re-run when it fails.
- Status: ANSWERED
- Answer (planner, 2026-11-19): fixed in T-020: `src/shared/test/setup.ts` now calls `ensureDatabase()` before any test, so the `user` collection and its indexes exist before Better Auth's first transaction. 0 failures in 10 runs of `auth.service.test.ts`.
- Doc updated:

### Q-013: `ChangesEditor` needs controlled fields, but `SelectField` and `TextField` have no `onChange`
- Task: T-008
- Asked by: Claude (implementing agent)
- Question: `ChangesEditor` (props `changes`, `onChange`) must report every typed character and every chosen type to its parent, but the UI kit's `SelectField` and `TextField` only take `defaultValue` and have no `onChange`. Changing the kit is not in the T-008 file list. I wrapped each row in a plain `<div onChange>` that listens to the change events bubbling up from the two fields, and gave each row a stable `rowId` (so removing a row does not shift the typed values of the others). It works (e2e passes), but it is not the usual React way.
- Options I see: A) keep the wrapper `<div onChange>`. B) add an optional `onChange` prop to `SelectField` and `TextField` in the UI kit and use it in `ChangesEditor`.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): keep option A (the wrapper `<div onChange>`). It works and is tested; an `onChange` prop on the kit fields can come with a later UI task.
- Doc updated:

### Q-014: `putStoredFile` of T-009 cannot run as written (`import()` does not resolve the `@/` paths of `s3.ts`)
- Task: T-009
- Asked by: Claude (implementing agent)
- Question: The helper in the task uses `await import("@/shared/storage/s3")` and `fetch(..., { body: input.body })`. Under Playwright the first fails with `Cannot find module '@/shared/config/env'` (the `import()` loads `s3.ts` natively, so the `@/` paths inside it are not mapped; static imports work). The second does not pass `pnpm typecheck` (`Buffer` is not accepted as a `BodyInit`). I changed the helper (only in `e2e/helpers.ts`): `createRequire(__filename)("@/shared/storage/s3") as typeof import("@/shared/storage/s3")` and `body: new Uint8Array(input.body)`. Behavior is the same (it still loads `.env` first, so `env.ts` sees the variables).
- Options I see: A) keep my version and update the snippet in `tasks/T-009-ownerships-downloads.md`. B) another way to load `s3.ts` after `.env` (for example a `.env` loader in `playwright.config.ts`, then a normal static import).
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): accepted (`createRequire` and `Uint8Array`); all later e2e files use the same pattern.
- Doc updated:

### Q-015: `downloadLogs` TTL index is in 03 §17 and D-148 but not in the T-009 index list
- Task: T-009
- Asked by: Claude (implementing agent)
- Question: T-009 lists two indexes for `downloadLogs` (`{ userId: 1, createdAt: -1 }`, `{ themeId: 1, createdAt: -1 }`), but 03 §17 and D-148 also have `{ createdAt: 1 }` with `expireAfterSeconds: 31536000` (rows deleted after 1 year), and the task says "Model exactly 03 §17". I added the TTL index (constant `DOWNLOAD_LOG_RETENTION_SECONDS` in `download.constants.ts`, same style as the notification and activity models). No required test covers it.
- Options I see: A) keep the TTL index (matches 03 §17). B) remove it and update 03 §17 and D-148.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): accepted: the TTL index of 03 §17 / D-148 is correct.
- Doc updated:

### Q-016: Newer stable `@polar-sh/sdk` 1.x exists than the 1.0.2 named in T-010
- Task: T-010
- Asked by: Claude (implementing agent)
- Question: `npm view @polar-sh/sdk versions` now also lists the stable versions `1.1.0` and `1.3.0` (`latest` is 1.3.0; the planner check of 2026-11-06 saw only up to 1.0.2). The task says to add a question instead of choosing, so I installed exactly `1.0.2` as written. All T-010 code type-checks and its tests pass against 1.0.2 (including real webhook signature checks with `webhooks.validateEvent`).
- Options I see: A) keep 1.0.2. B) upgrade to 1.3.0 in a later task after reading its changelog.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): stay on 1.0.2 for launch: everything is built and tested against it. Upgrading the Polar SDK is a separate change, to be tested on staging with the Polar sandbox.
- Doc updated:

### Q-017: The "Theme published." message needs the panel to keep the action states (PublishPanel)
- Task: T-010
- Asked by: Claude (implementing agent)
- Question: The task says each of the three forms in `PublishPanel` runs its own `useActionState` and shows the success `Alert`, and the e2e test expects `Theme published.` to appear. After a successful publish the page is revalidated, `status` becomes `published`, and the Publish form is replaced by the Unpublish form, so a state kept inside the Publish form is lost with it and the message never shows. I kept the three `useActionState` calls in `PublishPanel` (same actions, same messages, same buttons and texts) and let the form that appears after a status change show the success message of the action before it (Unpublish form shows "Theme published.", Publish form shows "Theme unpublished."). The Sync form shows its own result (it disappears after a successful sync, which the e2e test expects). Known small effect: after publish, unpublish, publish again, an old result is replaced by the newest one of the same action only.
- Options I see: A) keep it as it is. B) change the task text so the panel owns the states. C) show the success message from a `?published=1`-style search parameter like `?created=1` (needs a page change that is not in the task).
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): accepted (the panel keeps the action states).
- Doc updated:

### Q-018: `fake.provider.ts` (simulateFakeRefund) makes an import cycle with the payment provider
- Task: T-012
- Asked by: Claude (implementing agent)
- Question: The task puts `simulateFakeRefund` in `fake/fake.provider.ts`, which must call `processPaymentEvent` and `orderService.getRefundBase`. That creates the import cycle `payment.provider.ts` → `fake.provider.ts` → `payment-event.service.ts` → `order.service.ts` → `theme.service.ts` → `theme-sync.service.ts` → `payment-sync.service.ts` → `payment.provider.ts`. It works (nothing is read while the modules load; only function calls at run time, the build and all tests pass), but a cycle can break if someone later adds a value that is read at load time.
- Options I see: A) keep it as it is. B) move `simulateFakeRefund` to its own file (for example `fake/fake-refund.ts`) so `fake.provider.ts` stays free of service imports.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): accepted for the MVP: nothing is read at load time, and build and tests pass. Move `simulateFakeRefund` to its own file if the cycle ever causes trouble.
- Doc updated:

### Q-019: "never throws" and "throw new Error('webhook event row missing')" in `processPaymentEvent`
- Task: T-012
- Asked by: Claude (implementing agent)
- Question: The task says `processPaymentEvent` never throws, and also says to `throw new Error("webhook event row missing")` when the row is gone after a duplicate-key error. I throw that error inside the claim step and catch it at the top of `processPaymentEvent`: it is logged (event id, type and message only) and the outcome is `"temporary_failure"` (HTTP 500, so the provider retries).
- Options I see: A) keep it. B) let the error escape (the route then answers 500 through Next.js).
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): accepted: the error is logged and the webhook answers 500, so the provider retries.
- Doc updated:

### Q-020: An existing T-012 test checks the whole checkout data object, so the new `wallet` field breaks it
- Task: T-013
- Asked by: Claude (implementing agent)
- Question: T-013 says the T-012 tests of `getCheckoutPageData` "check single properties and keep passing unchanged". One of them does not: `checkout.service.test.ts` › `getCheckoutPageData` › "ready: the 20 % coupon gives quote.finalCents 2320 and finalPriceCents 2320" compares the whole object with `toEqual`, and the object now also has `wallet: null` (the test user has no country). The field is required by the task, so the test cannot pass as it is. I added the single line `wallet: null,` to its expected object and changed nothing else in that test (the assertion is stricter now, not weaker).
- Options I see: A) keep my one-line change. B) change the task text and `wallet` to be left out when it is `null` (not what the task says). C) another change you prefer.
- Status: ANSWERED
- Answer (planner, 2026-11-19): accepted. Adding `wallet: null` to that expected object is the intended change: the field is new in T-013 and the assertion is stricter, not weaker.
- Doc updated:


### Q-021: `e2e/activity.spec.ts` fails when e2e runs twice within a few minutes
- Task: T-015 (found while running e2e)
- Asked by: Claude (planner)
- Question: The test seeds three activity rows dated 1–3 minutes ago and expects to find them on the first page of `/admin/activity` (20 rows). Every e2e run registers several users, and each registration adds a "Customer registered" row with the current time, so a second run within ~3 minutes pushes the seeded rows to page 2 and the test fails. CI runs e2e once on a fresh database, so CI is not affected; it only bites when a developer re-runs e2e quickly.
- Options I see: A) date the seeded rows in the future of the run (e.g. now + 1 hour) so they stay on top. B) open `/admin/activity?customer=<the seeded customer email>` in the "newest first" test as well. C) leave it.
- Status: ANSWERED
- Answer (planner, cleanup 2026-11-19): fixed (option A). The seeded rows are dated one hour ahead; two full e2e runs back to back now both pass (58/58).
- Doc updated:

### Q-022: `sendFeedbackReplyEmail` and its template do not exist, and T-016 does not list the files for them
- Task: T-016
- Asked by: Claude (implementing agent)
- Question: T-016 says `sendFeedbackReplyEmail({ feedbackId })` already exists in `email.service.ts` (09 §3.1 #11) and its required test expects the email `templateName "FeedbackReplyEmail"`. It does not exist: there is no function, no `FeedbackReplyEmail.tsx` and no data loader, and none of these files is in the T-016 `Files` list. Without them `replyToFeedback` cannot send the email and the required test cannot pass. I built them exactly as 09 §3.1 #11 says (subject `Reply to your feedback: <subject>`, text "Hi <Name>, We replied to your feedback "<subject>": <reply>", button "View feedback" → `/account/feedback`), copying the wallet email pattern. Files added or changed outside the list: `src/features/emails/email.service.ts` (adds `sendFeedbackReplyEmail`), `src/features/emails/templates/FeedbackReplyEmail.tsx` (new), `src/features/feedback/feedback-email.service.ts` (new, `getFeedbackEmailData`, like `wallet-payment-email.service.ts`, so `email.service.ts` and `feedback.service.ts` do not import each other in a cycle). I also added `FeedbackEmailData` to `feedback.types.ts` and `toFeedbackEmailData` to `feedback.mapper.ts` (both listed files). No test was added to `email.service.test.ts`; the feedback service test checks the email.
- Options I see: A) keep it. B) move the email to a task that lists these files and change T-016 to call it.
- Status: ANSWERED
- Answer (planner, 2026-11-19): accepted. Building `sendFeedbackReplyEmail` from 09 §3.1 #11 (with `feedback-email.service.ts` to avoid the cycle) was required by the task's own tests.
- Doc updated:

### Q-023: Small differences between the T-016 text and the code that already exists
- Task: T-016
- Asked by: Claude (implementing agent)
- Question: (1) T-016 asks for a new `newFeedbackCount` prop on `AdminShell`. `AdminShell` already has a generic `badges` prop (T-013), so I used it: `src/app/admin/layout.tsx` passes `{ "/admin/feedback": countNewFeedback() }` and `AdminShell.tsx` is unchanged. (2) The `users` changes of T-016 (`getUserSummaries`, its test) already exist from T-013, with `country` in the result (16-F), so nothing was changed there. (3) `setFeedbackReply` only updates a row that has no reply yet (`reply: null` in the filter) and returns `null` otherwise; the service turns that into the CONFLICT of 16-C, so two replies sent at the same moment cannot both win. (4) The reply form stays mounted when a reply exists, but shows only the success Alert (the form itself is hidden), so "Reply sent." is still visible after the page refreshes.
- Options I see: A) keep it. B) change as the task text says.
- Status: ANSWERED
- Answer (planner, 2026-11-19): accepted as listed (badge through the existing `badges` prop, reuse of `getUserSummaries`, the guarded `setFeedbackReply`).
- Doc updated:

### Q-024: Small gaps in the T-017 text (checkbox default, retry fields, audience label fallbacks)
- Task: T-017
- Asked by: Claude (implementing agent)
- Question: (1) The announcement form's "Also send by email" checkbox: the task gives no default, so it starts unchecked. (2) `retryNotificationJob` resets only `status`, `attempts` and `error` as 09 §5.5 says; `finishedAt` and `lockedUntil` of the failed job are left as they are (the processor sets `finishedAt` again when the job ends). (3) In the announcement list, an owners job whose theme is not found shows `"Owners of a theme"` and a one-customer job whose customer is not found shows `"One customer"` (17-G gives no text for these cases; themes and users are never deleted, so it should not happen). (4) The `ownerships` admin actions turn an empty grant note into `null` in the action (the service `grantByAdmin` already takes `note: string | null`). (5) The status fields of `CustomerOrderRowDTO` / `CustomerWalletRowDTO` use the existing status union types instead of `string`, so the page can look up the existing label constants.
- Options I see: A) keep it. B) change as you say.
- Status: ANSWERED
- Answer (planner, 2026-11-19): accepted as listed ("Also send by email" unchecked by default, the retry resets, the audience label fallbacks, empty grant note → null, typed status unions).
- Doc updated:

### Q-025: changePassword with `revokeOtherSessions: true` logs the customer out of the page after the action
- Task: T-019
- Asked by: Claude (implementing agent)
- Question: The task says `changeUserPassword` calls `auth.api.changePassword({ body: { currentPassword, newPassword, revokeOtherSessions: true }, headers })` and that "Better Auth keeps the current session". In better-auth 1.7.17 that option deletes all sessions and creates a NEW session with a new cookie. In a server action the page that Next renders right after the action still reads the old cookie (`headers()`), so it showed the customer as logged out (header "Log in") and the success message was lost; the e2e test "the customer changes name, e-mail switches and password in the settings" failed. A reload showed the customer logged in.
- Options I see: A) (used for now) call `changePassword` without the option, then `auth.api.revokeOtherSessions({ headers })`; the current session and cookie stay, all other sessions are ended, the unit test (exactly 1 session left, the second session is gone) and the e2e test pass. B) keep `revokeOtherSessions: true` and change `getCurrentUser` / the action so the render after the action sees the new cookie (needs files outside the T-019 list).
- Status: ANSWERED
- Answer (planner, 2026-11-19): accepted. `changePassword` without the option, then `auth.api.revokeOtherSessions({ headers })`, keeps the current session and ends all others, which is what the task wants.
- Doc updated: —

### Q-026: Small differences between the T-020 text and the lint rules / project layout
- Task: T-020
- Asked by: Claude (implementing agent)
- Question: (1) The task says `console.log("database ready")`, but the lint rule `no-console` only allows `error` and `warn` (and rules must not be disabled). I used `console.warn("database ready")`, the same way `email.sender.ts` logs its info line. (2) The project has no `public/` folder, so a plain `COPY .../public` in the Dockerfile would fail; the `build` stage runs `mkdir -p public` so the copy works now and when a folder is added later. (3) `ALL_MODELS` is typed as a small `ModelToBuild[]` type (`collection.collectionName`, `createCollection`, `syncIndexes`) because Mongoose `Model` types of different schemas cannot share one array type without a cast. (4) Q-012 stays OPEN in its own entry: with `await ensureDatabase()` in the test setup, `auth.service.test.ts` passed 10 of 10 runs. (5) `deploy.sh` reads the port for its health check from the container's own `PORT` variable (set in Compose), so one command works for both apps. (6) `pingDatabase` returns `false` at once when `timeoutMs` is 0 or less: with a plain timer race, a very fast local ping could win against `setTimeout(0)` and the required test "is false after a timeout" failed once in 3 runs under coverage.
- Options I see: A) keep it. B) change as you say.
- Status: ANSWERED
- Answer (planner, 2026-11-19): accepted as listed. Also accepted: the build step removes `.next/standalone/.env` in the same `RUN` (Next.js copies `.env` into the standalone output), so no image layer contains the env file.
- Doc updated:

### Q-027: Where to count project requests per IP (D-165)
- Task: T-025
- Asked by: Claude (implementing agent)
- Question: D-165 limits requests to 3 per IP per hour "like T-021", but the T-021 limit code is built for logins and auth emails only (`authAttempts` kinds are fixed, the limits are keyed by email). The `projectRequests` fields listed by the owner have no IP.
- Options I see: A) (used for now) a required `ip` field on `projectRequests` plus the index `{ ip: 1, createdAt: -1 }`; the service counts rows of this IP in the last hour; the IP is never shown or logged. B) add a kind `project_request` to `authAttempts` (changes the auth model and its constants). C) no stored IP, no limit.
- Status: OPEN
- Answer:
- Doc updated: docs/03-data-model.md section 22 (field and index added under option A)

### Q-028: `/llms.txt` sets `revalidate = 3600` but reads the database (T-026)
- Task: T-026
- Asked by: Claude (implementing agent)
- Question: T-026 asks for `export const revalidate = 3600` on `src/app/llms.txt/route.ts`. That route reads the database. `sitemap.ts` uses `force-dynamic` for the same reason, and AGENTS says `pnpm build` runs in CI without a database. A GET route with `revalidate` may be prerendered at build time, which would then fail. I have not run `pnpm build` (it needs the full environment), so this is unverified.
- Options I see: A) keep `revalidate = 3600` and confirm that `pnpm build` in CI passes. B) use `export const dynamic = "force-dynamic"` as `sitemap.ts` does (no hourly cache). C) keep `revalidate` and skip the DB during build.
- Status: OPEN
- Answer:
- Doc updated:

### Q-029: Home page SEO copy cannot claim block themes, page-builder freedom, support terms or PageSpeed numbers
- Task: home page restyle (no task file)
- Asked by: Claude (implementing agent)
- Question: The SEO research suggests "block theme / Full Site Editing", "no page builder", support length and measured PageSpeed numbers. None of these is in docs/00-product.md or docs/01-decisions.md, so the home page does not claim them. The comparison table only uses general, hedged statements about other sellers.
- Options I see: A) (used) leave them out. B) owner confirms the facts (are the themes block themes? support terms? measured scores?) and a planner adds them to the docs, then the copy.
- Status: OPEN
- Answer:
- Doc updated:

### Q-030: Wallet e2e specs fail while wallet payments are hidden (D-171)
- Task: owner change D-171 (no task file)
- Asked by: Claude (implementing agent)
- Question: `WALLET_PAYMENTS_ENABLED` is `false`, so `e2e/wallet.spec.ts` cannot run (checkout shows no wallet option and the wallet pages return 404). Also affected: `e2e/account.spec.ts` ("the overview shows the stats and the Egypt card" expects "Wallet payments waiting" and "Pay with Vodafone Cash or InstaPay") and `e2e/admin-orders.spec.ts` (uses `/admin/orders?method=wallet` and wallet orders; the admin orders pages still work for old wallet orders, so this one may only partly be affected). I did not delete, skip or change any of them.
- Options I see: A) keep them as they are and run them only when the switch is on. B) the owner allows a test-only way to turn the switch on for e2e (needs a decision: it must not be an env variable unless you say so). C) update the account spec to expect no wallet text, and park the wallet spec until the wallet returns.
- Status: ANSWERED
- Answer: Owner (2026-11-30): remove the wallet e2e tests. Deleted `e2e/wallet.spec.ts` and `e2e/admin-orders.spec.ts` (its tests seed a wallet order and test the wallet-only "Mark as refunded"), and removed the wallet checks from `e2e/account.spec.ts`. Wallet unit tests stay, because the wallet code is kept and they still pass.
- Doc updated:
