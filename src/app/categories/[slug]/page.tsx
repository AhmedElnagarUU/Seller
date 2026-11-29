import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Section } from "@/shared/layout/Section";
import { Stack } from "@/shared/layout/Stack";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { FeatureCard } from "@/shared/ui/FeatureCard";
import { PageHero } from "@/shared/ui/PageHero";
import { Pagination } from "@/shared/ui/Pagination";
import { getCurrentUser } from "@/features/auth/session";
import { getCategoryBySlug } from "@/features/categories/category.service";
import { FollowCategoryButton } from "@/features/favorites/components/FollowCategoryButton";
import { isCategoryFollowed } from "@/features/favorites/favorite.service";
import { ThemeGrid } from "@/features/themes/components/ThemeGrid";
import { themeSearchParamsSchema } from "@/features/themes/theme.schemas";
import { listPublishedThemes } from "@/features/themes/theme.service";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return { title: `${category?.name ?? "Category"} · Bochke` };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const { page } = themeSearchParamsSchema.parse(await searchParams);
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  const user = await getCurrentUser();
  const isFollowing = user ? await isCategoryFollowed(user.id, category.id) : false;
  const result = await listPublishedThemes({ categorySlug: slug, page });

  return (
    <>
      <PageHero
        eyebrow="Category"
        title={category.name}
        actions={
          <>
            <FollowCategoryButton
              categoryId={category.id}
              categorySlug={category.slug}
              isFollowing={isFollowing}
              isLoggedIn={user !== null}
            />
            <ButtonLink href="/themes" variant="secondary" trailingIcon={ArrowRight}>
              All themes
            </ButtonLink>
          </>
        }
      >
        {category.description ? <p>{category.description}</p> : null}
        <p>Follow this category to get an email when a new theme is published in it.</p>
      </PageHero>
      <Section noBorder>
        <Stack gap="xl">
          {result.items.length > 0 ? (
            <ThemeGrid themes={result.items} />
          ) : (
            <FeatureCard title="No themes in this category yet.">
              New themes are added regularly. Follow the category to hear about it, or browse the rest of the
              collection.
            </FeatureCard>
          )}
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            buildHref={(targetPage) => `/categories/${slug}?page=${targetPage}`}
          />
        </Stack>
      </Section>
    </>
  );
}
