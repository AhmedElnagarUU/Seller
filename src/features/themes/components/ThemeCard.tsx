import { ExternalLink } from "lucide-react";
import { ButtonAnchor } from "@/shared/ui/ButtonAnchor";
import { ImageFrame } from "@/shared/ui/ImageFrame";
import { PriceTag } from "@/shared/ui/PriceTag";
import { ProductCard } from "@/shared/ui/ProductCard";
import { ThemeImagePlaceholder } from "@/features/themes/components/ThemeImagePlaceholder";
import type { ThemeCardDTO } from "@/features/themes/theme.types";

const CARD_IMAGE_SIZES = "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

type ThemeCardProps = {
  theme: ThemeCardDTO;
};

// The whole card links to the theme page (stretched link). The live demo button sits above it, outside that link.
export function ThemeCard({ theme }: ThemeCardProps) {
  const image = theme.coverImage ? (
    <ImageFrame src={theme.coverImage.url} alt={theme.coverImage.alt} sizes={CARD_IMAGE_SIZES} aspect="43/24" />
  ) : (
    <div aria-hidden="true" className="flex aspect-[43/24] items-center justify-center">
      <ThemeImagePlaceholder themeName={theme.name} />
    </div>
  );

  const demoButton = theme.demoUrl ? (
    <ButtonAnchor href={theme.demoUrl} variant="overlay" size="sm" target="_blank">
      Live demo
      <ExternalLink aria-hidden="true" className="size-3.5" />
    </ButtonAnchor>
  ) : null;

  return (
    <ProductCard
      href={`/themes/${theme.slug}`}
      title={theme.name}
      meta={theme.categoryName}
      description={theme.tagline}
      image={image}
      price={<PriceTag priceCents={theme.priceCents} compareAtPriceCents={theme.compareAtPriceCents} size="sm" />}
      overlayAction={demoButton}
      browserLabel={demoHost(theme)}
      browserBadge={theme.latestVersion ? `v${theme.latestVersion}` : undefined}
      footNote="Lifetime updates"
      footHint="View theme"
    />
  );
}

// The address shown in the card's browser bar: the demo site's host, or the theme page path.
function demoHost(theme: ThemeCardDTO): string {
  if (!theme.demoUrl) return `/themes/${theme.slug}`;
  try {
    return new URL(theme.demoUrl).host;
  } catch {
    return `/themes/${theme.slug}`;
  }
}
