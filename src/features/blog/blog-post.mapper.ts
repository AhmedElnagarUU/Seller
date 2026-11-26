import { publicImageUrl } from "@/shared/storage/public-url";
import type { BlogPostRecord } from "@/features/blog/blog-post.model";
import type {
  BlogCoverImageDTO,
  BlogPostAdminDTO,
  BlogPostAdminListItemDTO,
  BlogPostCardDTO,
  BlogPostDTO,
} from "@/features/blog/blog-post.types";

type CoverRecord = NonNullable<BlogPostRecord["coverImage"]>;

function toCoverDTO(cover: CoverRecord | null | undefined): BlogCoverImageDTO | null {
  if (!cover) return null;
  return { url: publicImageUrl(cover.key), alt: cover.alt, width: cover.width, height: cover.height };
}

// Only used for published posts, which always have a publishedAt.
export function toBlogPostCardDTO(post: BlogPostRecord): BlogPostCardDTO {
  return {
    id: post._id.toString(),
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt ?? post.createdAt,
    coverImage: toCoverDTO(post.coverImage),
  };
}

export function toBlogPostDTO(post: BlogPostRecord): BlogPostDTO {
  return { ...toBlogPostCardDTO(post), body: post.body };
}

export function toBlogPostAdminDTO(post: BlogPostRecord): BlogPostAdminDTO {
  return {
    id: post._id.toString(),
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    body: post.body,
    status: post.status,
    publishedAt: post.publishedAt ?? null,
    coverImage: toCoverDTO(post.coverImage),
  };
}

export function toBlogPostAdminListItemDTO(post: BlogPostRecord): BlogPostAdminListItemDTO {
  return {
    id: post._id.toString(),
    title: post.title,
    status: post.status,
    publishedAt: post.publishedAt ?? null,
    updatedAt: post.updatedAt,
  };
}
