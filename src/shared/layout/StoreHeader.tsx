"use client";

import clsx from "clsx";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/shared/ui/Logo";

type StoreHeaderProps = {
  accountSlot: React.ReactNode;
};

const NAV_LINKS = [
  { href: "/themes", label: "Themes" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Custom theme" },
];

const DESKTOP_LINK_CLASSES =
  "text-text-muted hover:text-text-strong focus-visible:outline-focus rounded-md px-3 py-1.5 text-sm font-medium tracking-tight transition-colors focus-visible:outline-2";

// Sticky top bar: store name, links and the account slot. It gets a little shorter with a shadow once the page
// scrolls, and on phones the links open in a panel under the bar.
export function StoreHeader({ accountSlot }: StoreHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  // The page the menu was opened on. The menu closes by itself once the page changes.
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null);
  const isMenuOpen = menuOpenedOn === pathname;
  function setIsMenuOpen(open: boolean) {
    setMenuOpenedOn(open ? pathname : null);
  }

  useEffect(() => {
    function updateScrolled() {
      setIsScrolled(window.scrollY > 6);
    }
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpenedOn(null);
    }
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={clsx(
        "border-border bg-background/85 sticky top-0 z-30 border-b backdrop-blur-xl transition-shadow duration-300",
        isScrolled && "bg-background/95 shadow-md",
      )}
    >
      <div
        className={clsx(
          "mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-5 transition-[height] duration-300 sm:px-8 lg:px-14",
          isScrolled ? "h-16" : "h-[72px]",
        )}
      >
        <Link
          href="/"
          aria-label="Bochke home"
          onClick={() => setIsMenuOpen(false)}
          className="focus-visible:outline-focus shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Logo />
        </Link>
        <nav aria-label="Main" className="mx-auto hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={DESKTOP_LINK_CLASSES}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex min-w-0 items-center gap-3 text-sm">
          <div className="hidden md:flex">{accountSlot}</div>
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="border-border-strong text-text hover:border-primary focus-visible:outline-focus flex size-10 items-center justify-center rounded-md border transition-colors focus-visible:outline-2 md:hidden"
          >
            {isMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="border-border bg-background absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto border-t md:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[1400px] flex-col px-5 pt-2 pb-8 sm:px-8">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="border-border text-text-strong hover:text-primary flex items-center gap-4 border-b py-4 text-2xl font-medium tracking-tight transition-colors"
            >
              <span aria-hidden="true" className="text-text-muted font-mono text-[10px] tracking-wider">
                {String(index + 1).padStart(2, "0")}
              </span>
              {link.label}
            </Link>
          ))}
          {/* Rendered only while open, so the page never holds two copies of the account slot. */}
          {isMenuOpen ? <div className="flex flex-wrap items-center gap-4 pt-8 text-base">{accountSlot}</div> : null}
        </nav>
      </div>
    </header>
  );
}
