import type { LucideIcon } from "lucide-react";

type FeatureGridItem = {
  icon: LucideIcon;
  title: string;
  text: string;
};

type FeatureGridProps = {
  items: FeatureGridItem[];
};

// Ruled grid of numbered feature cells (1, 2 and 4 columns). Each cell: icon, title, short text.
export function FeatureGrid({ items }: FeatureGridProps) {
  return (
    <ul className="border-border grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="group border-border hover:bg-surface relative flex flex-col gap-4 border-r border-b p-6 transition-colors duration-300"
        >
          <span
            aria-hidden="true"
            className="text-text-muted absolute top-5 right-5 font-mono text-[10px] tracking-wider"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="border-border-strong bg-surface-muted text-text group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground flex size-11 items-center justify-center rounded-md border transition-colors duration-300">
            <item.icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </span>
          <h3 className="text-text-strong text-lg font-semibold tracking-tight">{item.title}</h3>
          <p className="text-text-muted text-sm leading-relaxed">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
