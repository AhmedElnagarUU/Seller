import { ExternalLink } from "lucide-react";
import { Grid } from "@/shared/layout/Grid";
import { Inline } from "@/shared/layout/Inline";
import { Section } from "@/shared/layout/Section";
import { SplitLayout } from "@/shared/layout/SplitLayout";
import { Stack } from "@/shared/layout/Stack";
import { formatDate } from "@/shared/lib/dates";
import { BrowserFrame } from "@/shared/ui/BrowserFrame";
import { ButtonAnchor } from "@/shared/ui/ButtonAnchor";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { CheckList } from "@/shared/ui/CheckList";
import { Chip } from "@/shared/ui/Chip";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Heading } from "@/shared/ui/Heading";
import { MarkdownText } from "@/shared/ui/MarkdownText";
import { PageHero } from "@/shared/ui/PageHero";
import { PriceTag } from "@/shared/ui/PriceTag";
import { SpecGrid } from "@/shared/ui/SpecGrid";
import { StickyBar } from "@/shared/ui/StickyBar";
import { Text } from "@/shared/ui/Text";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { ThemeImagePlaceholder } from "@/features/themes/components/ThemeImagePlaceholder";
import type { ThemeDetailDTO } from "@/features/themes/theme.types";

const GALLERY_IMAGE_SIZES = "(min-width: 1400px) 1280px, 100vw";
const OTHER_IMAGE_SIZES = "(min-width: 1400px) 630px, (min-width: 1024px) 45vw, 100vw";

const INCLUDED = [
  "The theme as a ready-to-upload .zip",
  "Every future version, free, by download",
  "A changelog for each release and an email when a new version is out",
  "Use on unlimited sites you own or build for clients",
];

type ThemeDetailProps = {
  theme: ThemeDetailDTO;
  isLoggedIn: boolean;
  isFavorite: boolean;
};

type BuyActionsProps = ThemeDetailProps & { priceSize: "sm" | "lg" };

function describeVersion(theme: ThemeDetailDTO): string | null {
  if (!theme.latestVersion || !theme.latestVersionReleasedAt) return null;
  return `Version ${theme.latestVersion} · Updated ${formatDate(theme.latestVersionReleasedAt)}`;
}

// The price and the buy actions. Shown once: in the sticky bar from md up, under the title below md.
function BuyActions({ theme, isLoggedIn, isFavorite, priceSize }: BuyActionsProps) {
  return (
    <Inline wrap>
      <PriceTag priceCents={theme.priceCents} compareAtPriceCents={theme.compareAtPriceCents} size={priceSize} />
      {theme.demoUrl ? (
        <ButtonAnchor href={theme.demoUrl} variant="secondary" target="_blank">
          Live demo
          <ExternalLink aria-hidden="true" className="size-4" />
        </ButtonAnchor>
      ) : null}
      <ButtonLink href={`/checkout/${theme.slug}`}>Buy now</ButtonLink>
      <FavoriteButton themeId={theme.id} themeSlug={theme.slug} isFavorite={isFavorite} isLoggedIn={isLoggedIn} />
    </Inline>
  );
}

function ThemeImages({ theme }: { theme: ThemeDetailDTO }) {
  const [firstImage, ...otherImages] = theme.images;
  if (!firstImage) return <ThemeImagePlaceholder themeName={theme.name} />;
  return (
    <Stack gap="lg">
      <BrowserFrame
        src={firstImage.url}
        alt={firstImage.alt || `${theme.name} image 1`}
        sizes={GALLERY_IMAGE_SIZES}
        label={theme.name}
        priority
      />
      {otherImages.length > 0 ? (
        <Grid columns={2} gap="lg">
          {otherImages.map((image, index) => (
            <BrowserFrame
              key={image.url}
              src={image.url}
              alt={image.alt || `${theme.name} image ${index + 2}`}
              sizes={OTHER_IMAGE_SIZES}
              label={theme.name}
            />
          ))}
        </Grid>
      ) : null}
    </Stack>
  );
}

export function ThemeDetail({ theme, isLoggedIn, isFavorite }: ThemeDetailProps) {
  const versionText = describeVersion(theme);

  return (
    <>
      <PageHero
        eyebrow={theme.category.name}
        title={theme.name}
        titleSize="title"
        actions={
          <div className="md:hidden">
            <BuyActions theme={theme} isLoggedIn={isLoggedIn} isFavorite={isFavorite} priceSize="lg" />
          </div>
        }
      >
        <p>{theme.tagline}</p>
        <Inline wrap gap="sm">
          <Chip href={`/categories/${theme.category.slug}`}>{theme.category.name}</Chip>
          <Chip>WordPress {theme.requirements.wordpressMin}+</Chip>
          <Chip>PHP {theme.requirements.phpMin}+</Chip>
          {versionText ? <Chip>{versionText}</Chip> : null}
        </Inline>
      </PageHero>
      <StickyBar>
        <div className="min-w-0 truncate">
          <Text as="span" weight="bold">
            {theme.name}
          </Text>
        </div>
        <BuyActions theme={theme} isLoggedIn={isLoggedIn} isFavorite={isFavorite} priceSize="sm" />
      </StickyBar>
      <Section noBorder>
        <ThemeImages theme={theme} />
      </Section>
      <Section tone="raised">
        <SplitLayout
          alignStart
          start={
            <Stack gap="lg">
              <Eyebrow index="01">About this theme</Eyebrow>
              <Heading level={2} size="title">
                Description
              </Heading>
              <MarkdownText>{theme.description}</MarkdownText>
            </Stack>
          }
          end={
            <Stack gap="xl">
              <Stack gap="md">
                <Eyebrow index="02">Requirements</Eyebrow>
                <SpecGrid
                  items={[
                    { label: "WordPress", value: `${theme.requirements.wordpressMin}+` },
                    { label: "PHP", value: `${theme.requirements.phpMin}+` },
                    { label: "Tested up to", value: `WordPress ${theme.requirements.testedUpTo}` },
                    ...(theme.latestVersion ? [{ label: "Latest version", value: theme.latestVersion }] : []),
                  ]}
                />
              </Stack>
              <Stack gap="md">
                <Eyebrow index="03">Included with your purchase</Eyebrow>
                <CheckList items={INCLUDED} />
              </Stack>
            </Stack>
          }
        />
      </Section>
      {theme.features.length > 0 ? (
        <Section>
          <Stack gap="xl">
            <Stack gap="md">
              <Eyebrow index="04">What is inside</Eyebrow>
              <Heading level={2} size="title">
                Features
              </Heading>
            </Stack>
            <CheckList items={theme.features} columns={2} />
          </Stack>
        </Section>
      ) : null}
    </>
  );
}
