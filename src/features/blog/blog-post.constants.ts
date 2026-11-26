import {
  IMAGE_ALT_MAX,
  IMAGE_CACHE_CONTROL,
  IMAGE_MAX_PX,
  IMAGE_MIN_PX,
  IMAGE_UPLOAD_SECONDS,
  MAX_IMAGE_BYTES,
  THEME_SLUG_PATTERN,
} from "@/features/themes/theme.constants";

export const BLOG_STATUSES = ["draft", "published"] as const;
export type BlogPostStatus = (typeof BLOG_STATUSES)[number];

export const BLOG_STATUS_LABELS: Record<BlogPostStatus, string> = {
  draft: "Draft",
  published: "Published",
};

export const POST_TITLE_MIN = 3;
export const POST_TITLE_MAX = 120;
export const POST_EXCERPT_MIN = 10;
export const POST_EXCERPT_MAX = 300;
export const POST_BODY_MIN = 1;
export const POST_BODY_MAX = 50_000;

export const POSTS_PER_PAGE = 10;

// Same "slug" format as categories and themes.
export const POST_SLUG_PATTERN = THEME_SLUG_PATTERN;

// The cover image follows the theme image rules (D-155).
export const COVER_ALT_MAX = IMAGE_ALT_MAX;
export const COVER_MAX_BYTES = MAX_IMAGE_BYTES;
export const COVER_MIN_PX = IMAGE_MIN_PX;
export const COVER_MAX_PX = IMAGE_MAX_PX;
export const COVER_CACHE_CONTROL = IMAGE_CACHE_CONTROL;
export const COVER_UPLOAD_SECONDS = IMAGE_UPLOAD_SECONDS;
