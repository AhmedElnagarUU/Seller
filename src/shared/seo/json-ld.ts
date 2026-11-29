// Structured data (JSON-LD) for search engines and AI assistants (D-167).
// Pure functions: no Next.js imports. The input types are written here, not imported from features,
// because shared code may not import features (docs/02 §2.3).

export type JsonLdImage = { url: string; alt: string; width: number; height: number };

export type JsonLdPost = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: Date;
  coverImage: JsonLdImage | null;
};

export type JsonLdTheme = {
  slug: string;
  name: string;
  tagline: string;
  priceCents: number;
  coverImage: JsonLdImage | null;
};

export type JsonLdObject = Record<string, unknown>;

const SCHEMA_CONTEXT = "https://schema.org";
const IN_STOCK_URL = "https://schema.org/InStock";
const PRICE_CURRENCY = "USD";

// Integer cents to the decimal text schema.org expects: 4900 becomes "49.00". Integer maths, so no rounding errors.
function centsToPriceText(cents: number): string {
  const dollars = Math.floor(cents / 100);
  const remainingCents = String(cents % 100).padStart(2, "0");
  return `${dollars}.${remainingCents}`;
}

// Structured data for a blog post page (schema.org BlogPosting).
export function blogPostingJsonLd(post: JsonLdPost, baseUrl: string): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt.toISOString(),
    url: `${baseUrl}/blog/${post.slug}`,
    ...(post.coverImage ? { image: post.coverImage.url } : {}),
  };
}

// Structured data for a theme page (schema.org Product with an Offer). The price is always the real price.
export function productJsonLd(theme: JsonLdTheme, baseUrl: string): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Product",
    name: theme.name,
    description: theme.tagline,
    ...(theme.coverImage ? { image: theme.coverImage.url } : {}),
    offers: {
      "@type": "Offer",
      price: centsToPriceText(theme.priceCents),
      priceCurrency: PRICE_CURRENCY,
      availability: IN_STOCK_URL,
      url: `${baseUrl}/themes/${theme.slug}`,
    },
  };
}

export type JsonLdFaqItem = { question: string; answer: string };
export type JsonLdListedTheme = { slug: string; name: string };

// The organization behind the site. Only facts that are visible on the home page.
export function organizationJsonLd(baseUrl: string): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Organization",
    name: "Bochke",
    url: baseUrl,
    description: "An independent seller of premium WordPress themes. Pay once per theme, lifetime updates by download.",
  };
}

export function websiteJsonLd(baseUrl: string): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    name: "Bochke",
    url: baseUrl,
  };
}

// Questions and answers. The text must be the same as the visible FAQ.
export function faqPageJsonLd(items: JsonLdFaqItem[]): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// An ordered list of themes with links to their pages.
export function themeListJsonLd(themes: JsonLdListedTheme[], baseUrl: string): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ItemList",
    itemListElement: themes.map((theme, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: theme.name,
      url: `${baseUrl}/themes/${theme.slug}`,
    })),
  };
}

// The text of a <script type="application/ld+json">. "<" becomes <, so no value can close the script tag.
export function jsonLdToHtml(data: JsonLdObject): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
