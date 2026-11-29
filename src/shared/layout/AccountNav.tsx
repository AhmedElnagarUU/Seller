"use client";

import clsx from "clsx";
import { Bell, Heart, LayoutDashboard, MessageSquare, Package, Receipt, Settings, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/shared/ui/Badge";
import { TextLink } from "@/shared/ui/TextLink";

const ACCOUNT_LINKS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/account", icon: LayoutDashboard, label: "Overview" },
  { href: "/account/themes", icon: Package, label: "My themes" },
  { href: "/account/orders", icon: Receipt, label: "Orders" },
  { href: "/account/favorites", icon: Heart, label: "Favorites" },
  { href: "/account/notifications", icon: Bell, label: "Notifications" },
  { href: "/account/feedback", icon: MessageSquare, label: "Feedback" },
  { href: "/account/settings", icon: Settings, label: "Settings" },
];

const NOTIFICATIONS_HREF = "/account/notifications";

const LINK_CLASSES =
  "flex min-h-9 items-center gap-2 rounded-sm border-l-2 px-3 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

type AccountNavProps = {
  isAdmin: boolean;
  unreadNotificationCount?: number;
};

// The menu of the account pages. The current page is highlighted.
export function AccountNav({ isAdmin, unreadNotificationCount = 0 }: AccountNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="flex flex-col gap-0.5">
      <p className="text-text-muted px-3 pb-2 font-mono text-[10px] tracking-[0.18em] uppercase">Account</p>
      {ACCOUNT_LINKS.map((link) => {
        const isCurrent = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isCurrent ? "page" : undefined}
            className={clsx(
              LINK_CLASSES,
              isCurrent ? "border-primary bg-surface-active text-text font-medium" : "border-transparent text-text-muted hover:bg-surface-muted hover:text-text",
            )}
          >
            <link.icon aria-hidden="true" className="size-4 shrink-0" />
            {link.label}
            {link.href === NOTIFICATIONS_HREF && unreadNotificationCount > 0 ? (
              <>
                {" "}
                <Badge tone="primary">{unreadNotificationCount}</Badge>
              </>
            ) : null}
          </Link>
        );
      })}
      {isAdmin ? (
        <span className="border-border mt-2 flex min-h-9 items-center border-t px-3 py-2 text-sm">
          <TextLink href="/admin">Admin panel</TextLink>
        </span>
      ) : null}
    </nav>
  );
}
