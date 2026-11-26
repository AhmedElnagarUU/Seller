import { connectDB } from "@/shared/db/connect";
import { parseObjectId, toObjectId } from "@/shared/db/ids";
import { BlogPostModel, type BlogPostRecord } from "@/features/blog/blog-post.model";

// The fields an admin can write.
export type BlogPostFields = Pick<BlogPostRecord, "title" | "slug" | "excerpt" | "body">;

export type BlogCoverFields = { key: string; alt: string; width: number; height: number };

const PUBLISHED = { status: "published" } as const;

// Finds a post by id, or null (also when the id is not a valid id).
export async function findPostById(id: string): Promise<BlogPostRecord | null> {
  const objectId = parseObjectId(id);
  if (!objectId) return null;
  await connectDB();
  return BlogPostModel.findById(objectId).lean<BlogPostRecord>();
}

// Finds a post by slug in any status, or null.
export async function findPostBySlug(slug: string): Promise<BlogPostRecord | null> {
  await connectDB();
  return BlogPostModel.findOne({ slug }).lean<BlogPostRecord>();
}

// Finds a published post by slug, or null.
export async function findPublishedPostBySlug(slug: string): Promise<BlogPostRecord | null> {
  await connectDB();
  return BlogPostModel.findOne({ slug, ...PUBLISHED }).lean<BlogPostRecord>();
}

// All posts for the admin list, newest update first.
export async function listPosts(): Promise<BlogPostRecord[]> {
  await connectDB();
  return BlogPostModel.find().sort({ updatedAt: -1 }).lean<BlogPostRecord[]>();
}

// One page of published posts, newest publishedAt first. Pages are numbered from 1.
export async function findPublishedPosts(page: number, perPage: number): Promise<BlogPostRecord[]> {
  await connectDB();
  return BlogPostModel.find(PUBLISHED)
    .sort({ publishedAt: -1, _id: -1 })
    .skip((page - 1) * perPage)
    .limit(perPage)
    .lean<BlogPostRecord[]>();
}

export async function countPublishedPosts(): Promise<number> {
  await connectDB();
  return BlogPostModel.countDocuments(PUBLISHED);
}

// The slugs of all published posts, newest first.
export async function findPublishedPostSlugs(): Promise<string[]> {
  await connectDB();
  const posts = await BlogPostModel.find(PUBLISHED)
    .sort({ publishedAt: -1, _id: -1 })
    .select({ slug: 1 })
    .lean<Pick<BlogPostRecord, "slug">[]>();
  return posts.map((post) => post.slug);
}

// Inserts a draft post.
export async function insertPost(fields: BlogPostFields): Promise<BlogPostRecord> {
  await connectDB();
  const created = await BlogPostModel.create(fields);
  return created.toObject();
}

// Replaces the editable fields of a post. Returns null when it does not exist.
export async function updatePostById(id: string, fields: BlogPostFields): Promise<BlogPostRecord | null> {
  await connectDB();
  return BlogPostModel.findByIdAndUpdate(
    toObjectId(id),
    { $set: fields },
    { returnDocument: "after", runValidators: true },
  ).lean<BlogPostRecord>();
}

// Publishes a post. `firstPublishedAt` is saved only when the post was never published (D-156); otherwise null.
export async function markPostPublished(id: string, firstPublishedAt: Date | null): Promise<boolean> {
  await connectDB();
  const changes = firstPublishedAt ? { status: "published", publishedAt: firstPublishedAt } : { status: "published" };
  const result = await BlogPostModel.updateOne({ _id: toObjectId(id), status: "draft" }, { $set: changes });
  return result.modifiedCount === 1;
}

export async function markPostDraft(id: string): Promise<boolean> {
  await connectDB();
  const result = await BlogPostModel.updateOne({ _id: toObjectId(id), ...PUBLISHED }, { $set: { status: "draft" } });
  return result.modifiedCount === 1;
}

export async function setPostCover(id: string, cover: BlogCoverFields | null): Promise<void> {
  await connectDB();
  await BlogPostModel.updateOne({ _id: toObjectId(id) }, { $set: { coverImage: cover } }, { runValidators: true });
}

export async function setPostCoverAlt(id: string, alt: string): Promise<void> {
  await connectDB();
  await BlogPostModel.updateOne({ _id: toObjectId(id) }, { $set: { "coverImage.alt": alt } }, { runValidators: true });
}

export async function deletePostById(id: string): Promise<void> {
  await connectDB();
  await BlogPostModel.deleteOne({ _id: toObjectId(id) });
}
