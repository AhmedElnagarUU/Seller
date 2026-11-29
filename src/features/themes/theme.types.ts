import type { ThemeStatus } from "@/features/themes/theme.constants";
import type { CategoryWithCountDTO } from "@/features/categories/category.types";

export type ThemeImageDTO = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

// The admin also needs the key, to remove, reorder and describe an image.
export type ThemeAdminImageDTO = ThemeImageDTO & { key: string };

// The few theme fields that account pages need (the themes a customer owns), in any status.
export type ThemeSummaryDTO = {
  id: string;
  name: string;
  slug: string;
  status: ThemeStatus;
  coverImage: ThemeImageDTO | null;
};

// What checkout and orders need to know about a theme, in any status.
export type ThemePurchaseDTO = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  status: ThemeStatus;
  priceCents: number;
  providerProductId: string | null;
};

export type ThemeCardDTO = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  coverImage: ThemeImageDTO | null;
  categoryName: string;
  latestVersion: string | null;
  demoUrl: string | null;
};

export type ThemeDetailDTO = ThemeCardDTO & {
  description: string;
  features: string[];
  images: ThemeImageDTO[];
  requirements: { wordpressMin: string; phpMin: string; testedUpTo: string };
  category: { name: string; slug: string };
  latestVersionReleasedAt: Date | null;
};

// Everything the admin form edits, plus status and publishedAt.
export type ThemeAdminDTO = {
  id: string;
  name: string;
  slug: string;
  status: ThemeStatus;
  tagline: string;
  description: string;
  features: string[];
  categoryId: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  demoUrl: string | null;
  wordpressMin: string;
  phpMin: string;
  testedUpTo: string;
  featured: boolean;
  publishedAt: Date | null;
  images: ThemeAdminImageDTO[];
  latestVersion: string | null;
};

export type ThemeAdminListItemDTO = {
  id: string;
  name: string;
  status: ThemeStatus;
  priceCents: number;
  compareAtPriceCents: number | null;
  latestVersion: string | null;
  salesCount: number;
  downloadCount: number;
  updatedAt: Date;
  coverImage: ThemeImageDTO | null;
};

export type ThemePageDTO<Item> = {
  items: Item[];
  page: number;
  totalPages: number;
  total: number;
};

export type HomePageDataDTO = {
  featured: ThemeCardDTO[];
  bestSellers: ThemeCardDTO[];
  newest: ThemeCardDTO[];
  categories: CategoryWithCountDTO[];
};

// What the admin sees before publishing a theme.
export type PublishChecklistDTO = {
  status: ThemeStatus;
  hasVersion: boolean;
  hasImage: boolean;
  isSynced: boolean;
  canPublish: boolean;
};
