import Link from "next/link";

type ProductCardProps = {
  href: string;
  title: string;
  meta: string;
  // Optional short text under the title (two lines at most).
  description?: string;
  // The image (or placeholder) that fills the top of the card.
  image: React.ReactNode;
  price: React.ReactNode;
  // Optional control on the image, bottom right (it must not be inside a link).
  overlayAction?: React.ReactNode;
  // Optional browser bar above the image: three dots, an address text and a small badge (e.g. "v1.2.0").
  browserLabel?: string;
  browserBadge?: string;
  // Optional small line at the bottom of the card, under a thin divider (left) and a hint (right).
  footNote?: string;
  footHint?: string;
};

// Image-first card (reference theme card): browser bar, image with a soft shade, hover actions rising from the
// bottom of the image, a body with tag + price, title, tagline and a divider foot.
// The title link is stretched over the whole card, so the overlay action can sit above it.
export function ProductCard({
  href,
  title,
  meta,
  description,
  image,
  price,
  overlayAction,
  browserLabel,
  browserBadge,
  footNote,
  footHint,
}: ProductCardProps) {
  return (
    <article className="group bg-surface border-border hover:border-border-strong hover:shadow-lift relative flex min-w-0 flex-col overflow-hidden rounded-lg border transition-[border-color,translate,box-shadow] duration-500 hover:-translate-y-1">
      {browserLabel ? (
        <div className="bg-background border-border flex items-center gap-2 border-b px-3 py-2">
          <span aria-hidden="true" className="flex shrink-0 gap-1">
            <span className="bg-border-strong size-1.5 rounded-full" />
            <span className="bg-border-strong size-1.5 rounded-full" />
            <span className="bg-border-strong size-1.5 rounded-full" />
          </span>
          <span className="border-border text-text-muted min-w-0 flex-1 truncate rounded-sm border px-2 py-0.5 text-center font-mono text-[10px] tracking-wide">
            {browserLabel}
          </span>
          {browserBadge ? (
            <span className="bg-invert text-invert-foreground shrink-0 rounded-sm px-1.5 py-0.5 font-mono text-[9px] tracking-[0.08em] uppercase">
              {browserBadge}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="relative overflow-hidden [&_img]:transition-[transform,filter] [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-[1.045] [&>div]:rounded-none">
        {image}
        <div
          aria-hidden="true"
          className="from-background/10 via-background/0 to-background/60 pointer-events-none absolute inset-0 bg-gradient-to-b transition-opacity duration-500 group-hover:opacity-60"
        />
        {overlayAction ? (
          <div className="absolute inset-x-0 bottom-0 z-10 flex justify-end p-3 transition-[opacity,translate] duration-300 md:translate-y-2 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            {overlayAction}
          </div>
        ) : null}
      </div>
      <div className="border-border flex flex-1 flex-col gap-2.5 border-t p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-text-muted border-border min-w-0 truncate rounded-sm border px-1.5 py-1 font-mono text-[10px] leading-none tracking-[0.1em] uppercase">
            {meta}
          </p>
          <div className="shrink-0">{price}</div>
        </div>
        <h3 className="font-heading text-text-strong min-w-0 text-xl leading-tight font-semibold tracking-[-0.03em]">
          <Link
            href={href}
            className="focus-visible:outline-focus group-hover:text-primary rounded-sm transition-colors after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {title}
          </Link>
        </h3>
        {description ? <p className="text-text-muted line-clamp-2 text-sm leading-relaxed">{description}</p> : null}
        {footNote ? (
          <div className="border-border text-text-muted mt-auto flex items-center justify-between gap-3 border-t pt-3 font-mono text-[10px] tracking-[0.08em] uppercase">
            <span className="min-w-0 truncate">{footNote}</span>
            {footHint ? (
              <span className="group-hover:text-primary shrink-0 transition-colors">{footHint} &#8599;</span>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
