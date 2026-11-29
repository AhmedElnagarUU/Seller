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
    <div
      data-surface="dashboard"
      className="bg-background text-text flex w-full flex-col lg:h-[calc(100dvh-4rem)] lg:flex-row lg:items-stretch lg:overflow-hidden"
    >
      <SidebarFrame>
        <AccountNav isAdmin={isAdmin} unreadNotificationCount={unreadNotificationCount} />
      </SidebarFrame>
      <div className="min-w-0 flex-1 p-4 lg:overflow-y-auto lg:p-6">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </div>
    </div>
  );
}
