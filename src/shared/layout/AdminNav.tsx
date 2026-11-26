"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/shared/ui/Badge";
import { TextLink } from "@/shared/ui/TextLink";

const ADMIN_LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/themes", label: "Themes" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/wallet-payments", label: "Wallet payments" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/coupons", label: "Coupons" },
  { href: "/admin/notifications", label: "Notifications" },
  { href: "/admin/feedback", label: "Feedback" },
  { href: "/admin/activity", label: "Activity" },
  { href: "/admin/settings", label: "Settings" },
];

const LINK_CLASSES =
  "flex min-h-11 grow items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

type AdminNavProps = {
  // Number next to a menu link. The key is the `href` of the link; a count of 0 shows nothing.
  badges?: Record<string, number>;
};

// The menu of the admin pages, with the current page highlighted.
export function AdminNav({ badges = {} }: AdminNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Admin"
      className="border-border bg-surface flex flex-col gap-1 rounded-lg border p-2 shadow-sm"
    >
      {ADMIN_LINKS.map((link) => {
        const isCurrent = pathname === link.href;
        return (
          <span key={link.href} className="flex items-center gap-1">
            <Link
              href={link.href}
              aria-current={isCurrent ? "page" : undefined}
              className={clsx(
                LINK_CLASSES,
                isCurrent
                  ? "bg-primary text-primary-foreground font-medium shadow-sm"
                  : "text-text-muted hover:bg-primary-soft hover:text-text",
              )}
            >
              {link.label}
            </Link>
            {(badges[link.href] ?? 0) > 0 ? <Badge tone="warning">{badges[link.href]}</Badge> : null}
          </span>
        );
      })}
      <span className="flex min-h-11 items-center px-4 py-2">
        <TextLink href="/" tone="muted">
          View store
        </TextLink>
      </span>
    </nav>
  );
}
