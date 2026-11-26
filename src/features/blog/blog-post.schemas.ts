import { z } from "zod";
import {
  COVER_ALT_MAX,
  COVER_MAX_PX,
  COVER_MIN_PX,
  POST_BODY_MAX,
  POST_BODY_MIN,
  POST_EXCERPT_MAX,
  POST_EXCERPT_MIN,
  POST_SLUG_PATTERN,
  POST_TITLE_MAX,
  POST_TITLE_MIN,
} from "@/features/blog/blog-post.constants";

const TITLE_MESSAGE = "Use 3 to 120 characters.";
const SLUG_MESSAGE = "Use lowercase letters, numbers and dashes.";
const EXCERPT_MESSAGE = "Use 10 to 300 characters.";
const BODY_MESSAGE = "Use 1 to 50000 characters.";
const PIXELS_MESSAGE = "Images must be 400 to 6000 pixels wide and high.";
const ALT_MESSAGE = "Use up to 150 characters.";

function isImagePixels(value: number): boolean {
  return Number.isInteger(value) && value >= COVER_MIN_PX && value <= COVER_MAX_PX;
}

const altField = z.string().max(COVER_ALT_MAX, ALT_MESSAGE);
const pixelsField = z.number({ error: PIXELS_MESSAGE }).refine(isImagePixels, PIXELS_MESSAGE);

export const postInputSchema = z.object({
  title: z.string().trim().min(POST_TITLE_MIN, TITLE_MESSAGE).max(POST_TITLE_MAX, TITLE_MESSAGE),
  slug: z.string().trim().regex(POST_SLUG_PATTERN, SLUG_MESSAGE),
  excerpt: z.string().trim().min(POST_EXCERPT_MIN, EXCERPT_MESSAGE).max(POST_EXCERPT_MAX, EXCERPT_MESSAGE),
  body: z.string().min(POST_BODY_MIN, BODY_MESSAGE).max(POST_BODY_MAX, BODY_MESSAGE),
});

export const createCoverUploadUrlSchema = z.object({
  postId: z.string(),
  contentType: z.string(),
  sizeBytes: z.number(),
});

export const setCoverImageSchema = z.object({
  postId: z.string(),
  key: z.string(),
  alt: altField,
  width: pixelsField,
  height: pixelsField,
});

export const removeCoverImageSchema = z.object({
  postId: z.string(),
});

export const updateCoverAltSchema = z.object({
  postId: z.string(),
  alt: altField,
});

export type PostInput = z.output<typeof postInputSchema>;
export type CreateCoverUploadUrlInput = z.output<typeof createCoverUploadUrlSchema>;
export type SetCoverImageInput = z.output<typeof setCoverImageSchema>;
export type RemoveCoverImageInput = z.output<typeof removeCoverImageSchema>;
export type UpdateCoverAltInput = z.output<typeof updateCoverAltSchema>;
