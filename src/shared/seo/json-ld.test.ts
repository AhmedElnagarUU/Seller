import { describe, expect, it } from "vitest";
import {
  blogPostingJsonLd,
  faqPageJsonLd,
  jsonLdToHtml,
  organizationJsonLd,
  productJsonLd,
  themeListJsonLd,
  websiteJsonLd,
} from "@/shared/seo/json-ld";

const BASE_URL = "http://localhost:3000";

describe("blogPostingJsonLd", () => {
  it("returns headline/datePublished/image/url", () => {
    const data = blogPostingJsonLd(
      {
        title: "Launch day",
        slug: "launch-day",
        excerpt: "What we shipped today.",
        publishedAt: new Date("2026-03-01T10:00:00Z"),
        coverImage: { url: "https://images.example.com/blog/p1/cover.png", alt: "Cover", width: 1200, height: 630 },
      },
      BASE_URL,
    );

    expect(data).toMatchObject({
      "@type": "BlogPosting",
      headline: "Launch day",
      datePublished: "2026-03-01T10:00:00.000Z",
      image: "https://images.example.com/blog/p1/cover.png",
      url: "http://localhost:3000/blog/launch-day",
    });
  });
});

describe("productJsonLd", () => {
  it('formats the price "49.00" and USD', () => {
    const data = productJsonLd(
      { slug: "aurora", name: "Aurora", tagline: "A bright blog theme.", priceCents: 4900, coverImage: null },
      BASE_URL,
    );

    expect(data).toMatchObject({
      "@type": "Product",
      name: "Aurora",
      description: "A bright blog theme.",
      offers: {
        "@type": "Offer",
        price: "49.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: "http://localhost:3000/themes/aurora",
      },
    });
  });
});

describe("jsonLdToHtml", () => {
  it('escapes "<" so a value cannot close the script tag', () => {
    const html = jsonLdToHtml({ headline: "</script><b>x" });

    expect(html).not.toContain("<");
    expect(JSON.parse(html)).toEqual({ headline: "</script><b>x" });
  });
});

describe("home page structured data", () => {
  it("builds Organization and WebSite with the base URL", () => {
    expect(organizationJsonLd(BASE_URL)).toMatchObject({ "@type": "Organization", name: "Bochke", url: BASE_URL });
    expect(websiteJsonLd(BASE_URL)).toMatchObject({ "@type": "WebSite", name: "Bochke", url: BASE_URL });
  });

  it("builds FAQPage questions with the exact answer text", () => {
    const data = faqPageJsonLd([{ question: "Do I pay again?", answer: "No." }]);

    expect(data).toMatchObject({
      "@type": "FAQPage",
      mainEntity: [{ "@type": "Question", name: "Do I pay again?", acceptedAnswer: { "@type": "Answer", text: "No." } }],
    });
  });

  it("builds an ItemList with positions and theme URLs", () => {
    const data = themeListJsonLd(
      [
        { slug: "aurora", name: "Aurora" },
        { slug: "nova", name: "Nova" },
      ],
      BASE_URL,
    );

    expect(data).toMatchObject({
      "@type": "ItemList",
      itemListElement: [
        { position: 1, name: "Aurora", url: "http://localhost:3000/themes/aurora" },
        { position: 2, name: "Nova", url: "http://localhost:3000/themes/nova" },
      ],
    });
  });
});
