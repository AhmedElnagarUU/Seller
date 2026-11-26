import type { Metadata } from "next";
import { PageContainer } from "@/shared/layout/PageContainer";
import { Stack } from "@/shared/layout/Stack";
import { Heading } from "@/shared/ui/Heading";
import { Pagination } from "@/shared/ui/Pagination";
import { Text } from "@/shared/ui/Text";
import { BlogPostList } from "@/features/blog/components/BlogPostList";
import { listPublishedPosts } from "@/features/blog/blog-post.service";

export const metadata: Metadata = {
  title: "Blog · Theme Store",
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
    <PageContainer width="wide">
      <Stack gap="lg">
        <Heading level={1}>Blog</Heading>
        {result.items.length > 0 ? <BlogPostList posts={result.items} /> : <Text>No posts yet.</Text>}
        <Pagination page={result.page} totalPages={result.totalPages} buildHref={buildHref} />
      </Stack>
    </PageContainer>
  );
}
