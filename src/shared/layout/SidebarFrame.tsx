"use client";

import clsx from "clsx";
import { ChevronsLeft, ChevronsRight, Menu } from "lucide-react";
import { useId, useState, type KeyboardEvent, type MouseEvent } from "react";
import { buttonClasses } from "@/shared/ui/buttonClasses";

type SidebarFrameProps = {
  children: React.ReactNode;
};

const TOGGLE_CLASSES = buttonClasses({ variant: "secondary", size: "md", fullWidth: false });
const DESKTOP_TOGGLE_CLASSES =
  "inline-flex items-center justify-center rounded-button bg-transparent px-3.5 py-2 text-sm font-semibold text-highlight transition-colors hover:text-highlight-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

// Collapsible side menu, used by the account and admin pages.
// Desktop (lg and up): a full-height panel on the left that can be hidden. Smaller screens: a "Menu" button opens the links as a panel above the page.
export function SidebarFrame({ children }: SidebarFrameProps) {
  const panelId = useId();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopOpen, setIsDesktopOpen] = useState(true);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") setIsMobileOpen(false);
  }

  // A click on a link navigates to another page, so the menu on small screens closes.
  function handlePanelClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("a")) setIsMobileOpen(false);
  }

  return (
    <div
      onKeyDown={handleKeyDown}
      className={clsx(
        "lg:border-border lg:bg-background flex w-full flex-col gap-3 p-4 pb-0 lg:h-full lg:shrink-0 lg:overflow-y-auto lg:border-r lg:p-4",
        isDesktopOpen ? "lg:w-64" : "lg:w-auto",
      )}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-expanded={isMobileOpen}
          aria-controls={panelId}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={clsx(TOGGLE_CLASSES, "lg:hidden")}
        >
          <Menu aria-hidden="true" className="size-4" />
          Menu
        </button>
        <button
          type="button"
          aria-expanded={isDesktopOpen}
          aria-controls={panelId}
          aria-label={isDesktopOpen ? "Hide menu" : "Show menu"}
          onClick={() => setIsDesktopOpen(!isDesktopOpen)}
          className={clsx(DESKTOP_TOGGLE_CLASSES, "max-lg:hidden")}
        >
          {isDesktopOpen ? (
            <ChevronsLeft aria-hidden="true" className="size-5" />
          ) : (
            <ChevronsRight aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>
      <div
        id={panelId}
        onClick={handlePanelClick}
        className={clsx(
          "border-border bg-surface flex flex-col rounded-md border p-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0",
          isMobileOpen ? null : "max-lg:hidden",
          isDesktopOpen ? null : "lg:hidden",
        )}
      >
        {children}
      </div>
    </div>
  );
}
