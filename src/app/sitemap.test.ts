import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { BlogPostModel } from "@/features/blog/blog-post.model";
import { createCategory, createTheme } from "@/shared/test/factories";

describe("sitemap", () => {
  it("lists the pages, categories and published themes with absolute URLs", async () => {
    const category = await createCategory({ slug: "blog-themes" });
    const published = await createTheme({ status: "published", slug: "aurora", categoryId: category._id });
    const draft = await createTheme({ status: "draft", slug: "secret-draft", categoryId: category._id });

    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toEqual([
      "http://localhost:3000/",
      "http://localhost:3000/themes",
      "http://localhost:3000/categories/blog-themes",
      `http://localhost:3000/themes/${published.slug}`,
      "http://localhost:3000/blog",
      "http://localhost:3000/about",
      "http://localhost:3000/terms",
      "http://localhost:3000/privacy",
      "http://localhost:3000/refund-policy",
      "http://localhost:3000/license",
      "http://localhost:3000/contact",
    ]);
    expect(urls).not.toContain(`http://localhost:3000/themes/${draft.slug}`);
    expect(entries.every((entry) => Object.keys(entry).join() === "url")).toBe(true);
  });

  it("lists /blog and the published posts only", async () => {
    await BlogPostModel.create({
      title: "Live post",
      slug: "live-post",
      excerpt: "A published post.",
      body: "Hello",
      status: "published",
      publishedAt: new Date("2026-01-01T00:00:00Z"),
    });
    await BlogPostModel.create({ title: "Draft post", slug: "draft-post", excerpt: "A draft post.", body: "Hello" });

    const urls = (await sitemap()).map((entry) => entry.url);

    expect(urls).toContain("http://localhost:3000/blog");
    expect(urls).toContain("http://localhost:3000/blog/live-post");
    expect(urls).not.toContain("http://localhost:3000/blog/draft-post");
  });
});
