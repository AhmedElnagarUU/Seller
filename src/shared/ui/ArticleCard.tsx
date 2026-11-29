import Link from "next/link";

type ArticleCardProps = {
  href: string;
  title: string;
  // Already formatted, e.g. "Nov 29, 2026".
  date: string;
  excerpt: string;
  // The cover image. Without it a plain placeholder is shown.
  image?: React.ReactNode;
};

// Image-first card for a blog post. The title link is stretched over the whole card.
export function ArticleCard({ href, title, date, excerpt, image }: ArticleCardProps) {
  return (
    <article className="group bg-surface border-border hover:border-primary/60 relative flex min-w-0 flex-col overflow-hidden rounded-lg border transition-[border-color,translate] duration-300 hover:-translate-y-1">
      <div className="border-border relative overflow-hidden border-b [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.03] [&>div]:rounded-none">
        {image ?? (
          <div
            aria-hidden="true"
            className="from-primary-soft to-surface-muted flex aspect-[16/9] items-end bg-linear-to-br p-4"
          >
            <span className="text-text-muted font-mono text-[10px] tracking-[0.15em] uppercase">
              Bochke &middot; Blog
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-text-muted font-mono text-[10px] tracking-[0.12em] uppercase">{date}</p>
        <h3 className="font-heading text-text-strong text-xl leading-tight font-semibold tracking-tight">
          <Link
            href={href}
            className="focus-visible:outline-focus group-hover:text-primary rounded-sm transition-colors after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {title}
          </Link>
        </h3>
        <p className="text-text-muted line-clamp-3 text-sm leading-relaxed">{excerpt}</p>
      </div>
    </article>
  );
}
