import { Types } from "mongoose";
import { describe, expect, it, vi } from "vitest";
import { ThemeModel, type ThemeRecord } from "@/features/themes/theme.model";
import {
  adjustSalesCount,
  createTheme,
  getHomePageData,
  getPublishedThemeCardById,
  getPublishedThemeBySlug,
  getThemeForAdmin,
  getThemeForNotification,
  getThemeForPurchase,
  getThemeForPurchaseById,
  incrementDownloadCount,
  listBestSellingThemes,
  listPublishedThemeCardsByIds,
  listPublishedThemeSlugs,
  listPublishedThemes,
  listThemeOptionsForAdmin,
  listThemeSummariesByIds,
  listThemesForAdmin,
  setLatestVersion,
  updateTheme,
} from "@/features/themes/theme.service";
import type { ThemeInput } from "@/features/themes/theme.schemas";
import { withTransaction } from "@/shared/db/transaction";
import { setTestNow } from "@/shared/lib/clock";
import { fakePaymentProvider } from "@/shared/test/fakes/fake-payment-provider";
import { createCategory, createTheme as createThemeRow } from "@/shared/test/factories";

async function buildInput(overrides: Partial<ThemeInput> = {}): Promise<ThemeInput> {
  const category = await createCategory();
  return {
    name: "Aurora Blog",
    slug: "aurora-blog",
    tagline: "A calm theme for writers",
    description: "A longer description of this theme. It has more than fifty characters in it.",
    features: ["Dark mode"],
    categoryId: category._id.toString(),
    priceCents: 2900,
    compareAtPriceCents: null,
    demoUrl: null,
    wordpressMin: "6.4",
    phpMin: "8.1",
    testedUpTo: "6.8",
    featured: false,
    ...overrides,
  };
}

function namesOf(items: { name: string }[]): string[] {
  return items.map((item) => item.name);
}

describe("createTheme", () => {
  it("saves a draft with price in cents", async () => {
    setTestNow(new Date("2026-11-01T10:00:00Z"));
    const input = await buildInput();

    const { id } = await createTheme(input);

    const saved = await ThemeModel.findById(id).lean();
    expect(saved?.name).toBe("Aurora Blog");
    expect(saved?.priceCents).toBe(2900);
    expect(saved?.status).toBe("draft");
    expect(saved?.images).toEqual([]);
    expect(saved?.latestVersion).toBeNull();
    expect(saved?.publishedAt).toBeNull();
    expect(saved?.stats).toEqual({ salesCount: 0, downloadCount: 0 });
    expect(saved?.provider.productId).toBe("fake_prod_" + id);
    expect(saved?.provider.syncedAt).toEqual(new Date("2026-11-01T10:00:00Z"));
    expect(saved?.requirements).toEqual({ wordpressMin: "6.4", phpMin: "8.1", testedUpTo: "6.8" });
  });

  it("refuses an unknown category", async () => {
    const input = await buildInput({ categoryId: "665f1c2e8f1b2c3d4e5f6a7b" });

    await expect(createTheme(input)).rejects.toMatchObject({
      code: "INVALID",
      message: "Choose a category.",
    });

    expect(await ThemeModel.countDocuments()).toBe(0);
  });

  it("refuses a used slug", async () => {
    await createThemeRow({ slug: "aurora-blog" });
    const input = await buildInput();

    await expect(createTheme(input)).rejects.toMatchObject({
      code: "CONFLICT",
      message: "This slug is already used.",
    });

    expect(await ThemeModel.countDocuments()).toBe(1);
  });
});

