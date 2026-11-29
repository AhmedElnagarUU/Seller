import type { Metadata } from "next";
import { env } from "@/shared/config/env";
import { Section } from "@/shared/layout/Section";
import { Stack } from "@/shared/layout/Stack";
import { FeatureCard } from "@/shared/ui/FeatureCard";
import { PageHero } from "@/shared/ui/PageHero";
import { Pagination } from "@/shared/ui/Pagination";
import { BlogPostList } from "@/features/blog/components/BlogPostList";
import { listPublishedPosts } from "@/features/blog/blog-post.service";

const BLOG_TITLE = "Blog · Bochke";
const BLOG_URL = `${env.APP_URL}/blog`;

export const metadata: Metadata = {
  title: BLOG_TITLE,
  alternates: { canonical: BLOG_URL },
  openGraph: { title: BLOG_TITLE, url: BLOG_URL, type: "website" },
};

type BlogPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// "?page=3" becomes 3. Anything else becomes 1.
function readPage(value: string | string[] | undefined): number {
  const page = Number(typeof value === "string" ? value : "1");
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

function buildHref(page: number): string {
  return `/blog?page=${page}`;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { page } = await searchParams;
  const result = await listPublishedPosts({ page: readPage(page) });

  return (
    <>
      <PageHero eyebrow="Journal" title="Blog">
        <p>Notes on WordPress themes and building sites.</p>
      </PageHero>
      <Section noBorder>
        <Stack gap="xl">
          {result.items.length > 0 ? (
            <BlogPostList posts={result.items} />
          ) : (
            <FeatureCard title="No posts yet.">
              New articles will appear here as soon as they are published.
            </FeatureCard>
          )}
          <Pagination page={result.page} totalPages={result.totalPages} buildHref={buildHref} />
        </Stack>
      </Section>
    </>
  );
}
