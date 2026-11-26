import { AccountNav } from "@/shared/layout/AccountNav";
import { SidebarFrame } from "@/shared/layout/SidebarFrame";

type AccountShellProps = {
  isAdmin: boolean;
  unreadNotificationCount?: number;
  children: React.ReactNode;
};

// Frame of every account page: the collapsible menu on the left (a button on top on small screens) and the page next to it.
export function AccountShell({ isAdmin, unreadNotificationCount, children }: AccountShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:items-start">
      <SidebarFrame>
        <AccountNav isAdmin={isAdmin} unreadNotificationCount={unreadNotificationCount} />
      </SidebarFrame>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
