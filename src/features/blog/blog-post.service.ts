import { isDuplicateKeyError } from "@/shared/db/duplicate-key";
import { AppError } from "@/shared/errors";
import { now } from "@/shared/lib/clock";
import { deleteObject } from "@/shared/storage/s3";
import { POSTS_PER_PAGE } from "@/features/blog/blog-post.constants";
import {
  toBlogPostAdminDTO,
  toBlogPostAdminListItemDTO,
  toBlogPostCardDTO,
  toBlogPostDTO,
} from "@/features/blog/blog-post.mapper";
import type { BlogPostRecord } from "@/features/blog/blog-post.model";
import * as blogPostRepository from "@/features/blog/blog-post.repository";
import type { PostInput } from "@/features/blog/blog-post.schemas";
import type {
  BlogPageDTO,
  BlogPostAdminDTO,
  BlogPostAdminListItemDTO,
  BlogPostCardDTO,
  BlogPostDTO,
} from "@/features/blog/blog-post.types";

const NOT_FOUND_MESSAGE = "Post not found.";

// Turns a unique-index error (the slug) into the message for the admin. Other errors pass through.
function throwSlugConflict(error: unknown): never {
  if (isDuplicateKeyError(error)) throw new AppError("CONFLICT", "This slug is already used by another post.");
  throw error;
}

async function findPostOrThrow(id: string): Promise<BlogPostRecord> {
  const post = await blogPostRepository.findPostById(id);
  if (!post) throw new AppError("NOT_FOUND", NOT_FOUND_MESSAGE);
  return post;
}

function toPageNumber(page: number | undefined): number {
  return Math.max(1, page ?? 1);
}

// Creates a draft post.
export async function createPost(input: PostInput): Promise<{ id: string }> {
  try {
    const created = await blogPostRepository.insertPost(input);
    return { id: created._id.toString() };
  } catch (error) {
    return throwSlugConflict(error);
  }
}

// Changes the text fields of a post.
export async function updatePost(id: string, input: PostInput): Promise<void> {
  let updated: BlogPostRecord | null;
  try {
    updated = await blogPostRepository.updatePostById(id, input);
  } catch (error) {
    throwSlugConflict(error);
  }
  if (!updated) throw new AppError("NOT_FOUND", NOT_FOUND_MESSAGE);
}

// Publishes a post. publishedAt is set the first time only (D-156). Publishing a published post changes nothing.
export async function publishPost(id: string): Promise<void> {
  const post = await findPostOrThrow(id);
  const firstPublishedAt = post.publishedAt ? null : now();
  await blogPostRepository.markPostPublished(id, firstPublishedAt);
}

// Turns a published post back into a draft. publishedAt is kept.
export async function unpublishPost(id: string): Promise<void> {
  await findPostOrThrow(id);
  await blogPostRepository.markPostDraft(id);
}

// Deletes a post for good, then its cover image (D-157).
export async function deletePost(id: string): Promise<void> {
  const post = await findPostOrThrow(id);
  await blogPostRepository.deletePostById(id);
  if (!post.coverImage) return;
  try {
    await deleteObject({ bucket: "public", key: post.coverImage.key });
  } catch {
    // The post is already gone for the admin. No key and no URL in the log.
    console.error("deletePost: could not delete the stored cover image");
  }
}

// All posts for the admin list, newest update first.
export async function listPostsForAdmin(): Promise<BlogPostAdminListItemDTO[]> {
  const posts = await blogPostRepository.listPosts();
  return posts.map(toBlogPostAdminListItemDTO);
}

// Finds a post by id for the admin edit page, or null.
export async function getPostById(id: string): Promise<BlogPostAdminDTO | null> {
  const post = await blogPostRepository.findPostById(id);
  return post ? toBlogPostAdminDTO(post) : null;
}

// One page of published posts, newest first.
export async function listPublishedPosts(input: { page?: number }): Promise<BlogPageDTO<BlogPostCardDTO>> {
  const page = toPageNumber(input.page);
  const [posts, total] = await Promise.all([
    blogPostRepository.findPublishedPosts(page, POSTS_PER_PAGE),
    blogPostRepository.countPublishedPosts(),
  ]);
  return { items: posts.map(toBlogPostCardDTO), page, totalPages: Math.ceil(total / POSTS_PER_PAGE), total };
}

// Finds a published post by slug. Drafts and unknown slugs give null.
export async function getPublishedPostBySlug(slug: string): Promise<BlogPostDTO | null> {
  const post = await blogPostRepository.findPublishedPostBySlug(slug);
  return post ? toBlogPostDTO(post) : null;
}

// The slugs of all published posts, for the sitemap.
export async function listPublishedPostSlugs(): Promise<string[]> {
  return blogPostRepository.findPublishedPostSlugs();
}
