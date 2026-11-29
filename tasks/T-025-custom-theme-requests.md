# T-025: Custom theme requests (contact form, saved, emailed, shown in the admin panel)

- Depends on: T-024 (all earlier tasks merged)
- Read first: `AGENTS.md`; `docs/01-decisions.md` D-164, D-165 (added with this task); `docs/03-data-model.md` section 22;
  `docs/05-pages.md` (`/contact`, `/admin/requests`); `docs/02-architecture.md` sections 5, 6, 9; `docs/10-testing.md`.
  Copy `src/features/feedback/*` (form, action, service, admin pages), the limit pattern of `sendFeedback` and
  `src/features/auth/client-ip.ts` (T-021), and the email pattern of `src/features/emails/email.service.ts`.

## Why

The owner decided that Bochke also builds **custom themes** (D-164). Visitors ask for one on `/contact`, with no login.
There is no payment, quote or chat in the app: the owner replies by email.

## Goal

1. `/contact` gets a "Custom work" hero, a request form (left) and an info column (right), see `docs/05-pages.md`.
2. A sent request is saved (`projectRequests`) and emailed to `SUPPORT_EMAIL`; the email's reply-to is the visitor's address.
   A failed email is logged (no message text) and the request stays saved.
3. At most 3 requests per IP per hour (D-165): the 4th fails with "Too many requests. Please try again later."
   A filled hidden field `website2` (honeypot) saves nothing, sends nothing and still shows the success message.
4. The admin sees the requests in `/admin/requests` (list, 20 per page) and `/admin/requests/[id]` (detail, "Reply by email",
   status new / replied / closed). The menu link "Requests" shows the number of `new` requests.

**Not in this task:** quotes, payments, chat, file uploads, CAPTCHA, customer notifications, an activity log entry.

## Packages

None.

## Files

```
docs/01-decisions.md, docs/03-data-model.md, docs/05-pages.md, tasks/README.md   (already updated with this task)
docs/QUESTIONS.md                                  (Q-027: the `ip` field)

src/features/projects/project-request.{model,repository,constants,schemas,types,mapper,service,actions}.ts
src/features/projects/project-request.schemas.test.ts / project-request.service.test.ts
src/features/projects/components/ProjectRequestForm.tsx
src/features/projects/components/admin/{ProjectRequestTable,ProjectRequestStatusBadge,ProjectRequestStatusForm}.tsx
src/features/emails/templates/ProjectRequestEmail.tsx
src/features/emails/email.service.ts               (change) sendProjectRequestEmail
src/features/emails/email.types.ts                 (change) EmailMessage.replyTo (optional)
src/features/emails/email.sender.ts                (change) Resend reply-to = message.replyTo ?? SUPPORT_EMAIL
src/app/contact/page.tsx                           (change)
src/app/admin/requests/page.tsx, src/app/admin/requests/[id]/page.tsx
src/app/admin/layout.tsx                           (change) badge count
src/shared/layout/AdminNav.tsx                     (change) "Requests" link (Briefcase icon)
src/shared/ui/{Eyebrow,StepList,HoneypotField}.tsx (new)
src/shared/db/models.ts                            (change) ProjectRequestModel in ALL_MODELS
```

## Required tests

`project-request.schemas.test.ts`
- [ ] projectRequestInputSchema › accepts a valid request and trims
- [ ] projectRequestInputSchema › rejects a short name, a bad email, a 19-character message and an http address (exact messages)

`project-request.service.test.ts` (real in-memory MongoDB, fake email sender)
- [ ] createProjectRequest › saves the request with status new and emails SUPPORT_EMAIL with reply-to the visitor
- [ ] createProjectRequest › a filled honeypot saves nothing and sends nothing but returns success
- [ ] createProjectRequest › the 4th request from one IP within an hour is refused with the rate-limit message
- [ ] createProjectRequest › still saves when the email sender fails
- [ ] listProjectRequests › lists newest first, 20 per page
- [ ] countNewRequests › counts only new requests
- [ ] updateProjectRequestStatus › changes the status; NOT_FOUND for an unknown id

Break check (≥ 3): remove the honeypot check; change the limit to `>`; drop `replyTo`; sort oldest first.

## Do NOT

- Do not add a package, an environment variable or a route other than the two admin pages.
- Do not change or delete any existing test.
- Do not put visual Tailwind classes outside `src/shared/ui` and `src/shared/layout`.
- Do not log the visitor's message, email or IP.
- No `any`, no `@ts-ignore`, no `eslint-disable`.

## Verify

```
pnpm lint && pnpm typecheck && pnpm check:styles && pnpm check:focused && pnpm test
```

Commit: `T-025: custom theme requests`
