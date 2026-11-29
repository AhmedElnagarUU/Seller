import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { env } from "@/shared/config/env";
import { Section } from "@/shared/layout/Section";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { CtaBand } from "@/shared/ui/CtaBand";
import { jsonLdToHtml, productJsonLd } from "@/shared/seo/json-ld";
import { getCurrentUser } from "@/features/auth/session";
import { isThemeFavorite } from "@/features/favorites/favorite.service";
import { ThemeDetail } from "@/features/themes/components/ThemeDetail";
import { getPublishedThemeBySlug } from "@/features/themes/theme.service";
import { Changelog } from "@/features/versions/components/Changelog";
import { listVersionsForTheme } from "@/features/versions/version.service";

type ThemePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ThemePageProps): Promise<Metadata> {
  const { slug } = await params;
  const theme = await getPublishedThemeBySlug(slug);
  if (!theme) return { title: "Bochke" };
  const title = `${theme.name} · Bochke`;
  const url = `${env.APP_URL}/themes/${theme.slug}`;
  const coverImage = theme.coverImage;
  return {
    title,
    description: theme.tagline,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: theme.tagline,
      url,
      type: "website",
      images: coverImage
        ? [{ url: coverImage.url, width: coverImage.width, height: coverImage.height, alt: coverImage.alt }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: theme.tagline,
      images: coverImage ? [coverImage.url] : [],
    },
  };
}

export default async function ThemePage({ params }: ThemePageProps) {
  const { slug } = await params;
  const theme = await getPublishedThemeBySlug(slug);
  if (!theme) notFound();
  const user = await getCurrentUser();
  const isFavorite = user ? await isThemeFavorite(user.id, theme.id) : false;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdToHtml(productJsonLd(theme, env.APP_URL)) }}
      />
      <ThemeDetail theme={theme} isLoggedIn={user !== null} isFavorite={isFavorite} />
      <Changelog versions={await listVersionsForTheme(theme.id)} />
      <Section>
        <CtaBand
          title={
            <>
              Pay once. <em>Update for life.</em>
            </>
          }
          text="Download the .zip today and get every future version of this theme for free."
        >
          <ButtonLink href={`/checkout/${theme.slug}`} size="lg" trailingIcon={ArrowRight}>
            Get this theme
          </ButtonLink>
          <ButtonLink href="/themes" size="lg" variant="secondary">
            More themes
          </ButtonLink>
        </CtaBand>
      </Section>
    </>
  );
}
