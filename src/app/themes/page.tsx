import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Inline } from "@/shared/layout/Inline";
import { Section } from "@/shared/layout/Section";
import { Stack } from "@/shared/layout/Stack";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { Chip } from "@/shared/ui/Chip";
import { CtaBand } from "@/shared/ui/CtaBand";
import { FeatureCard } from "@/shared/ui/FeatureCard";
import { PageHero } from "@/shared/ui/PageHero";
import { Pagination } from "@/shared/ui/Pagination";
import { Text } from "@/shared/ui/Text";
import { TextLink } from "@/shared/ui/TextLink";
import { listCategoriesWithPublishedCounts } from "@/features/categories/category.service";
import { ThemeFilters } from "@/features/themes/components/ThemeFilters";
import { ThemeGrid } from "@/features/themes/components/ThemeGrid";
import { DEFAULT_THEME_SORT } from "@/features/themes/theme.constants";
import { themeSearchParamsSchema } from "@/features/themes/theme.schemas";
import { listPublishedThemes } from "@/features/themes/theme.service";

export const metadata: Metadata = {
  title: "Themes · Bochke",
  description: "Premium WordPress themes. Pay once, download the .zip and get every future version for free.",
};

type ThemesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ThemesPage({ searchParams }: ThemesPageProps) {
  const filters = themeSearchParamsSchema.parse(await searchParams);
  const [result, categories] = await Promise.all([
    listPublishedThemes({ q: filters.q, categorySlug: filters.category, sort: filters.sort, page: filters.page }),
    listCategoriesWithPublishedCounts(),
  ]);

  // Links to other pages keep the current filters.
  function buildHref(page: number): string {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.category) params.set("category", filters.category);
    if (filters.sort !== DEFAULT_THEME_SORT) params.set("sort", filters.sort);
    params.set("page", String(page));
    return `/themes?${params.toString()}`;
  }

  return (
    <>
      <PageHero eyebrow="The collection" title="Themes">
        <p>
          Every theme is a one-time purchase with lifetime updates. Open the live demo, check the requirements, then
          download the .zip and upload it in WordPress.
        </p>
        {categories.length > 0 ? (
          <Inline gap="sm" wrap>
            {categories.map((category) => (
              <Chip key={category.slug} href={`/categories/${category.slug}`}>
                {category.name} ({category.themeCount})
              </Chip>
            ))}
          </Inline>
        ) : null}
      </PageHero>
      <Section noBorder>
        <Stack gap="xl">
          <ThemeFilters q={filters.q} categorySlug={filters.category} sort={filters.sort} categories={categories} />
          <Text tone="muted">{result.total} themes</Text>
          {result.items.length > 0 ? (
            <ThemeGrid themes={result.items} />
          ) : (
            <FeatureCard title="No themes match your search.">
              Try a different word or another category, or look at the full collection.
              <TextLink href="/themes">Clear filters</TextLink>
            </FeatureCard>
          )}
          <Pagination page={result.page} totalPages={result.totalPages} buildHref={buildHref} />
        </Stack>
      </Section>
      <Section tone="raised">
        <CtaBand
          title={
            <>
              Need something <em>made for you?</em>
            </>
          }
          text="Bochke also builds custom WordPress themes and changes to existing ones. Tell us about your project and we will reply by email."
        >
          <ButtonLink href="/contact" size="lg" trailingIcon={ArrowRight}>
            Request a custom theme
          </ButtonLink>
        </CtaBand>
      </Section>
    </>
  );
}