describe("updateTheme", () => {
  it("refuses a slug change after first publish", async () => {
    const theme = await createThemeRow({ slug: "aurora-blog", status: "published" });
    const input = await buildInput({ slug: "aurora-new", categoryId: theme.categoryId.toString() });

    await expect(updateTheme(theme._id.toString(), input)).rejects.toMatchObject({
      code: "CONFLICT",
      message: "The slug cannot change after the theme was published.",
    });

    const saved = await ThemeModel.findById(theme._id).lean();
    expect(saved?.slug).toBe("aurora-blog");
  });

  it("allows a slug change on a never-published draft", async () => {
    const theme = await createThemeRow({ slug: "aurora-blog" });
    const input = await buildInput({ slug: "aurora-new", categoryId: theme.categoryId.toString() });

    await updateTheme(theme._id.toString(), input);

    const saved = await ThemeModel.findById(theme._id).lean();
    expect(saved?.slug).toBe("aurora-new");
    expect(saved?.name).toBe("Aurora Blog");
  });

  it("does not change status, stats or images", async () => {
    const theme = await createThemeRow({
      status: "published",
      stats: { salesCount: 7, downloadCount: 9 },
      images: [{ key: "themes/a/cover.webp", alt: "", width: 800, height: 600 }],
    });
    const input = await buildInput({ slug: theme.slug, categoryId: theme.categoryId.toString(), priceCents: 4900 });

    await updateTheme(theme._id.toString(), input);

    const saved = await ThemeModel.findById(theme._id).lean();
    expect(saved?.priceCents).toBe(4900);
    expect(saved?.status).toBe("published");
    expect(saved?.stats).toEqual({ salesCount: 7, downloadCount: 9 });
    expect(saved?.images).toEqual([{ key: "themes/a/cover.webp", alt: "", width: 800, height: 600 }]);
  });

  it("refuses an unknown theme", async () => {
    const input = await buildInput();

    await expect(updateTheme("665f1c2e8f1b2c3d4e5f6a7b", input)).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: "Theme not found.",
    });
  });
});

describe("listPublishedThemes", () => {
  it("returns only published themes", async () => {
    await createThemeRow({ name: "Published One", status: "published" });
    await createThemeRow({ name: "Draft One", status: "draft" });
    await createThemeRow({ name: "Unpublished One", status: "unpublished" });

    const result = await listPublishedThemes({});

    expect(namesOf(result.items)).toEqual(["Published One"]);
    expect(result.total).toBe(1);
  });

  it("searches name and tagline case-insensitively and treats regex characters as text", async () => {
    await createThemeRow({ name: "C++ Docs", tagline: "Documentation made simple", status: "published" });
    await createThemeRow({ name: "Plain Blog", tagline: "Writes about Gardening daily", status: "published" });
    await createThemeRow({ name: "Shop Pro", tagline: "A store for everything", status: "published" });

    const byName = await listPublishedThemes({ q: "  c++ " });
    const byTagline = await listPublishedThemes({ q: "GARDENING" });
    const byRegex = await listPublishedThemes({ q: ".*" });

    expect(namesOf(byName.items)).toEqual(["C++ Docs"]);
    expect(namesOf(byTagline.items)).toEqual(["Plain Blog"]);
    expect(byRegex.items).toEqual([]);
  });

  it("filters by category slug and ignores an unknown slug", async () => {
    const blog = await createCategory({ name: "Blog", slug: "blog" });
    const shop = await createCategory({ name: "Shop", slug: "shop" });
    await createThemeRow({ name: "Blog Theme", categoryId: blog._id, status: "published" });
    await createThemeRow({ name: "Shop Theme", categoryId: shop._id, status: "published" });

    const inBlog = await listPublishedThemes({ categorySlug: "blog" });
    const unknown = await listPublishedThemes({ categorySlug: "does-not-exist" });

    expect(namesOf(inBlog.items)).toEqual(["Blog Theme"]);
    expect(inBlog.items[0]?.categoryName).toBe("Blog");
    expect(unknown.total).toBe(2);
  });

  it("sorts by price ascending and by best selling", async () => {
    await createThemeRow({
      name: "Middle",
      priceCents: 5000,
      stats: { salesCount: 1, downloadCount: 0 },
      status: "published",
    });
    await createThemeRow({
      name: "Cheap",
      priceCents: 1900,
      stats: { salesCount: 0, downloadCount: 0 },
      status: "published",
    });
    await createThemeRow({
      name: "Pricey",
      priceCents: 9900,
      stats: { salesCount: 8, downloadCount: 0 },
      status: "published",
    });

    const cheapestFirst = await listPublishedThemes({ sort: "price-asc" });
    const dearestFirst = await listPublishedThemes({ sort: "price-desc" });
    const bestFirst = await listPublishedThemes({ sort: "best" });

    expect(namesOf(cheapestFirst.items)).toEqual(["Cheap", "Middle", "Pricey"]);
    expect(namesOf(dearestFirst.items)).toEqual(["Pricey", "Middle", "Cheap"]);
    expect(namesOf(bestFirst.items)).toEqual(["Pricey", "Middle", "Cheap"]);
  });

  it("sorts the newest published theme first", async () => {
    setTestNow(new Date("2026-01-01T10:00:00Z"));
    await createThemeRow({ name: "Old", status: "published" });
    setTestNow(new Date("2026-02-01T10:00:00Z"));
    await createThemeRow({ name: "New", status: "published" });

    const result = await listPublishedThemes({ sort: "newest" });

    expect(namesOf(result.items)).toEqual(["New", "Old"]);
  });

  it("paginates 20 per page", async () => {
    const category = await createCategory();
    for (let index = 0; index < 25; index += 1) {
      await createThemeRow({ categoryId: category._id, status: "published" });
    }

    const first = await listPublishedThemes({ page: 1 });
    const second = await listPublishedThemes({ page: 2 });
    const beyond = await listPublishedThemes({ page: 3 });

    expect(first.items).toHaveLength(20);
    expect(second.items).toHaveLength(5);
    expect(first.totalPages).toBe(2);
    expect(first.total).toBe(25);
    expect(beyond.items).toEqual([]);
    expect(new Set([...first.items, ...second.items].map((item) => item.id)).size).toBe(25);
  });
});

