import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { env } from "@/shared/config/env";
import { Grid } from "@/shared/layout/Grid";
import { Inline } from "@/shared/layout/Inline";
import { Section } from "@/shared/layout/Section";
import { SplitLayout } from "@/shared/layout/SplitLayout";
import { Stack } from "@/shared/layout/Stack";
import { faqPageJsonLd, jsonLdToHtml, organizationJsonLd, themeListJsonLd, websiteJsonLd } from "@/shared/seo/json-ld";
import { BrowserFrame } from "@/shared/ui/BrowserFrame";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { CheckList } from "@/shared/ui/CheckList";
import { Chip } from "@/shared/ui/Chip";
import { ComparisonTable } from "@/shared/ui/ComparisonTable";
import { CtaBand } from "@/shared/ui/CtaBand";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { FaqList } from "@/shared/ui/FaqList";
import { FeatureCard } from "@/shared/ui/FeatureCard";
import { FeatureGrid } from "@/shared/ui/FeatureGrid";
import { Heading } from "@/shared/ui/Heading";
import { HeroBlueprint } from "@/shared/ui/HeroBlueprint";
import { Marquee } from "@/shared/ui/Marquee";
import { NumberedSteps } from "@/shared/ui/NumberedSteps";
import { PillTabs } from "@/shared/ui/PillTabs";
import { Reveal } from "@/shared/ui/Reveal";
import { SectionHead } from "@/shared/ui/SectionHead";
import { StatStrip } from "@/shared/ui/StatStrip";
import { Text } from "@/shared/ui/Text";
import { TextLink } from "@/shared/ui/TextLink";
import { WhatYouGet } from "@/shared/ui/WhatYouGet";
import { BlogPostCard } from "@/features/blog/components/BlogPostCard";
import { listPublishedPosts } from "@/features/blog/blog-post.service";
import { ThemeGrid } from "@/features/themes/components/ThemeGrid";
import { getHomePageData } from "@/features/themes/theme.service";
import type { ThemeCardDTO } from "@/features/themes/theme.types";
import {
  BUYING_STEPS,
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  FAQ_ITEMS,
  FEATURES,
  HOME_DESCRIPTION,
  HOME_TITLE,
  INCLUDED,
  LIFETIME_MEANS,
  STATS,
} from "@/app/home-content";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, type: "website", siteName: "Bochke" },
};

const HOME_BLOG_POST_COUNT = 3;

type ThemeTabContentProps = {
  themes: ThemeCardDTO[];
  seeAllHref: string;
};

function ThemeTabContent({ themes, seeAllHref }: ThemeTabContentProps) {
  return (
    <Stack gap="xl">
      <ThemeGrid themes={themes} />
      <Inline justify="center">
        <ButtonLink href={seeAllHref} variant="secondary" trailingIcon={ArrowRight}>
          See all
        </ButtonLink>
      </Inline>
    </Stack>
  );
}

// Each theme once, in the given order, only the ones that have a cover image.
function pickThemesWithImages(themeLists: ThemeCardDTO[][]): ThemeCardDTO[] {
  const themes = new Map<string, ThemeCardDTO>();
  for (const theme of themeLists.flat()) {
    if (theme.coverImage && !themes.has(theme.id)) themes.set(theme.id, theme);
  }
  return Array.from(themes.values());
}

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdToHtml(data) }} />;
}

