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
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:items-start">
      <SidebarFrame>
        <AdminNav badges={badges} />
      </SidebarFrame>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
