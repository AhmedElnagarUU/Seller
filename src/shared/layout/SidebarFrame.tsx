"use client";

import clsx from "clsx";
import { useId, useState, type KeyboardEvent, type MouseEvent } from "react";
import { buttonClasses } from "@/shared/ui/buttonClasses";

type SidebarFrameProps = {
  children: React.ReactNode;
};

const TOGGLE_CLASSES = buttonClasses({ variant: "secondary", size: "md", fullWidth: false });

// Collapsible side menu, used by the account and admin pages.
// Desktop (lg and up): a column on the left that can be hidden. Smaller screens: a "Menu" button opens the links as a panel above the page.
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
        "flex w-full flex-col gap-3 lg:sticky lg:top-6 lg:shrink-0 lg:self-start",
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
          Menu
        </button>
        <button
          type="button"
          aria-expanded={isDesktopOpen}
          aria-controls={panelId}
          onClick={() => setIsDesktopOpen(!isDesktopOpen)}
          className={clsx(TOGGLE_CLASSES, "max-lg:hidden")}
        >
          {isDesktopOpen ? "Hide menu" : "Show menu"}
        </button>
      </div>
      <div
        id={panelId}
        onClick={handlePanelClick}
        className={clsx(
          "flex flex-col",
          isMobileOpen ? null : "max-lg:hidden",
          isDesktopOpen ? null : "lg:hidden",
        )}
      >
        {children}
      </div>
    </div>
  );
}
