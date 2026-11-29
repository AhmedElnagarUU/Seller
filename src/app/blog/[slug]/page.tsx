import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { env } from "@/shared/config/env";
import { blogPostingJsonLd, jsonLdToHtml } from "@/shared/seo/json-ld";
import { BlogPostView } from "@/features/blog/components/BlogPostView";
import { getPublishedPostBySlug } from "@/features/blog/blog-post.service";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Bochke" };
  const title = `${post.title} · Bochke`;
  const url = `${env.APP_URL}/blog/${post.slug}`;
  const coverImage = post.coverImage;
  return {
    title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.publishedAt.toISOString(),
      images: coverImage
        ? [{ url: coverImage.url, width: coverImage.width, height: coverImage.height, alt: coverImage.alt }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
      images: coverImage ? [coverImage.url] : [],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdToHtml(blogPostingJsonLd(post, env.APP_URL)) }}
      />
      <BlogPostView post={post} />
    </>
  );
}
