"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/shared/ui/Badge";
import { TextLink } from "@/shared/ui/TextLink";

const ACCOUNT_LINKS = [
  { href: "/account", label: "Overview" },
  { href: "/account/themes", label: "My themes" },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/favorites", label: "Favorites" },
  { href: "/account/notifications", label: "Notifications" },
  { href: "/account/feedback", label: "Feedback" },
  { href: "/account/settings", label: "Settings" },
];

const NOTIFICATIONS_HREF = "/account/notifications";

const LINK_CLASSES =
  "flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

type AccountNavProps = {
  isAdmin: boolean;
  unreadNotificationCount?: number;
};

// The menu of the account pages. The current page is highlighted.
export function AccountNav({ isAdmin, unreadNotificationCount = 0 }: AccountNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Account"
      className="border-border bg-surface flex flex-col gap-1 rounded-lg border p-2 shadow-sm"
    >
      {ACCOUNT_LINKS.map((link) => {
        const isCurrent = pathname === link.href;
        return (
          <Link
            key={link.href}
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
        <span className="flex min-h-11 items-center px-4 py-2">
          <TextLink href="/admin">Admin panel</TextLink>
        </span>
      ) : null}
    </nav>
  );
}