describe("getPublishedThemeBySlug", () => {
  it("returns null for draft and unpublished themes", async () => {
    await createThemeRow({ slug: "draft-theme", status: "draft" });
    await createThemeRow({ slug: "old-theme", status: "unpublished" });

    expect(await getPublishedThemeBySlug("draft-theme")).toBeNull();
    expect(await getPublishedThemeBySlug("old-theme")).toBeNull();
    expect(await getPublishedThemeBySlug("missing")).toBeNull();
  });

  it("returns the details of a published theme", async () => {
    const category = await createCategory({ name: "Blog", slug: "blog" });
    await createThemeRow({
      slug: "aurora-blog",
      name: "Aurora Blog",
      categoryId: category._id,
      status: "published",
      features: ["Dark mode"],
    });

    const theme = await getPublishedThemeBySlug("aurora-blog");

    expect(theme?.name).toBe("Aurora Blog");
    expect(theme?.category).toEqual({ name: "Blog", slug: "blog" });
    expect(theme?.features).toEqual(["Dark mode"]);
    expect(theme?.requirements).toEqual({ wordpressMin: "6.4", phpMin: "8.1", testedUpTo: "6.8" });
  });

  it("returns compareAtPriceCents in the DTO", async () => {
    await createThemeRow({ slug: "sale-theme", status: "published", priceCents: 4900, compareAtPriceCents: 7900 });
    await createThemeRow({ slug: "plain-theme", status: "published" });

    const onSale = await getPublishedThemeBySlug("sale-theme");
    const plain = await getPublishedThemeBySlug("plain-theme");

    expect(onSale?.priceCents).toBe(4900);
    expect(onSale?.compareAtPriceCents).toBe(7900);
    expect(plain?.compareAtPriceCents).toBeNull();
  });
});

