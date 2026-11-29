import { describe, expect, it } from "vitest";
import {
  createCoverUploadUrl,
  removeCoverImage,
  setCoverImage,
  updateCoverAlt,
} from "@/features/blog/blog-cover.service";
import { BlogPostModel } from "@/features/blog/blog-post.model";
import { fakeStorage } from "@/shared/test/fakes/fake-storage";

const BAD_IMAGE_MESSAGE = "Please upload a JPG, PNG or WebP image up to 3 MB.";
const UPLOAD_NOT_FOUND_MESSAGE = "We could not find the uploaded image. Please upload it again.";
const FOUR_MB = 4 * 1_048_576;

const POST_INPUT = { title: "Launch day", slug: "launch-day", excerpt: "What we shipped today.", body: "# Hello" };

function putImage(key: string): void {
  fakeStorage.putTestObject({ bucket: "public", key, contentType: "image/png", body: "png-bytes" });
}

describe("createCoverUploadUrl", () => {
  it("refuses a GIF and a 4 MB image with the bad-image message", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    const postId = post._id.toString();

    await expect(createCoverUploadUrl({ postId, contentType: "image/gif", sizeBytes: 1000 })).rejects.toMatchObject({
      code: "INVALID",
      message: BAD_IMAGE_MESSAGE,
    });
    await expect(createCoverUploadUrl({ postId, contentType: "image/png", sizeBytes: FOUR_MB })).rejects.toMatchObject({
      code: "INVALID",
      message: BAD_IMAGE_MESSAGE,
    });

    expect(fakeStorage.uploadUrlRequests).toEqual([]);
  });

  it("returns a presigned upload under blog/<postId>/ for a PNG", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    const postId = post._id.toString();

    const upload = await createCoverUploadUrl({ postId, contentType: "image/png", sizeBytes: 1000 });

    expect(upload.key.startsWith(`blog/${postId}/`)).toBe(true);
    expect(upload.key.endsWith(".png")).toBe(true);
    expect(fakeStorage.uploadUrlRequests).toHaveLength(1);
    expect(fakeStorage.uploadUrlRequests[0]?.bucket).toBe("public");
  });
});

describe("setCoverImage", () => {
  it("refuses a key outside blog/<postId>/", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    putImage("blog/another-post/file.png");

    await expect(
      setCoverImage({
        postId: post._id.toString(),
        key: "blog/another-post/file.png",
        alt: "",
        width: 800,
        height: 600,
      }),
    ).rejects.toMatchObject({ code: "INVALID", message: UPLOAD_NOT_FOUND_MESSAGE });

    expect((await BlogPostModel.findById(post._id).lean())?.coverImage).toBeNull();
  });

  it("saves a stored image", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    const postId = post._id.toString();
    putImage(`blog/${postId}/one.png`);

    await setCoverImage({ postId, key: `blog/${postId}/one.png`, alt: "First", width: 800, height: 600 });

    const saved = await BlogPostModel.findById(postId).lean();
    expect(saved?.coverImage).toEqual({ key: `blog/${postId}/one.png`, alt: "First", width: 800, height: 600 });
  });

  it("refuses a key that was never uploaded", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    const postId = post._id.toString();

    await expect(
      setCoverImage({ postId, key: `blog/${postId}/missing.png`, alt: "", width: 800, height: 600 }),
    ).rejects.toMatchObject({ code: "INVALID", message: UPLOAD_NOT_FOUND_MESSAGE });
  });

  it("deletes the old file when the cover is replaced", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    const postId = post._id.toString();
    putImage(`blog/${postId}/one.png`);
    putImage(`blog/${postId}/two.png`);
    await setCoverImage({ postId, key: `blog/${postId}/one.png`, alt: "First", width: 800, height: 600 });

    await setCoverImage({ postId, key: `blog/${postId}/two.png`, alt: "Second", width: 900, height: 700 });

    const saved = await BlogPostModel.findById(postId).lean();
    expect(saved?.coverImage?.key).toBe(`blog/${postId}/two.png`);
    expect(saved?.coverImage?.alt).toBe("Second");
    expect(fakeStorage.objects.has(`public/blog/${postId}/one.png`)).toBe(false);
    expect(fakeStorage.objects.has(`public/blog/${postId}/two.png`)).toBe(true);
  });
});

describe("removeCoverImage", () => {
  it("clears coverImage and deletes the file", async () => {
    const post = await BlogPostModel.create(POST_INPUT);
    const postId = post._id.toString();
    putImage(`blog/${postId}/one.png`);
    await setCoverImage({ postId, key: `blog/${postId}/one.png`, alt: "First", width: 800, height: 600 });

    await removeCoverImage({ postId });

    expect((await BlogPostModel.findById(postId).lean())?.coverImage).toBeNull();
    expect(fakeStorage.objects.has(`public/blog/${postId}/one.png`)).toBe(false);
  });
});

describe("updateCoverAlt", () => {
  it("changes the alt text of the cover", async () => {
    const post = await BlogPostModel.create({
      ...POST_INPUT,
      coverImage: { key: "blog/x/one.png", alt: "Old", width: 800, height: 600 },
    });

    await updateCoverAlt({ postId: post._id.toString(), alt: "New alt" });

    expect((await BlogPostModel.findById(post._id).lean())?.coverImage?.alt).toBe("New alt");
  });
});
