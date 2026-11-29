import { formatDate } from "@/shared/lib/dates";
import { ArticleCard } from "@/shared/ui/ArticleCard";
import { ImageFrame } from "@/shared/ui/ImageFrame";
import type { BlogPostCardDTO } from "@/features/blog/blog-post.types";

const CARD_IMAGE_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

type BlogPostCardProps = {
  post: BlogPostCardDTO;
};

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <ArticleCard
      href={`/blog/${post.slug}`}
      title={post.title}
      date={formatDate(post.publishedAt)}
      excerpt={post.excerpt}
      image={
        post.coverImage ? (
          <ImageFrame src={post.coverImage.url} alt={post.coverImage.alt} sizes={CARD_IMAGE_SIZES} aspect="43/24" />
        ) : undefined
      }
    />
  );
}
