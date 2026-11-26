import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer } from "@/shared/layout/PageContainer";
import { BlogPostView } from "@/features/blog/components/BlogPostView";
import { getPublishedPostBySlug } from "@/features/blog/blog-post.service";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Theme Store" };
  return {
    title: `${post.title} · Theme Store`,
    description: post.excerpt,
    openGraph: { images: post.coverImage ? [post.coverImage.url] : [] },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  return (
    <PageContainer>
      <BlogPostView post={post} />
    </PageContainer>
  );
}
