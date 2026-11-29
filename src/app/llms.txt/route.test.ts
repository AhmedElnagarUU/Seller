import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms.txt/route";
import { BlogPostModel } from "@/features/blog/blog-post.model";
import { createTheme } from "@/shared/test/factories";

describe("GET /llms.txt", () => {
  it("lists only the published posts and themes", async () => {
    await BlogPostModel.create({
      title: "Live post",
      slug: "live-post",
      excerpt: "A published post.",
      body: "Hello",
      status: "published",
      publishedAt: new Date("2026-01-01T00:00:00Z"),
    });
    await BlogPostModel.create({ title: "Draft post", slug: "draft-post", excerpt: "A draft post.", body: "Hello" });
    await createTheme({ status: "published", slug: "aurora", name: "Aurora", tagline: "A bright blog theme." });
    await createTheme({ status: "draft", slug: "secret-draft", name: "Secret", tagline: "Not for sale yet." });

    const response = await GET();
    const text = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect(text.startsWith("# Bochke\n")).toBe(true);
    expect(text).toContain("- [Live post](http://localhost:3000/blog/live-post): A published post.");
    expect(text).toContain("- [Aurora](http://localhost:3000/themes/aurora): A bright blog theme.");
    expect(text).not.toContain("draft-post");
    expect(text).not.toContain("secret-draft");
    expect(text).not.toContain("Not for sale yet.");
  });
});
