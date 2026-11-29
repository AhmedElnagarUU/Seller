import { describe, expect, it } from "vitest";
import { BlogPostModel } from "@/features/blog/blog-post.model";
import {
  createPost,
  deletePost,
  getPublishedPostBySlug,
  listPublishedPosts,
  publishPost,
  unpublishPost,
  updatePost,
} from "@/features/blog/blog-post.service";
import { setTestNow } from "@/shared/lib/clock";
import { fakeStorage } from "@/shared/test/fakes/fake-storage";

const UNKNOWN_ID = "665f1c2e8f1b2c3d4e5f6a7b";
const SLUG_TAKEN_MESSAGE = "This slug is already used by another post.";

const POST_INPUT = { title: "Launch day", slug: "launch-day", excerpt: "What we shipped today.", body: "# Hello" };

async function insertPost(overrides: Record<string, unknown> = {}) {
  return BlogPostModel.create({ ...POST_INPUT, ...overrides });
}

describe("createPost", () => {
  it("saves a draft with publishedAt null", async () => {
    const { id } = await createPost(POST_INPUT);

    const saved = await BlogPostModel.findById(id).lean();
    expect(saved?.title).toBe("Launch day");
    expect(saved?.slug).toBe("launch-day");
    expect(saved?.excerpt).toBe("What we shipped today.");
    expect(saved?.body).toBe("# Hello");
    expect(saved?.status).toBe("draft");
    expect(saved?.publishedAt).toBeNull();
    expect(saved?.coverImage).toBeNull();
  });

  it("refuses a used slug with CONFLICT", async () => {
    await insertPost();

    await expect(createPost({ ...POST_INPUT, title: "Another" })).rejects.toMatchObject({
      code: "CONFLICT",
      message: SLUG_TAKEN_MESSAGE,
    });

    expect(await BlogPostModel.countDocuments()).toBe(1);
  });
});

describe("updatePost", () => {
  it("changes the fields", async () => {
    const post = await insertPost();

    await updatePost(post._id.toString(), {
      title: "New title",
      slug: "new-title",
      excerpt: "A new excerpt.",
      body: "New",
    });

    const saved = await BlogPostModel.findById(post._id).lean();
    expect(saved?.title).toBe("New title");
    expect(saved?.slug).toBe("new-title");
    expect(saved?.excerpt).toBe("A new excerpt.");
    expect(saved?.body).toBe("New");
  });

  it("refuses another post's slug", async () => {
    await insertPost();
    const other = await insertPost({ slug: "other" });

    await expect(updatePost(other._id.toString(), POST_INPUT)).rejects.toMatchObject({
      code: "CONFLICT",
      message: SLUG_TAKEN_MESSAGE,
    });

    expect((await BlogPostModel.findById(other._id).lean())?.slug).toBe("other");
  });

  it("refuses an unknown id with NOT_FOUND", async () => {
    await expect(updatePost(UNKNOWN_ID, POST_INPUT)).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: "Post not found.",
    });
  });
});

describe("publishPost", () => {
  it("sets status published and publishedAt = now on first publish", async () => {
    setTestNow(new Date("2026-03-01T10:00:00Z"));
    const post = await insertPost();

    await publishPost(post._id.toString());

    const saved = await BlogPostModel.findById(post._id).lean();
    expect(saved?.status).toBe("published");
    expect(saved?.publishedAt).toEqual(new Date("2026-03-01T10:00:00Z"));
  });

  it("keeps the first publishedAt after unpublish and publish", async () => {
    setTestNow(new Date("2026-03-01T10:00:00Z"));
    const post = await insertPost();
    const id = post._id.toString();
    await publishPost(id);

    await unpublishPost(id);
    expect((await BlogPostModel.findById(id).lean())?.status).toBe("draft");
    setTestNow(new Date("2026-04-01T10:00:00Z"));
    await publishPost(id);

    const saved = await BlogPostModel.findById(id).lean();
    expect(saved?.status).toBe("published");
    expect(saved?.publishedAt).toEqual(new Date("2026-03-01T10:00:00Z"));
  });

  it("refuses an unknown id with NOT_FOUND", async () => {
    await expect(publishPost(UNKNOWN_ID)).rejects.toMatchObject({ code: "NOT_FOUND", message: "Post not found." });
  });
});

describe("listPublishedPosts", () => {
  it("returns only published posts, newest publishedAt first, 10 per page with correct totalPages", async () => {
    for (let index = 1; index <= 12; index += 1) {
      await insertPost({
        slug: `post-${index}`,
        status: "published",
        publishedAt: new Date(Date.UTC(2026, 0, index)),
      });
    }
    await insertPost({ slug: "a-draft" });

    const first = await listPublishedPosts({ page: 1 });
    const second = await listPublishedPosts({ page: 2 });

    expect(first.total).toBe(12);
    expect(first.totalPages).toBe(2);
    expect(first.page).toBe(1);
    expect(first.items.map((post) => post.slug)).toEqual([
      "post-12",
      "post-11",
      "post-10",
      "post-9",
      "post-8",
      "post-7",
      "post-6",
      "post-5",
      "post-4",
      "post-3",
    ]);
    expect(second.items.map((post) => post.slug)).toEqual(["post-2", "post-1"]);
  });
});

describe("getPublishedPostBySlug", () => {
  it("returns null for a draft and for an unknown slug", async () => {
    await insertPost();

    expect(await getPublishedPostBySlug("launch-day")).toBeNull();
    expect(await getPublishedPostBySlug("missing")).toBeNull();
  });

  it("returns a published post", async () => {
    await insertPost({ status: "published", publishedAt: new Date("2026-01-01T00:00:00Z") });

    const post = await getPublishedPostBySlug("launch-day");

    expect(post?.title).toBe("Launch day");
    expect(post?.body).toBe("# Hello");
    expect(post?.publishedAt).toEqual(new Date("2026-01-01T00:00:00Z"));
  });
});

describe("deletePost", () => {
  it("removes the post and deletes its cover image through the S3 fake", async () => {
    const post = await insertPost({ coverImage: { key: "blog/abc/cover.png", alt: "Cover", width: 800, height: 600 } });
    fakeStorage.putTestObject({ bucket: "public", key: "blog/abc/cover.png", contentType: "image/png", body: "png" });

    await deletePost(post._id.toString());

    expect(await BlogPostModel.countDocuments()).toBe(0);
    expect(fakeStorage.objects.has("public/blog/abc/cover.png")).toBe(false);
  });

  it("refuses an unknown id with NOT_FOUND", async () => {
    await expect(deletePost(UNKNOWN_ID)).rejects.toMatchObject({ code: "NOT_FOUND", message: "Post not found." });
  });
});
