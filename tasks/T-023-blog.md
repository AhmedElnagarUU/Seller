# T-023: Blog (public posts, managed from the admin panel)

- Depends on: T-022 (all earlier tasks merged)
- Read first: `AGENTS.md`; `docs/02-architecture.md` (all); `docs/10-testing.md`; this file. Decisions D-154 to D-158 below
  are part of this task: copy them into `docs/01-decisions.md` (new section `## Blog`, after `## Demos`, status `DEFAULT`).
- Patterns to copy (same file layout, naming, error handling, validation, tests):
  - **CRUD + admin pages:** `src/features/categories/*` and `src/app/admin/categories/**` (list, `new`, `[id]` edit, delete).
  - **Public list with pagination + detail:** `src/app/themes/page.tsx`, `src/app/themes/[slug]/page.tsx`,
    `listPublishedThemes`, `getPublishedThemeBySlug`, `src/shared/ui/Pagination.tsx`.
  - **Publish / unpublish:** `src/features/themes/theme-publish.service.ts` + `PublishPanel.tsx` (only the status switch — no checklist).
  - **One image upload (presigned PUT to the public bucket):** `src/features/themes/theme-image.service.ts`,
    `theme-image.actions.ts`, `theme-image.schemas.ts`, `useThemeImageUpload.ts`, `src/shared/storage/keys.ts`.
  - **Markdown rendering:** `src/shared/ui/MarkdownText.tsx` (already used for theme descriptions).

## Goal

The seller writes blog posts in the admin panel (add, edit, publish, unpublish, delete, set a cover image). Visitors read
published posts at `/blog` and `/blog/[slug]`.

## Decisions (add to `docs/01-decisions.md`, section `## Blog`)

| ID    | Decision | Status |
| ----- | -------- | ------ |
| D-154 | The store has a **blog**. Only the admin writes posts. No comments, tags, blog categories, authors, scheduled publishing or rich-text editor in the MVP. | DEFAULT |
| D-155 | A post body is **Markdown**, shown with the existing `MarkdownText` (no raw HTML). A post may have **one cover image** (JPG/PNG/WebP, max 3 MB) in the public bucket under `blog/<postId>/`, uploaded with the same presigned-PUT flow as theme images. | DEFAULT |
| D-156 | A post is `draft` or `published`. `publishedAt` is set the **first** time it is published and kept after unpublish/republish. Drafts are never shown to visitors (`notFound()`). | DEFAULT |
| D-157 | Deleting a post is permanent (after a confirm step) and also deletes its cover image from the bucket. Blog actions are not written to the activity log. | DEFAULT |
| D-158 | Public pages: `/blog` (10 posts per page, newest `publishedAt` first) and `/blog/[slug]`. A "Blog" link is added to the store header and footer. Published posts are listed in `sitemap.xml`. | DEFAULT |

## Packages

None.

## Data model (add as a new section to `docs/03-data-model.md`, next free number, and to the overview list)

Collection `blogPosts` — `BlogPostModel` (`src/features/blog/blog-post.model.ts`), timestamps on.

| Field         | Type                       | Required | Rules |
| ------------- | -------------------------- | -------- | ----- |
| `title`       | string                     | yes      | 3–120 chars, trimmed. |
| `slug`        | string                     | yes      | `slug` format (same as categories/themes). Unique. |
| `excerpt`     | string                     | yes      | 10–300 chars. Shown on the list page and as the meta description. |
| `body`        | string                     | yes      | Markdown, 1–50 000 chars. |
| `status`      | `"draft" \| "published"`   | yes      | Default `"draft"`. |
| `publishedAt` | Date                       | nullable | Set on first publish only (D-156). |
| `coverImage`  | `{ key, alt, width, height }` (`{ _id: false }`) | nullable | Same shape and rules as a theme image. `alt` 1–150 chars. |

Indexes: `{ slug: 1 }` unique; `{ status: 1, publishedAt: -1 }`.
Register the model wherever all models are listed (see `ALL_MODELS` / `ensure-database.test.ts`).

## Pages (add rows to `docs/05-pages.md`: public in section 3, admin in section 5)

Public (store header/footer as usual):
- `/blog?page=` → `listPublishedPosts({ page })` → `{ items: BlogPostCardDTO[], page, totalPages, total }`.
  Heading "Blog". Grid of cards: cover (or the existing image placeholder pattern), title (link), date (`formatDate`), excerpt.
  Empty state text: "No posts yet." `Pagination` when `totalPages > 1`. Metadata title `Blog · Theme Store`.
- `/blog/[slug]` → `getPublishedPostBySlug(slug)` or `notFound()`. Cover image, Heading = title, date, `MarkdownText` body,
  `TextLink` "← All posts" → `/blog`. Metadata: title `<title> · Theme Store`, description = excerpt.

Admin (inside `AdminShell`, `requireAdmin`, menu link **"Blog"** → `/admin/blog` added to `AdminNav` after "Categories"):
- `/admin/blog` → Heading "Blog", `ButtonLink` "New post" → `/admin/blog/new`, `Table`: Title (link to edit), Status (`Badge`),
  Published (date or "—"), Updated. Empty state "No posts yet.". Newest `updatedAt` first, no pagination (D-154 small volume).
