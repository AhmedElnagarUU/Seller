import { describe, expect, it } from "vitest";
import { postInputSchema } from "@/features/blog/blog-post.schemas";

const VALID_INPUT = { title: "  Launch day  ", slug: "launch-day", excerpt: "What we shipped today.", body: "# Hello" };

describe("postInputSchema", () => {
  it("accepts a valid post and trims the title", () => {
    const result = postInputSchema.safeParse(VALID_INPUT);

    expect(result.success).toBe(true);
    expect(result.data).toEqual({
      title: "Launch day",
      slug: "launch-day",
      excerpt: "What we shipped today.",
      body: "# Hello",
    });
  });

  it("rejects a bad slug, a 2-char title, a 9-char excerpt and an empty body", () => {
    const result = postInputSchema.safeParse({ title: "Hi", slug: "Bad Slug", excerpt: "123456789", body: "" });

    expect(result.success).toBe(false);
    const messages = Object.fromEntries(
      (result.error?.issues ?? []).map((issue) => [String(issue.path[0]), issue.message]),
    );
    expect(messages).toEqual({
      title: "Use 3 to 120 characters.",
      slug: "Use lowercase letters, numbers and dashes.",
      excerpt: "Use 10 to 300 characters.",
      body: "Use 1 to 50000 characters.",
    });
  });
});