describe("createTheme/updateTheme", () => {
  it("saves and clears compareAtPriceCents", async () => {
    const input = await buildInput({ priceCents: 4900, compareAtPriceCents: 7900 });

    const { id } = await createTheme(input);

    const created = await ThemeModel.findById(id).lean();
    expect(created?.compareAtPriceCents).toBe(7900);
    expect(created?.priceCents).toBe(4900);

    await updateTheme(id, { ...input, compareAtPriceCents: null });

    const cleared = await ThemeModel.findById(id).lean();
    expect(cleared?.compareAtPriceCents).toBeNull();
    expect(cleared?.priceCents).toBe(4900);
  });
});

describe("getHomePageData", () => {
  it("returns at most 6 featured, best sellers and newest", async () => {
    const category = await createCategory({ name: "Blog", slug: "blog" });
    for (let index = 0; index < 8; index += 1) {
      await createThemeRow({ categoryId: category._id, status: "published", featured: true });
    }
    await createThemeRow({ categoryId: category._id, status: "draft", featured: true });

    const home = await getHomePageData();

    expect(home.featured).toHaveLength(6);
    expect(home.bestSellers).toHaveLength(6);
    expect(home.newest).toHaveLength(6);
    expect(home.categories).toEqual([{ name: "Blog", slug: "blog", themeCount: 8 }]);
  });

  it("puts only featured themes in the featured section", async () => {
    await createThemeRow({ name: "Plain", status: "published", featured: false });
    await createThemeRow({ name: "Star", status: "published", featured: true });

    const home = await getHomePageData();

    expect(namesOf(home.featured)).toEqual(["Star"]);
    expect(home.newest).toHaveLength(2);
  });
});

describe("listThemesForAdmin", () => {
  it("shows every status, newest created first, and filters by status and name", async () => {
    setTestNow(new Date("2026-01-01T10:00:00Z"));
    await createThemeRow({ name: "Alpha Draft", status: "draft" });
    await createThemeRow({ name: "Beta Live", status: "published" });
    await createThemeRow({ name: "Gamma Old", status: "unpublished" });

    const all = await listThemesForAdmin({});
    const drafts = await listThemesForAdmin({ status: "draft" });
    const byName = await listThemesForAdmin({ q: "beta" });

    expect(all.total).toBe(3);
    expect(namesOf(all.items).sort()).toEqual(["Alpha Draft", "Beta Live", "Gamma Old"]);
    expect(namesOf(drafts.items)).toEqual(["Alpha Draft"]);
    expect(namesOf(byName.items)).toEqual(["Beta Live"]);
  });

  it("paginates 20 per page", async () => {
    const category = await createCategory();
    for (let index = 0; index < 21; index += 1) {
      await createThemeRow({ categoryId: category._id });
    }

    const second = await listThemesForAdmin({ page: 2 });

    expect(second.items).toHaveLength(1);
    expect(second.totalPages).toBe(2);
  });
});

describe("getThemeForAdmin", () => {
  it("returns the editable fields of a draft, or null when missing", async () => {
    const category = await createCategory();
    const theme = await createThemeRow({
      categoryId: category._id,
      name: "Draft Theme",
      priceCents: 4900,
      featured: true,
    });

    const found = await getThemeForAdmin(theme._id.toString());

    expect(found?.name).toBe("Draft Theme");
    expect(found?.status).toBe("draft");
    expect(found?.priceCents).toBe(4900);
    expect(found?.categoryId).toBe(category._id.toString());
    expect(found?.featured).toBe(true);
    expect(found?.publishedAt).toBeNull();
    expect(await getThemeForAdmin("665f1c2e8f1b2c3d4e5f6a7b")).toBeNull();
    expect(await getThemeForAdmin("not-an-id")).toBeNull();
  });
});

