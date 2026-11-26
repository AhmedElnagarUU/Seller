import { Schema, model, models, type InferSchemaType, type Model, type Types } from "mongoose";
import {
  BLOG_STATUSES,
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

const coverImageSchema = new Schema(
  {
    key: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true, maxlength: COVER_ALT_MAX },
    width: { type: Number, required: true, min: COVER_MIN_PX, max: COVER_MAX_PX, validate: Number.isInteger },
    height: { type: Number, required: true, min: COVER_MIN_PX, max: COVER_MAX_PX, validate: Number.isInteger },
  },
  { _id: false },
);

const blogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, minlength: POST_TITLE_MIN, maxlength: POST_TITLE_MAX },
    // URL part. Unique.
    slug: { type: String, required: true, trim: true, match: POST_SLUG_PATTERN },
    // Shown on the list page and as the meta description.
    excerpt: { type: String, required: true, trim: true, minlength: POST_EXCERPT_MIN, maxlength: POST_EXCERPT_MAX },
    // Markdown.
    body: { type: String, required: true, minlength: POST_BODY_MIN, maxlength: POST_BODY_MAX },
    status: { type: String, enum: BLOG_STATUSES, required: true, default: "draft" },
    // Set on the first publish only (D-156).
    publishedAt: { type: Date, default: null },
    coverImage: { type: coverImageSchema, default: null },
  },
  { collection: "blogPosts", timestamps: true },
);

blogPostSchema.index({ slug: 1 }, { unique: true });
blogPostSchema.index({ status: 1, publishedAt: -1 });

export type BlogPostRecord = InferSchemaType<typeof blogPostSchema> & { _id: Types.ObjectId };

// `models.BlogPost ||` stops hot reload from defining the model twice.
export const BlogPostModel =
  (models.BlogPost as Model<BlogPostRecord>) || model<BlogPostRecord>("BlogPost", blogPostSchema);
