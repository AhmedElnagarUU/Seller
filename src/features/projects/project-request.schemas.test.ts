import { describe, expect, it } from "vitest";
import { projectRequestInputSchema } from "@/features/projects/project-request.schemas";

const VALID = {
  name: "Ann Smith",
  email: "ann@example.com",
  company: "",
  projectType: "new-theme",
  budget: "500-1500",
  timeline: "flexible",
  websiteUrl: "",
  message: "I need a theme for my bakery blog.",
};

function messagesOf(result: ReturnType<typeof projectRequestInputSchema.safeParse>): [PropertyKey, string][] {
  return result.error?.issues.map((issue) => [issue.path[0] ?? "", issue.message]) ?? [];
}

describe("projectRequestInputSchema", () => {
  it("accepts a valid request and trims the ends, keeping inner line breaks", () => {
    const result = projectRequestInputSchema.safeParse({
      ...VALID,
      name: "  Ann Smith  ",
      email: "  ann@example.com ",
      company: "  Bakery Ltd ",
      websiteUrl: " https://bakery.example.com ",
      message: "  Line one of the project.\nLine two.  ",
    });

    expect(result.success && result.data).toEqual({
      ...VALID,
      company: "Bakery Ltd",
      websiteUrl: "https://bakery.example.com",
      message: "Line one of the project.\nLine two.",
    });
  });

  it("rejects a 1-character name with the exact message", () => {
    const result = projectRequestInputSchema.safeParse({ ...VALID, name: " A " });

    expect(messagesOf(result)).toEqual([["name", "Enter your name (2–80 characters)."]]);
  });

  it("rejects a bad email with the exact message", () => {
    const result = projectRequestInputSchema.safeParse({ ...VALID, email: "ann@" });

    expect(messagesOf(result)).toEqual([["email", "Enter a valid email address."]]);
  });

  it("rejects a 19-character message and accepts exactly 20", () => {
    const tooShort = projectRequestInputSchema.safeParse({ ...VALID, message: "a".repeat(19) });
    const longEnough = projectRequestInputSchema.safeParse({ ...VALID, message: "a".repeat(20) });

    expect(messagesOf(tooShort)).toEqual([["message", "Tell us a bit more (at least 20 characters)."]]);
    expect(longEnough.success).toBe(true);
  });

  it("rejects an http website address with the exact message", () => {
    const result = projectRequestInputSchema.safeParse({ ...VALID, websiteUrl: "http://bakery.example.com" });

    expect(messagesOf(result)).toEqual([["websiteUrl", "Enter a website address starting with https://"]]);
  });

  it("rejects an unknown project type, budget and timeline", () => {
    const result = projectRequestInputSchema.safeParse({ ...VALID, projectType: "x", budget: "y", timeline: "z" });

    expect(messagesOf(result)).toEqual([
      ["projectType", "Choose one of the options."],
      ["budget", "Choose one of the options."],
      ["timeline", "Choose one of the options."],
    ]);
  });
});