describe("setLatestVersion", () => {
  it("writes only latestVersion", async () => {
    const theme = await createThemeRow({
      status: "published",
      images: [{ key: "theme-images/seeded/1.png", alt: "Alt", width: 800, height: 600 }],
      stats: { salesCount: 3, downloadCount: 7 },
    });
    const versionId = new Types.ObjectId();
    const releasedAt = new Date("2026-03-01T10:00:00Z");

    await setLatestVersion(theme._id.toString(), { versionId: versionId.toString(), version: "1.2.0", releasedAt });

    const saved = await ThemeModel.findById(theme._id).lean();
    expect(saved?.latestVersion?.versionId.toString()).toBe(versionId.toString());
    expect(saved?.latestVersion?.version).toBe("1.2.0");
    expect(saved?.latestVersion?.releasedAt).toEqual(releasedAt);
    expect(saved?.status).toBe("published");
    expect(saved?.stats).toEqual({ salesCount: 3, downloadCount: 7 });
    expect(saved?.images).toEqual(theme.images);

    await expect(
      setLatestVersion("665f1c2e8f1b2c3d4e5f6a7b", { versionId: versionId.toString(), version: "1.2.0", releasedAt }),
    ).rejects.toMatchObject({ code: "NOT_FOUND", message: "Theme not found." });
  });
});

describe("listThemeSummariesByIds", () => {
  it("returns name, slug, status and cover of the given themes and leaves out unknown and invalid ids", async () => {
    const withCover = await createThemeRow({
      name: "Covered",
      slug: "covered",
      status: "unpublished",
      images: [{ key: "theme-images/abc/1.png", alt: "Cover alt", width: 800, height: 600 }],
    });
    const withoutCover = await createThemeRow({ name: "Plain", slug: "plain", status: "published" });
    await createThemeRow({ name: "Not asked" });

    const summaries = await listThemeSummariesByIds([
      withCover._id.toString(),
      withoutCover._id.toString(),
      "665f1c2e8f1b2c3d4e5f6a7b",
      "nope",
    ]);

    const byName = new Map(summaries.map((summary) => [summary.name, summary]));
    expect(summaries).toHaveLength(2);
    expect(byName.get("Covered")).toEqual({
      id: withCover._id.toString(),
      name: "Covered",
      slug: "covered",
      status: "unpublished",
      coverImage: {
        url: "http://localhost:9000/store-images/theme-images/abc/1.png",
        alt: "Cover alt",
        width: 800,
        height: 600,
      },
    });
    expect(byName.get("Plain")).toEqual({
      id: withoutCover._id.toString(),
      name: "Plain",
      slug: "plain",
      status: "published",
      coverImage: null,
    });
    expect(await listThemeSummariesByIds([])).toEqual([]);
  });
});

describe("incrementDownloadCount", () => {
  it("adds 1 to stats.downloadCount and changes nothing else; an unknown theme is NOT_FOUND", async () => {
    const theme = await createThemeRow({ status: "published", stats: { salesCount: 3, downloadCount: 7 } });
    const before = await ThemeModel.findById(theme._id).lean();

    await incrementDownloadCount(theme._id.toString());

    const after = await ThemeModel.findById(theme._id).lean();
    expect(after?.stats).toEqual({ salesCount: 3, downloadCount: 8 });
    expect({ ...after, stats: null, updatedAt: null }).toEqual({ ...before, stats: null, updatedAt: null });
    await expect(incrementDownloadCount("665f1c2e8f1b2c3d4e5f6a7b")).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: "Theme not found.",
    });
    await expect(incrementDownloadCount("nope")).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: "Theme not found.",
    });
  });
});

