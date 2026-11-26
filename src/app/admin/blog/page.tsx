import type { Metadata } from "next";
import { Inline } from "@/shared/layout/Inline";
import { Stack } from "@/shared/layout/Stack";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { Heading } from "@/shared/ui/Heading";
import { Text } from "@/shared/ui/Text";
import { requireAdmin } from "@/features/auth/session";
import { BlogPostTable } from "@/features/blog/components/admin/BlogPostTable";
import { listPostsForAdmin } from "@/features/blog/blog-post.service";

export const metadata: Metadata = {
  title: "Blog · Theme Store",
  robots: { index: false },
};

export default async function AdminBlogPage() {
  await requireAdmin();
  const posts = await listPostsForAdmin();

  return (
    <Stack>
      <Inline justify="between">
        <Heading level={1}>Blog</Heading>
        <ButtonLink href="/admin/blog/new">New post</ButtonLink>
      </Inline>
      {posts.length > 0 ? <BlogPostTable posts={posts} /> : <Text>No posts yet.</Text>}
    </Stack>
  );
}
