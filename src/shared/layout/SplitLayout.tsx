import clsx from "clsx";

type SplitLayoutProps = {
  start: React.ReactNode;
  end: React.ReactNode;
  // Keep the start column in view while the end column scrolls (wide screens only).
  stickyStart?: boolean;
  // Give the start column less room (about 40%) than the end column.
  narrowStart?: boolean;
  // Align both columns at the top instead of centering them.
  alignStart?: boolean;
};

// Two columns on wide screens, stacked on phones.
export function SplitLayout({
  start,
  end,
  stickyStart = false,
  narrowStart = false,
  alignStart = false,
}: SplitLayoutProps) {
  return (
    <div
      className={clsx(
        "grid items-center gap-12 lg:gap-16",
        narrowStart ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : "lg:grid-cols-2",
        (stickyStart || alignStart) && "lg:items-start",
      )}
    >
      <div className={clsx("min-w-0", stickyStart && "lg:sticky lg:top-28")}>{start}</div>
      <div className="min-w-0">{end}</div>
    </div>
  );
}