describe("createTheme provider sync", () => {
  it("syncs the new theme: the provider call has existingProductId null and the database has the product id", async () => {
    const input = await buildInput();

    const { id } = await createTheme(input);

    expect(fakePaymentProvider.calls).toEqual([
      {
        method: "upsertProduct",
        input: {
          themeId: id,
          name: "Aurora Blog",
          tagline: "A calm theme for writers",
          priceCents: 2900,
          existingProductId: null,
        },
      },
    ]);
    const saved = await ThemeModel.findById(id).lean();
    expect(saved?.provider.productId).toBe("fake_prod_" + id);
  });

  it("keeps the theme when the sync fails", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    fakePaymentProvider.failNext(new Error("Polar is down"));
    const input = await buildInput();

    try {
      const { id } = await createTheme(input);

      expect(await ThemeModel.countDocuments()).toBe(1);
      const saved = await ThemeModel.findById(id).lean();
      expect(saved?.name).toBe("Aurora Blog");
      expect(saved?.provider.productId).toBeNull();
    } finally {
      consoleError.mockRestore();
    }
  });
});

describe("updateTheme provider sync", () => {
  async function createSyncedTheme() {
    const input = await buildInput();
    const { id } = await createTheme(input);
    fakePaymentProvider.reset();
    return { id, input };
  }

  it("syncs with the existing product id when the price changed", async () => {
    const { id, input } = await createSyncedTheme();

    await updateTheme(id, { ...input, priceCents: 4900 });

    expect(fakePaymentProvider.calls).toEqual([
      {
        method: "upsertProduct",
        input: {
          themeId: id,
          name: "Aurora Blog",
          tagline: "A calm theme for writers",
          priceCents: 4900,
          existingProductId: "fake_prod_" + id,
        },
      },
    ]);
  });

  it("does not call the provider when only the description or featured changed", async () => {
    const { id, input } = await createSyncedTheme();

    await updateTheme(id, {
      ...input,
      description: "Another long description of this theme. It also has more than fifty characters.",
      featured: true,
    });

    expect(fakePaymentProvider.calls).toEqual([]);
    const saved = await ThemeModel.findById(id).lean();
    expect(saved?.featured).toBe(true);
  });
});

describe("getThemeForPurchase", () => {
  it("returns a draft theme with its provider product id", async () => {
    const theme = await createThemeRow({
      name: "Aurora Blog",
      slug: "aurora-blog",
      priceCents: 3900,
      provider: { productId: "prod_1", syncedAt: null },
    });

    expect(await getThemeForPurchase("aurora-blog")).toEqual({
      id: theme._id.toString(),
      slug: "aurora-blog",
      name: "Aurora Blog",
      tagline: theme.tagline,
      status: "draft",
      priceCents: 3900,
      providerProductId: "prod_1",
    });
  });

  it("returns a null product id for a theme that is not synced, and null for an unknown slug", async () => {
    await createThemeRow({ slug: "no-product" });

    expect((await getThemeForPurchase("no-product"))?.providerProductId).toBeNull();
    expect(await getThemeForPurchase("unknown-slug")).toBeNull();
  });
});

describe("getThemeForPurchaseById", () => {
  it("returns the theme by id and null for an invalid or unknown id", async () => {
    const theme = await createThemeRow({ status: "unpublished", name: "Old Theme" });

    const found = await getThemeForPurchaseById(theme._id.toString());

    expect(found?.name).toBe("Old Theme");
    expect(found?.status).toBe("unpublished");
    expect(await getThemeForPurchaseById("not-an-id")).toBeNull();
    expect(await getThemeForPurchaseById(new Types.ObjectId().toString())).toBeNull();
  });
});

describe("adjustSalesCount", () => {
  it("adds and subtracts 1 inside a transaction", async () => {
    const theme = await createThemeRow();
    const themeId = theme._id.toString();

    await withTransaction((session) => adjustSalesCount(themeId, 1, session));
    await withTransaction((session) => adjustSalesCount(themeId, 1, session));
    expect((await ThemeModel.findById(themeId).lean())?.stats.salesCount).toBe(2);

    await withTransaction((session) => adjustSalesCount(themeId, -1, session));
    expect((await ThemeModel.findById(themeId).lean())?.stats.salesCount).toBe(1);
  });
});

