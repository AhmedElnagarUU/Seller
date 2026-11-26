import type { MetadataRoute } from "next";
import { env } from "@/shared/config/env";
import { listPublishedPostSlugs } from "@/features/blog/blog-post.service";
import { listCategoriesWithPublishedCounts } from "@/features/categories/category.service";
import { INFO_PAGES } from "@/features/content/content.constants";
import { listPublishedThemeSlugs } from "@/features/themes/theme.service";

// It reads the database, and `pnpm build` runs in CI without one.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, themeSlugs, postSlugs] = await Promise.all([
    listCategoriesWithPublishedCounts(),
    listPublishedThemeSlugs(),
    listPublishedPostSlugs(),
  ]);
  const paths = [
    "/",
    "/themes",
    ...categories.map((category) => `/categories/${category.slug}`),
    ...themeSlugs.map((slug) => `/themes/${slug}`),
    "/blog",
    ...postSlugs.map((slug) => `/blog/${slug}`),
    ...INFO_PAGES.map((page) => `/${page.slug}`),
    "/contact",
  ];
  return paths.map((path) => ({ url: `${env.APP_URL}${path}` }));
}
