import { AdminNav } from "@/shared/layout/AdminNav";
import { SidebarFrame } from "@/shared/layout/SidebarFrame";

type AdminShellProps = {
  // Number next to a menu link. The key is the `href` of the link; a count of 0 shows nothing.
  badges?: Record<string, number>;
  children: React.ReactNode;
};

// Frame of every admin page: the collapsible menu on the left (a button on top on small screens) and the page next to it.
export function AdminShell({ badges = {}, children }: AdminShellProps) {
  return (
    <div
      data-surface="dashboard"
      className="bg-background text-text flex w-full flex-col lg:h-[calc(100dvh-4rem)] lg:flex-row lg:items-stretch lg:overflow-hidden"
    >
      <SidebarFrame>
        <AdminNav badges={badges} />
      </SidebarFrame>
      <div className="min-w-0 flex-1 p-4 lg:overflow-y-auto lg:p-6">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </div>
    </div>
  );
}
