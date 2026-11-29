import { Check } from "lucide-react";

type CheckListProps = {
  items: string[];
  // Two columns from sm up.
  columns?: 1 | 2;
  // One centered, wrapping row (for heroes).
  row?: boolean;
};

// List with a small orange check in front of every line.
export function CheckList({ items, columns = 1, row = false }: CheckListProps) {
  return (
    <ul className={row ? "flex flex-wrap justify-center gap-x-7 gap-y-3" : columns === 2 ? "grid gap-x-10 gap-y-3.5 sm:grid-cols-2" : "flex flex-col gap-3.5"}>
      {items.map((item) => (
        <li key={item} className="text-text flex items-start gap-3 text-[15px] leading-snug">
          <span
            aria-hidden="true"
            className="bg-primary-soft text-primary mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full"
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