- `/admin/blog/new` → `BlogPostForm` (Title, Slug, Excerpt, Body textarea) → on success redirect to `/admin/blog/<id>`.
- `/admin/blog/[id]` → same form (edit) + **publish panel** ("Publish" / "Unpublish" button, current status) + **cover image**
  section (upload / replace / remove, alt text field) + **delete** section ("Delete post" button with a confirm step, copy the
  category delete UI). Unknown id → `notFound()`.
  After every write, `revalidatePath` for `/blog`, `/blog/[slug]` ("page"), `/admin/blog`, `/sitemap.xml`.

## Files

```
docs/01-decisions.md, docs/03-data-model.md, docs/05-pages.md   (update as described above)
tasks/README.md                                                  (add T-022 and T-023 rows only if the file lists tasks in a table)

src/features/blog/blog-post.model.ts          BlogPostModel, BlogPostRecord
src/features/blog/blog-post.repository.ts
src/features/blog/blog-post.constants.ts      lengths, POSTS_PER_PAGE = 10, image limits (reuse theme values by import if they are exported, else same values)
src/features/blog/blog-post.schemas.ts        zod: post input, cover upload/add/remove/alt inputs
src/features/blog/blog-post.types.ts          BlogPostCardDTO, BlogPostDTO, BlogPostAdminDTO, BlogPostAdminListItemDTO
src/features/blog/blog-post.mapper.ts
src/features/blog/blog-post.service.ts        createPost, updatePost, deletePost, publishPost, unpublishPost,
                                              listPostsForAdmin, getPostById, listPublishedPosts, getPublishedPostBySlug, listPublishedPostSlugs
src/features/blog/blog-cover.service.ts       createCoverUploadUrl, setCoverImage, removeCoverImage, updateCoverAlt
src/features/blog/blog-post.actions.ts        create/update/delete/publish/unpublish actions (requireAdmin first, like category.actions.ts)
src/features/blog/blog-cover.actions.ts
src/features/blog/components/BlogPostCard.tsx, BlogPostList.tsx (public)
src/features/blog/components/BlogPostView.tsx                   (public detail)
src/features/blog/components/admin/BlogPostForm.tsx, BlogPostTable.tsx, BlogPublishPanel.tsx,
                                   BlogCoverManager.tsx, useBlogCoverUpload.ts, DeleteBlogPost.tsx
src/features/blog/*.test.ts                   see Required tests
src/shared/storage/keys.ts                    add blogCoverPrefix(postId), newBlogCoverKey(postId, type)
src/app/blog/page.tsx, src/app/blog/[slug]/page.tsx
src/app/admin/blog/page.tsx, src/app/admin/blog/new/page.tsx, src/app/admin/blog/[id]/page.tsx
src/shared/layout/AdminNav.tsx                add the "Blog" link
src/shared/layout/StoreHeader.tsx, src/shared/layout/StoreFooter.tsx   add the "Blog" link
src/app/sitemap.ts (+ its test)               add /blog and every published post
the file that lists all models (ALL_MODELS)   register BlogPostModel
```

## Messages (exact text)

- Slug taken: `"This slug is already used by another post."` (`CONFLICT`)
- Not found: `"Post not found."` (`NOT_FOUND`)
- Bad image: `"Please upload a JPG, PNG or WebP image up to 3 MB."`; upload missing: `"We could not find the uploaded image. Please upload it again."`
- Validation messages: copy the style of `category.schemas.ts`.

## Required tests

`blog-post.schemas.test.ts`
- [ ] postInputSchema › accepts a valid post and trims the title
- [ ] postInputSchema › rejects a bad slug, a 2-char title, a 9-char excerpt and an empty body (exact messages)

`blog-post.service.test.ts` (in-memory MongoDB, `setTestNow`)
- [ ] createPost › saves a draft with publishedAt null
- [ ] createPost › refuses a used slug with CONFLICT "This slug is already used by another post."
- [ ] updatePost › changes the fields; refuses another post's slug; NOT_FOUND for an unknown id
- [ ] publishPost › sets status published and publishedAt = now on first publish; keeps the first publishedAt after unpublish + publish
- [ ] listPublishedPosts › returns only published posts, newest publishedAt first, 10 per page with correct totalPages
- [ ] getPublishedPostBySlug › returns null for a draft and for an unknown slug
- [ ] deletePost › removes the post and deletes its cover image through the S3 fake

`blog-cover.service.test.ts` (S3 fake from `src/shared/test/fakes/`)
- [ ] createCoverUploadUrl › refuses a GIF and a 4 MB image with the bad-image message
- [ ] setCoverImage › refuses a key outside `blog/<postId>/`; saves a stored image; replacing deletes the old file
- [ ] removeCoverImage › clears coverImage and deletes the file

`sitemap.test.ts` (append): lists `/blog` and `/blog/<slug>` of published posts only.
`ensure-database.test.ts` keeps passing.

Break check (≥ 3): drop the `status: "published"` filter in the public queries; overwrite `publishedAt` on every publish;
skip the cover key prefix check; skip deleting the cover on post delete.

## Do NOT

- Do not add packages, a rich-text editor, comments, tags or scheduled posts.
- Do not render raw HTML from the body. Do not log post bodies.
- Do not change existing tests (only append to `sitemap.test.ts` as listed).
- Visual classes only in `src/shared/ui` / `src/shared/layout` (`pnpm check:styles`). No `any`, `@ts-ignore`, `eslint-disable`.

## Verify

```
pnpm lint && pnpm typecheck && pnpm check:styles && pnpm check:focused && pnpm test
```
(`pnpm build` and `pnpm e2e` need the full stack; run them if it is available.)

Commit: `T-023: blog with admin management`
