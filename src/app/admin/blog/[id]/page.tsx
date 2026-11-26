import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Stack } from "@/shared/layout/Stack";
import { Divider } from "@/shared/ui/Divider";
import { Heading } from "@/shared/ui/Heading";
import { requireAdmin } from "@/features/auth/session";
import { BlogCoverManager } from "@/features/blog/components/admin/BlogCoverManager";
import { BlogPostForm } from "@/features/blog/components/admin/BlogPostForm";
import { BlogPublishPanel } from "@/features/blog/components/admin/BlogPublishPanel";
import { DeleteBlogPost } from "@/features/blog/components/admin/DeleteBlogPost";
import { getPostById } from "@/features/blog/blog-post.service";

export const metadata: Metadata = {
  title: "Edit post · Theme Store",
  robots: { index: false },
};

type EditBlogPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditBlogPostPage({ params }: EditBlogPostPageProps) {
  await requireAdmin();
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();

  return (
    <Stack gap="lg">
      <Heading level={1}>{post.title}</Heading>
      <BlogPublishPanel postId={post.id} status={post.status} />
      <Divider />
      <BlogPostForm post={post} />
      <Divider />
      <BlogCoverManager postId={post.id} coverImage={post.coverImage} />
      <Divider />
      <DeleteBlogPost postId={post.id} />
    </Stack>
  );
}
