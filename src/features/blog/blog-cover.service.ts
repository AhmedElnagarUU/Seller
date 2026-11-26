import { AppError } from "@/shared/errors";
import { IMAGE_CONTENT_TYPES, blogCoverPrefix, newBlogCoverKey, type ImageContentType } from "@/shared/storage/keys";
import { createUploadUrl, deleteObject, headObject, type PresignedUpload } from "@/shared/storage/s3";
import { COVER_CACHE_CONTROL, COVER_MAX_BYTES, COVER_UPLOAD_SECONDS } from "@/features/blog/blog-post.constants";
import type { BlogPostRecord } from "@/features/blog/blog-post.model";
import * as blogPostRepository from "@/features/blog/blog-post.repository";
import type {
  CreateCoverUploadUrlInput,
  RemoveCoverImageInput,
  SetCoverImageInput,
  UpdateCoverAltInput,
} from "@/features/blog/blog-post.schemas";

const BAD_IMAGE_MESSAGE = "Please upload a JPG, PNG or WebP image up to 3 MB.";
const UPLOAD_NOT_FOUND_MESSAGE = "We could not find the uploaded image. Please upload it again.";

async function getPost(postId: string): Promise<BlogPostRecord> {
  const post = await blogPostRepository.findPostById(postId);
  if (!post) throw new AppError("NOT_FOUND", "Post not found.");
  return post;
}

function isImageContentType(contentType: string): contentType is ImageContentType {
  return IMAGE_CONTENT_TYPES.some((allowed) => allowed === contentType);
}

// Deletes a stored file. A failure is logged without the key and does not stop the admin.
async function deleteStoredCover(key: string): Promise<void> {
  try {
    await deleteObject({ bucket: "public", key });
  } catch {
    console.error("blog cover: could not delete the stored image");
  }
}

// Step 1 of an upload: checks the rules and returns a presigned PUT for the public bucket.
export async function createCoverUploadUrl(input: CreateCoverUploadUrlInput): Promise<PresignedUpload> {
  await getPost(input.postId);
  const { contentType, sizeBytes } = input;
  const isSizeAllowed = sizeBytes >= 1 && sizeBytes <= COVER_MAX_BYTES;
  if (!isImageContentType(contentType) || !isSizeAllowed) throw new AppError("INVALID", BAD_IMAGE_MESSAGE);
  return createUploadUrl({
    bucket: "public",
    key: newBlogCoverKey(input.postId, contentType),
    contentType,
    sizeBytes,
    cacheControl: COVER_CACHE_CONTROL,
    expiresInSeconds: COVER_UPLOAD_SECONDS,
  });
}

// Last step of an upload: checks the stored file and saves it as the cover. An old cover is deleted.
export async function setCoverImage(input: SetCoverImageInput): Promise<void> {
  const { postId, key } = input;
  const post = await getPost(postId);
  if (!key.startsWith(blogCoverPrefix(postId)) || post.coverImage?.key === key) {
    throw new AppError("INVALID", UPLOAD_NOT_FOUND_MESSAGE);
  }
  const stored = await headObject({ bucket: "public", key });
  if (!stored) throw new AppError("INVALID", UPLOAD_NOT_FOUND_MESSAGE);
  if (!isImageContentType(stored.contentType) || stored.sizeBytes > COVER_MAX_BYTES) {
    await deleteObject({ bucket: "public", key });
    throw new AppError("INVALID", BAD_IMAGE_MESSAGE);
  }
  await blogPostRepository.setPostCover(postId, { key, alt: input.alt, width: input.width, height: input.height });
  if (post.coverImage) await deleteStoredCover(post.coverImage.key);
}

// Clears the cover of a post, then deletes the stored file.
export async function removeCoverImage(input: RemoveCoverImageInput): Promise<void> {
  const post = await getPost(input.postId);
  if (!post.coverImage) return;
  await blogPostRepository.setPostCover(input.postId, null);
  await deleteStoredCover(post.coverImage.key);
}

// Changes the alt text of the cover.
export async function updateCoverAlt(input: UpdateCoverAltInput): Promise<void> {
  const post = await getPost(input.postId);
  if (!post.coverImage) throw new AppError("NOT_FOUND", "Image not found.");
  await blogPostRepository.setPostCoverAlt(input.postId, input.alt);
}
