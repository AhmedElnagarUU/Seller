import Link from "next/link";
import { now } from "@/shared/lib/clock";
import { Logo } from "@/shared/ui/Logo";

type FooterColumn = {
  title: string;
  links: { href: string; label: string }[];
};

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Themes",
    links: [
      { href: "/themes", label: "All themes" },
      { href: "/themes?sort=best", label: "Best sellers" },
      { href: "/themes?sort=newest", label: "New themes" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#faq", label: "FAQ" },
      { href: "/contact", label: "Custom themes" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/refund-policy", label: "Refund policy" },
      { href: "/license", label: "License" },
    ],
  },
];

const LINK_CLASSES =
  "text-text/70 hover:text-text-strong focus-visible:outline-focus inline-block rounded-sm py-1 text-sm transition-[color,translate] duration-200 hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-2";

const MONO_LABEL = "font-mono text-[11px] tracking-[0.12em] uppercase";

export function StoreFooter() {
  return (
    <footer className="bg-footer text-text relative overflow-hidden pt-14 lg:pt-20">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <div className="border-border grid gap-12 border-b pb-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.35fr)] lg:gap-24">
          <div className="flex max-w-sm flex-col items-start gap-5">
            <Logo size="lg" />
            <p className="text-text-muted max-w-[34ch] text-sm leading-relaxed">
              Premium WordPress themes from one independent seller. Pay once for a theme and download every future
              version, free, forever.
            </p>
            <p className={`${MONO_LABEL} text-text-muted border-border-strong rounded-sm border px-2.5 py-1.5`}>
              Pay once &middot; Lifetime updates
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <h2 className={`${MONO_LABEL} text-text-muted`}>{column.title}</h2>
                <ul className="flex flex-col">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={LINK_CLASSES}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="text-text-muted flex flex-col gap-3 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
          <p className={MONO_LABEL}>&copy; {now().getFullYear()} Bochke. All rights reserved.</p>
          <p className="text-xs">WordPress is a trademark of the WordPress Foundation.</p>
          <Link
            href="#top"
            className={`${MONO_LABEL} hover:text-text-strong focus-visible:outline-focus rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2`}
          >
            Back to top <span aria-hidden="true">&uarr;</span>
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="font-heading pointer-events-none -mb-[0.055em] pb-2 text-center text-[clamp(4rem,19vw,17rem)] leading-[0.72] font-bold tracking-[-0.055em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_var(--color-border)]"
        >
          BOCHKE
        </div>
      </div>
    </footer>
  );
}
