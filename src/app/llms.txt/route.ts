import { env } from "@/shared/config/env";
import { INFO_PAGES } from "@/features/content/content.constants";
import { listPublishedPosts } from "@/features/blog/blog-post.service";
import type { BlogPostCardDTO } from "@/features/blog/blog-post.types";
import { listPublishedThemes } from "@/features/themes/theme.service";
import type { ThemeCardDTO } from "@/features/themes/theme.types";

// AI assistants read this file. It changes at most once an hour (D-168, llmstxt.org format).
// Reads the database, so it is rendered on each request (like sitemap.ts); CI builds without a database.
export const dynamic = "force-dynamic";

const SITE_SUMMARY =
  "Bochke sells premium WordPress themes. A customer pays once per theme and gets every future version by download. Customers in Egypt can also pay with an Egyptian mobile wallet.";

type LlmsLink = { title: string; url: string; description: string };

// Walks every page of a paginated list. The store is small, so this stays simple.
async function listAllPublishedPosts(): Promise<BlogPostCardDTO[]> {
  const posts: BlogPostCardDTO[] = [];
  let page = 1;
  let totalPages = 1;
  while (page <= totalPages) {
    const result = await listPublishedPosts({ page });
    posts.push(...result.items);
    totalPages = result.totalPages;
    page += 1;
  }
  return posts;
}

// Walks every page of the published themes.
async function listAllPublishedThemes(): Promise<ThemeCardDTO[]> {
  const themes: ThemeCardDTO[] = [];
  let page = 1;
  let totalPages = 1;
  while (page <= totalPages) {
    const result = await listPublishedThemes({ page });
    themes.push(...result.items);
    totalPages = result.totalPages;
    page += 1;
  }
  return themes;
}

// Markdown link text must not contain unescaped brackets.
function escapeLinkText(text: string): string {
  return text.replace(/[[\]]/g, "\\$&");
}

// A description must stay on one line.
function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function formatLink(link: LlmsLink): string {
  return `- [${escapeLinkText(link.title)}](${link.url}): ${oneLine(link.description)}`;
}

function keyPageLinks(baseUrl: string): LlmsLink[] {
  return [
    { title: "Themes", url: `${baseUrl}/themes`, description: "Every premium WordPress theme for sale." },
    { title: "Blog", url: `${baseUrl}/blog`, description: "Articles about the themes and WordPress." },
    { title: "Contact", url: `${baseUrl}/contact`, description: "Ask a question or request a custom theme." },
    ...INFO_PAGES.map((page) => ({
      title: page.title,
      url: `${baseUrl}/${page.slug}`,
      description: `${page.title} of the store.`,
    })),
  ];
}

function buildLlmsText(input: { baseUrl: string; posts: BlogPostCardDTO[]; themes: ThemeCardDTO[] }): string {
  const lines = [
    "# Bochke",
    "",
    `> ${SITE_SUMMARY}`,
    "",
    "## Key pages",
    ...keyPageLinks(input.baseUrl).map(formatLink),
    "",
    "## Blog posts",
    ...input.posts.map((post) =>
      formatLink({ title: post.title, url: `${input.baseUrl}/blog/${post.slug}`, description: post.excerpt }),
    ),
    "",
    "## Themes",
    ...input.themes.map((theme) =>
      formatLink({ title: theme.name, url: `${input.baseUrl}/themes/${theme.slug}`, description: theme.tagline }),
    ),
  ];
  return `${lines.join("\n")}\n`;
}

export async function GET(): Promise<Response> {
  const [posts, themes] = await Promise.all([listAllPublishedPosts(), listAllPublishedThemes()]);
  const text = buildLlmsText({ baseUrl: env.APP_URL, posts, themes });
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
