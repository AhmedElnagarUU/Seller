"use client";

import { useId, useState } from "react";

type PillTab = {
  label: string;
  content: React.ReactNode;
};

type PillTabsProps = {
  tabs: PillTab[];
};

// Filter-style tabs (role=tablist), left aligned. Arrow keys, Home and End move between tabs.
export function PillTabs({ tabs }: PillTabsProps) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = tabs.length - 1;

  function focusTab(index: number) {
    setActiveIndex(index);
    document.getElementById(`${baseId}-tab-${index}`)?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") focusTab(activeIndex === lastIndex ? 0 : activeIndex + 1);
    else if (event.key === "ArrowLeft") focusTab(activeIndex === 0 ? lastIndex : activeIndex - 1);
    else if (event.key === "Home") focusTab(0);
    else if (event.key === "End") focusTab(lastIndex);
    else return;
    event.preventDefault();
  }

  return (
    <div className="flex flex-col gap-8">
      <div
        role="tablist"
        aria-label="Theme sections"
        onKeyDown={handleKeyDown}
        className="border-border flex max-w-full flex-wrap gap-2 border-b pb-5"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${baseId}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`${baseId}-panel-${index}`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            className={`focus-visible:outline-focus rounded-button border px-4 py-2 font-mono text-xs tracking-[0.1em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              index === activeIndex
                ? "border-primary bg-primary-soft text-primary"
                : "border-border-strong text-text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          id={`${baseId}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${index}`}
          hidden={index !== activeIndex}
          className="w-full"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
