import type { ClientSession, SortOrder } from "mongoose";
import { connectDB } from "@/shared/db/connect";
import { parseObjectId, toObjectId } from "@/shared/db/ids";
import { escapeRegex } from "@/shared/lib/regex";
import { MAX_THEME_IMAGES, type ThemeSort, type ThemeStatus } from "@/features/themes/theme.constants";
import { ThemeModel, type ThemeRecord } from "@/features/themes/theme.model";

// The fields an admin can write. Status, images, versions, stats and provider are never part of it.
export type ThemeFields = Pick<
  ThemeRecord,
  | "name"
  | "slug"
  | "tagline"
  | "description"
  | "features"
  | "priceCents"
  | "compareAtPriceCents"
  | "demoUrl"
  | "requirements"
  | "featured"
> & { categoryId: string };

// One picture of a theme as it is saved.
export type ThemeImageFields = { key: string; alt: string; width: number; height: number };

// What to look for. Every field is optional; the ones given are combined with AND.
export type ThemeQuery = {
  status?: ThemeStatus;
  categoryId?: string;
  isFeatured?: boolean;
  nameContains?: string;
  nameOrTaglineContains?: string;
};

// How to order a list. "recently-created" is for the admin list.
export type ThemeListSort = ThemeSort | "recently-created";

type MongoFilter = Record<string, unknown>;

const SORTS: Record<ThemeListSort, Record<string, SortOrder>> = {
  newest: { publishedAt: -1, _id: -1 },
  best: { "stats.salesCount": -1, publishedAt: -1, _id: -1 },
  "price-asc": { priceCents: 1, publishedAt: -1, _id: -1 },
  "price-desc": { priceCents: -1, publishedAt: -1, _id: -1 },
  "recently-created": { createdAt: -1, _id: -1 },
};

// Case-insensitive "contains" match. The text is escaped so it is searched as plain text.
function containsText(text: string): RegExp {
  return new RegExp(escapeRegex(text), "i");
}

function buildFilter(query: ThemeQuery): MongoFilter {
  const filter: MongoFilter = {};
  if (query.status) filter.status = query.status;
  if (query.categoryId) filter.categoryId = toObjectId(query.categoryId);
  if (query.isFeatured !== undefined) filter.featured = query.isFeatured;
  if (query.nameContains) filter.name = containsText(query.nameContains);
  if (query.nameOrTaglineContains) {
    const pattern = containsText(query.nameOrTaglineContains);
    filter.$or = [{ name: pattern }, { tagline: pattern }];
  }
  return filter;
}

// Finds a theme by id, any status, or null (also when the id is not a valid id).
export async function findThemeById(id: string): Promise<ThemeRecord | null> {
  const objectId = parseObjectId(id);
  if (!objectId) return null;
  await connectDB();
  return ThemeModel.findById(objectId).lean<ThemeRecord>();
}

// Finds the themes with these ids, any status. Invalid and unknown ids are ignored.
export async function findThemesByIds(ids: string[]): Promise<ThemeRecord[]> {
  const objectIds = ids.flatMap((id) => parseObjectId(id) ?? []);
  if (objectIds.length === 0) return [];
  await connectDB();
  return ThemeModel.find({ _id: { $in: objectIds } }).lean<ThemeRecord[]>();
}

// Finds the published themes among these ids. Invalid and unknown ids are ignored; the order is not defined.
export async function findPublishedThemesByIds(ids: string[]): Promise<ThemeRecord[]> {
  const objectIds = ids.flatMap((id) => parseObjectId(id) ?? []);
  if (objectIds.length === 0) return [];
  await connectDB();
  return ThemeModel.find({ _id: { $in: objectIds }, status: "published" }).lean<ThemeRecord[]>();
}

// Finds the themes that have a payment provider product id, any status, sorted by name.
export async function findThemesWithProduct(): Promise<ThemeRecord[]> {
  await connectDB();
  return ThemeModel.find({ "provider.productId": { $ne: null } })
    .sort({ name: 1, _id: 1 })
    .collation({ locale: "en" })
    .lean<ThemeRecord[]>();
}

// Finds a theme by slug, any status, or null.
export async function findThemeBySlug(slug: string): Promise<ThemeRecord | null> {
  await connectDB();
  return ThemeModel.findOne({ slug }).lean<ThemeRecord>();
}

// The slugs of all published themes, newest published first.
export async function findPublishedThemeSlugs(): Promise<string[]> {
  await connectDB();
  const themes = await ThemeModel.find({ status: "published" })
    .sort(SORTS.newest)
    .select({ slug: 1 })
    .lean<Pick<ThemeRecord, "slug">[]>();
  return themes.map((theme) => theme.slug);
}

// Finds one page of themes. Pages are numbered from 1.
export async function findThemes(
  query: ThemeQuery,
  sort: ThemeListSort,
  page: number,
  pageSize: number,
): Promise<ThemeRecord[]> {
  await connectDB();
  return ThemeModel.find(buildFilter(query))
    .sort(SORTS[sort])
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .lean<ThemeRecord[]>();
}

// Counts the themes that match.
export async function countThemes(query: ThemeQuery): Promise<number> {
  await connectDB();
  return ThemeModel.countDocuments(buildFilter(query));
}

// Inserts a new draft theme.
export async function insertTheme(fields: ThemeFields): Promise<ThemeRecord> {
  await connectDB();
  const created = await ThemeModel.create({ ...fields, categoryId: toObjectId(fields.categoryId), status: "draft" });
  return created.toObject();
}