export default async function HomePage() {
  const [{ featured, bestSellers, newest, categories }, blog] = await Promise.all([
    getHomePageData(),
    listPublishedPosts({ page: 1 }),
  ]);
  const imagedThemes = pickThemesWithImages([featured, bestSellers, newest]);
  const showcaseTheme = imagedThemes[0] ?? null;
  const latestPosts = blog.items.slice(0, HOME_BLOG_POST_COUNT);
  const tabs = [
    { label: "Featured", themes: featured, seeAllHref: "/themes" },
    { label: "Best sellers", themes: bestSellers, seeAllHref: "/themes?sort=best" },
    { label: "New themes", themes: newest, seeAllHref: "/themes?sort=newest" },
  ]
    .filter((tab) => tab.themes.length > 0)
    .map((tab) => ({
      label: tab.label,
      content: <ThemeTabContent themes={tab.themes} seeAllHref={tab.seeAllHref} />,
    }));
  const marqueeItems =
    categories.length > 0
      ? categories.map((category) => category.name)
      : ["Premium WordPress themes", "Pay once", "Lifetime updates", "Unlimited sites"];
  const hasBlog = latestPosts.length > 0;
  const aboutIndex = "06";
  const faqIndex = hasBlog ? "08" : "07";

  return (
    <>
      <JsonLdScript data={organizationJsonLd(env.APP_URL)} />
      <JsonLdScript data={websiteJsonLd(env.APP_URL)} />
      <JsonLdScript data={faqPageJsonLd(FAQ_ITEMS)} />
      {featured.length > 0 ? <JsonLdScript data={themeListJsonLd(featured, env.APP_URL)} /> : null}

      <HeroBlueprint eyebrow="Premium WordPress themes" meta="Independent seller · Pay once · Lifetime updates">
        <Heading level={1} size="hero">
          Premium WordPress themes. <em>Pay once.</em> Update for life.
        </Heading>
        <Text size="lg" tone="muted">
          Bochke is an independent shop for carefully built WordPress themes. Buy a theme once with a one-time payment,
          download the .zip, and get every future version for free. No subscription, no license keys, no renewals.
        </Text>
        <Inline gap="sm" wrap justify="center">
          <ButtonLink href="/themes" size="lg" trailingIcon={ArrowRight}>
            Browse themes
          </ButtonLink>
          <ButtonLink href="#how-it-works" size="lg" variant="secondary">
            How it works
          </ButtonLink>
        </Inline>
        <CheckList row items={["One-time payment", "Lifetime updates", "Unlimited sites you own or build for clients"]} />
      </HeroBlueprint>

      <Marquee items={marqueeItems} />

      <Section noBorder compact>
        <Reveal>
          <StatStrip items={STATS} />
        </Reveal>
      </Section>

      <Section id="themes">
        <Reveal>
          <SectionHead
            eyebrow="The collection"
            index="01"
            title={
              <>
                Pick a theme. <em>Keep it forever.</em>
              </>
            }
          >
            <p>
              Every premium WordPress theme comes with a live demo, a full changelog and lifetime updates. Filter by
              what is new, what sells best, or browse by category.
            </p>
            <TextLink href="/themes">Explore all themes</TextLink>
          </SectionHead>
          {tabs.length > 0 ? (
            <Stack gap="2xl">
              <PillTabs tabs={tabs} />
              {categories.length > 0 ? (
                <Stack gap="md">
                  <Eyebrow>Browse by category</Eyebrow>
                  <Inline gap="sm" wrap>
                    {categories.map((category) => (
                      <Chip key={category.slug} href={`/categories/${category.slug}`}>
                        {category.name} ({category.themeCount})
                      </Chip>
                    ))}
                  </Inline>
                </Stack>
              ) : null}
            </Stack>
          ) : (
            <Text tone="muted">New themes are coming soon.</Text>
          )}
        </Reveal>
      </Section>

      <Section id="features" tone="raised">
        <Reveal>
          <SectionHead
            eyebrow="Why buy a theme once"
            index="02"
            title={
              <>
                Bought once. <em>Looked after for life.</em>
              </>
            }
          >
            <p>
              The deal is simple and the same for every theme in the store: you pay one time, with no subscription, and
              the theme keeps getting better.
            </p>
          </SectionHead>
          <Stack gap="lg">
            <FeatureGrid items={FEATURES} />
            <Text size="sm" tone="muted">
              Updates are delivered by email and download. They do not install inside WordPress by themselves, and there
              are no license keys to manage.
            </Text>
          </Stack>
        </Reveal>
      </Section>

      <Section id="how-it-works">
        <Reveal>
          <SplitLayout
            start={
              showcaseTheme?.coverImage ? (
                <Stack gap="md">
                  <BrowserFrame
                    src={showcaseTheme.coverImage.url}
                    alt={showcaseTheme.coverImage.alt || `${showcaseTheme.name} preview`}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    label={showcaseTheme.name}
                  />
                  <Inline justify="between" gap="md" wrap>
                    <Text size="sm" tone="muted">
                      {showcaseTheme.name} &middot; {showcaseTheme.categoryName}
                    </Text>
                    <TextLink href={`/themes/${showcaseTheme.slug}`}>View theme</TextLink>
                  </Inline>
                </Stack>
              ) : (
                <FeatureCard icon={Check} title="Themes are on their way">
                  New themes are added to the store regularly. Check back soon.
                </FeatureCard>
              )
            }
            end={
              <Stack gap="xl">
                <Stack gap="md">
                  <Eyebrow index="03">How buying and updates work</Eyebrow>
                  <Heading level={2} size="section">
                    From first look to <em>live site</em> in four steps.
                  </Heading>
                </Stack>
                <NumberedSteps steps={BUYING_STEPS} />
              </Stack>
            }
          />
        </Reveal>
      </Section>

      <Section id="lifetime" tone="raised">
        <Reveal>
          <SectionHead
            eyebrow="What lifetime means"
            index="04"
            title={
              <>
                Lifetime updates, <em>explained plainly.</em>
              </>
            }
          >
            <p>Each theme has its own price, shown on its page. What you get with it never changes.</p>
          </SectionHead>
          <Stack gap="lg">
            <WhatYouGet
              badge="Included with every theme"
              title={
                <>
                  One theme. <em>One price.</em> Every update.
                </>
              }
              text="No tiers and no add-ons. Whichever theme you choose, this is what your payment covers."
              items={INCLUDED}
            >
              <ButtonLink href="/themes" size="lg" trailingIcon={ArrowRight}>
                Browse themes
              </ButtonLink>
              <ButtonLink href="/license" size="lg" variant="secondary">
                Read the license
              </ButtonLink>
            </WhatYouGet>
            <Grid columns={3} gap="lg">
              {LIFETIME_MEANS.map((item) => (
                <FeatureCard key={item.title} title={item.title}>
                  {item.text}
                </FeatureCard>
              ))}
            </Grid>
          </Stack>
        </Reveal>
      </Section>

      <Section id="compare">
        <Reveal>
          <SectionHead
            eyebrow="Compared"
            index="05"
            title={
              <>
                One-time payment, <em>side by side.</em>
              </>
            }
          >
            <p>
              A general look at how a one-time WordPress theme purchase differs from the other common ways to buy.
              Terms vary between sellers, so always read the seller&apos;s own license.
            </p>
          </SectionHead>
          <ComparisonTable rowHeading="Compared on" columns={COMPARISON_COLUMNS} rows={COMPARISON_ROWS} />
        </Reveal>
      </Section>

      <Section id="about" tone="raised">
        <Reveal>
          <SplitLayout
            alignStart
            start={
              <Stack gap="lg">
                <Eyebrow index={aboutIndex}>About Bochke</Eyebrow>
                <Heading level={2} size="section">
                  An independent shop, <em>one seller.</em>
                </Heading>
              </Stack>
            }
            end={
              <Stack gap="lg">
                <Text tone="muted">
                  Bochke is an independent online shop with one seller. It sells premium WordPress themes, and every
                  theme follows the same simple deal: pay once, download the .zip, and keep every future update.
                </Text>
                <Text tone="muted">
                  Besides the themes in the store, Bochke also builds custom themes and changes to existing ones. Send a
                  request from the Contact page and you get a reply by email.
                </Text>
                <Inline gap="md" wrap>
                  <ButtonLink href="/about" variant="secondary">
                    More about Bochke
                  </ButtonLink>
                  <TextLink href="/contact">Contact us</TextLink>
                </Inline>
              </Stack>
            }
          />
        </Reveal>
      </Section>

      {hasBlog ? (
        <Section id="blog">
          <Reveal>
            <SectionHead
              eyebrow="From the blog"
              index="07"
              title={
                <>
                  Notes on themes, <em>WordPress</em> and building sites.
                </>
              }
            >
              <TextLink href="/blog">Read all posts</TextLink>
            </SectionHead>
            <Grid columns={3} gap="lg">
              {latestPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </Grid>
          </Reveal>
        </Section>
      ) : null}

      <Section id="faq" tone="raised">
        <Reveal>
          <SplitLayout
            stickyStart
            narrowStart
            start={
              <Stack gap="lg">
                <Eyebrow index={faqIndex}>Questions</Eyebrow>
                <Heading level={2} size="section">
                  Questions, <em>answered.</em>
                </Heading>
                <Text tone="muted">
                  The short answers to what buyers ask most. Still unsure about something? Write to us from the contact
                  page.
                </Text>
                <Inline>
                  <ButtonLink href="/contact" variant="secondary">
                    Contact us
                  </ButtonLink>
                </Inline>
              </Stack>
            }
            end={<FaqList items={FAQ_ITEMS} />}
          />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <CtaBand
            title={
              <>
                Your next site starts <em>here.</em>
              </>
            }
            text="Choose a theme, pay once and download it today. Every update after that is free."
          >
            <ButtonLink href="/themes" size="lg" trailingIcon={ArrowRight}>
              Browse themes
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Request a custom theme
            </ButtonLink>
          </CtaBand>
        </Reveal>
      </Section>
    </>
  );
}
