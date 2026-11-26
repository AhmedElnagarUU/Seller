import type { BlogPostStatus } from "@/features/blog/blog-post.constants";

export type BlogCoverImageDTO = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

// A card on the public list page.
export type BlogPostCardDTO = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: Date;
  coverImage: BlogCoverImageDTO | null;
};

// The public post page.
export type BlogPostDTO = BlogPostCardDTO & {
  body: string;
};

export type BlogPostAdminDTO = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  status: BlogPostStatus;
  publishedAt: Date | null;
  coverImage: BlogCoverImageDTO | null;
};

export type BlogPostAdminListItemDTO = {
  id: string;
  title: string;
  status: BlogPostStatus;
  publishedAt: Date | null;
  updatedAt: Date;
};

export type BlogPageDTO<Item> = {
  items: Item[];
  page: number;
  totalPages: number;
  total: number;
};