// Replaces the editable fields of a theme. Returns null when it does not exist.
export async function updateThemeById(id: string, fields: ThemeFields): Promise<ThemeRecord | null> {
  await connectDB();
  return ThemeModel.findByIdAndUpdate(
    toObjectId(id),
    { $set: { ...fields, categoryId: toObjectId(fields.categoryId) } },
    { returnDocument: "after", runValidators: true },
  ).lean<ThemeRecord>();
}

// Adds an image at the end of the list, only when there is room left. Returns false when the list is full.
// One update, so two uploads at the same time cannot go over the limit (docs/07-delivery-updates.md 3.3).
export async function pushThemeImage(themeId: string, image: ThemeImageFields): Promise<boolean> {
  await connectDB();
  const result = await ThemeModel.updateOne(
    { _id: toObjectId(themeId), [`images.${MAX_THEME_IMAGES - 1}`]: { $exists: false } },
    { $push: { images: image } },
  );
  return result.modifiedCount === 1;
}

// Removes the image with this key from the list.
export async function pullThemeImage(themeId: string, key: string): Promise<void> {
  await connectDB();
  await ThemeModel.updateOne({ _id: toObjectId(themeId) }, { $pull: { images: { key } } });
}

// Replaces the whole image list (used to change the order).
export async function replaceThemeImages(themeId: string, images: ThemeImageFields[]): Promise<void> {
  await connectDB();
  await ThemeModel.updateOne({ _id: toObjectId(themeId) }, { $set: { images } });
}

// Changes the alt text of one image.
export async function setThemeImageAlt(themeId: string, key: string, alt: string): Promise<void> {
  await connectDB();
  await ThemeModel.updateOne({ _id: toObjectId(themeId), "images.key": key }, { $set: { "images.$.alt": alt } });
}

// The newest version's key data. Only the versions feature writes it, through `setLatestVersion` of the themes service.
export type LatestVersionFields = { versionId: string; version: string; releasedAt: Date };

// Writes the copy of the newest version on the theme. Returns false when the theme does not exist.
export async function updateLatestVersion(
  themeId: string,
  latestVersion: LatestVersionFields,
  session?: ClientSession,
): Promise<boolean> {
  await connectDB();
  const result = await ThemeModel.updateOne(
    { _id: toObjectId(themeId) },
    {
      $set: {
        latestVersion: {
          versionId: toObjectId(latestVersion.versionId),
          version: latestVersion.version,
          releasedAt: latestVersion.releasedAt,
        },
      },
    },
    { session },
  );
  return result.matchedCount === 1;
}

// Adds 1 to the download counter of a theme. Returns false when the theme does not exist (or the id is invalid).
export async function incrementThemeDownloadCount(themeId: string): Promise<boolean> {
  const objectId = parseObjectId(themeId);
  if (!objectId) return false;
  await connectDB();
  const result = await ThemeModel.updateOne({ _id: objectId }, { $inc: { "stats.downloadCount": 1 } });
  return result.matchedCount === 1;
}

// Saves the link to the payment provider's product. Only `provider.productId` and `provider.syncedAt` change.
export async function setThemeProvider(id: string, provider: { productId: string; syncedAt: Date }): Promise<void> {
  await connectDB();
  await ThemeModel.updateOne(
    { _id: toObjectId(id) },
    { $set: { "provider.productId": provider.productId, "provider.syncedAt": provider.syncedAt } },
  );
}

// Sets the status to "published" (only from draft or unpublished). `firstPublishedAt` is saved as `publishedAt`
// when it is not null. Returns false when the theme was not in a status that can be published.
export async function markThemePublished(
  id: string,
  firstPublishedAt: Date | null,
  session?: ClientSession,
): Promise<boolean> {
  await connectDB();
  const result = await ThemeModel.updateOne(
    { _id: toObjectId(id), status: { $in: ["draft", "unpublished"] } },
    { $set: firstPublishedAt ? { status: "published", publishedAt: firstPublishedAt } : { status: "published" } },
    { session },
  );
  return result.modifiedCount === 1;
}

// Sets the status to "unpublished" (only from published). Returns false when the theme was not published.
export async function markThemeUnpublished(id: string, session?: ClientSession): Promise<boolean> {
  await connectDB();
  const result = await ThemeModel.updateOne(
    { _id: toObjectId(id), status: "published" },
    { $set: { status: "unpublished" } },
    { session },
  );
  return result.modifiedCount === 1;
}

// Adds `delta` to the sales counter of a theme. Part of the transaction of the session.
export async function adjustSalesCount(themeId: string, delta: 1 | -1, session: ClientSession): Promise<void> {
  await connectDB();
  await ThemeModel.updateOne({ _id: toObjectId(themeId) }, { $inc: { "stats.salesCount": delta } }, { session });
}

// Every theme, any status, sorted by name. Only `_id`, `name` and `status`.
export async function findAllThemeOptions(): Promise<Pick<ThemeRecord, "_id" | "name" | "status">[]> {
  await connectDB();
  return ThemeModel.find()
    .select({ name: 1, status: 1 })
    .collation({ locale: "en" })
    .sort({ name: 1, _id: 1 })
    .lean<Pick<ThemeRecord, "_id" | "name" | "status">[]>();
}