describe("getThemeForNotification", () => {
  it("returns the name, slug, tagline and category of a theme in any status; null for unknown and invalid ids", async () => {
    const theme = await createThemeRow({
      name: "Aurora Blog",
      slug: "aurora-blog",
      tagline: "A calm theme for writers",
    });

    expect(await getThemeForNotification(theme._id.toString())).toEqual({
      id: theme._id.toString(),
      name: "Aurora Blog",
      slug: "aurora-blog",
      tagline: "A calm theme for writers",
      categoryId: theme.categoryId.toString(),
    });
    expect(await getThemeForNotification(new Types.ObjectId().toString())).toBeNull();
    expect(await getThemeForNotification("x")).toBeNull();
  });
});

describe("getPublishedThemeCardById", () => {
  it("returns the card for a published theme and null for draft, unpublished, unknown and invalid ids", async () => {
    const category = await createCategory({ name: "Blog", slug: "blog" });
    const published = await createThemeRow({ name: "Aurora Blog", categoryId: category._id, status: "published" });
    const draft = await createThemeRow({ status: "draft" });
    const unpublished = await createThemeRow({ status: "unpublished" });

    const card = await getPublishedThemeCardById(published._id.toString());

    expect(card?.id).toBe(published._id.toString());
    expect(card?.name).toBe("Aurora Blog");
    expect(card?.categoryName).toBe("Blog");
    expect(await getPublishedThemeCardById(draft._id.toString())).toBeNull();
    expect(await getPublishedThemeCardById(unpublished._id.toString())).toBeNull();
    expect(await getPublishedThemeCardById(new Types.ObjectId().toString())).toBeNull();
    expect(await getPublishedThemeCardById("not-an-id")).toBeNull();
  });
});

describe("listPublishedThemeCardsByIds", () => {
  it("keeps the order of the ids given and skips non-published and invalid ids", async () => {
    const a = await createThemeRow({ status: "published" });
    await createThemeRow({ status: "published" });
    const c = await createThemeRow({ status: "published" });
    const draft = await createThemeRow({ status: "draft" });

    const cards = await listPublishedThemeCardsByIds([c._id.toString(), a._id.toString(), draft._id.toString(), "x"]);

    expect(cards.map((card) => card.id)).toEqual([c._id.toString(), a._id.toString()]);
    expect(await listPublishedThemeCardsByIds([])).toEqual([]);
  });
});

describe("listThemeOptionsForAdmin", () => {
  it("returns every theme of any status sorted by name", async () => {
    const draft = await createThemeRow({ name: "Charlie", status: "draft" });
    const published = await createThemeRow({ name: "alpha", status: "published" });
    const unpublished = await createThemeRow({ name: "Bravo", status: "unpublished" });

    const options = await listThemeOptionsForAdmin();

    expect(options).toEqual([
      { id: published._id.toString(), name: "alpha", status: "published" },
      { id: unpublished._id.toString(), name: "Bravo", status: "unpublished" },
      { id: draft._id.toString(), name: "Charlie", status: "draft" },
    ]);
  });
});

describe("listBestSellingThemes", () => {
  it("returns published themes by sales and respects the limit", async () => {
    const themes: ThemeRecord[] = [];
    for (let sales = 1; sales <= 5; sales += 1) {
      themes.push(await createThemeRow({ status: "published", stats: { salesCount: sales, downloadCount: 0 } }));
    }
    await createThemeRow({ status: "draft", stats: { salesCount: 99, downloadCount: 0 } });

    const cards = await listBestSellingThemes(4);

    expect(cards.map((card) => card.id)).toEqual([4, 3, 2, 1].map((position) => themes[position]?._id.toString()));
  });
});

describe("listPublishedThemeSlugs", () => {
  it("returns only published slugs", async () => {
    const published = await createThemeRow({ status: "published", slug: "published-one" });
    await createThemeRow({ status: "draft", slug: "draft-one" });
    await createThemeRow({ status: "unpublished", slug: "unpublished-one" });

    expect(await listPublishedThemeSlugs()).toEqual([published.slug]);
  });
});
