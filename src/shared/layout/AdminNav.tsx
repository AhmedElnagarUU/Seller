"use client";

import clsx from "clsx";
import {
  Activity,
  Bell,
  BookOpen,
  Briefcase,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ShoppingCart,
  Store,
  Tag,
  Ticket,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/shared/ui/Badge";
import { TextLink } from "@/shared/ui/TextLink";
import { WALLET_PAYMENTS_ENABLED } from "@/features/wallet-payments/wallet-payment.constants";

const ADMIN_LINKS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/themes", icon: Store, label: "Themes" },
  { href: "/admin/categories", icon: Tag, label: "Categories" },
  { href: "/admin/blog", icon: BookOpen, label: "Blog" },
  { href: "/admin/orders", icon: ShoppingCart, label: "Orders" },
  { href: "/admin/wallet-payments", icon: CreditCard, label: "Wallet payments" },
  { href: "/admin/customers", icon: Users, label: "Customers" },
  { href: "/admin/coupons", icon: Ticket, label: "Coupons" },
  { href: "/admin/notifications", icon: Bell, label: "Notifications" },
  { href: "/admin/requests", icon: Briefcase, label: "Requests" },
  { href: "/admin/feedback", icon: MessageSquare, label: "Feedback" },
  { href: "/admin/activity", icon: Activity, label: "Activity" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

const LINK_CLASSES =
  "flex min-h-9 grow items-center gap-2 rounded-sm border-l-2 px-3 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

type AdminNavProps = {
  // Number next to a menu link. The key is the `href` of the link; a count of 0 shows nothing.
  badges?: Record<string, number>;
};

// The menu of the admin pages, with the current page highlighted.
export function AdminNav({ badges = {} }: AdminNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="flex flex-col gap-0.5">
      <p className="text-text-muted px-3 pb-2 font-mono text-[10px] tracking-[0.18em] uppercase">Admin</p>
      {ADMIN_LINKS.filter((link) => WALLET_PAYMENTS_ENABLED || link.href !== "/admin/wallet-payments").map((link) => {
        const isCurrent = pathname === link.href;
        return (
          <span key={link.href} className="flex items-center gap-1">
            <Link
              href={link.href}
              aria-current={isCurrent ? "page" : undefined}
              className={clsx(
                LINK_CLASSES,
                isCurrent ? "border-primary bg-surface-active text-text font-medium" : "border-transparent text-text-muted hover:bg-surface-muted hover:text-text",
              )}
            >
              <link.icon aria-hidden="true" className="size-4 shrink-0" />
              {link.label}
            </Link>
            {(badges[link.href] ?? 0) > 0 ? <Badge tone="warning">{badges[link.href]}</Badge> : null}
          </span>
        );
      })}
      <span className="border-border mt-2 flex min-h-9 items-center border-t px-3 py-2 text-sm">
        <TextLink href="/" tone="muted">
          View store
        </TextLink>
      </span>
    </nav>
  );
}
