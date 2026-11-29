type SpecGridItem = {
  label: string;
  value: string;
};

type SpecGridProps = {
  items: SpecGridItem[];
};

// Small ruled table of facts: a mono label and a value on each row.
export function SpecGrid({ items }: SpecGridProps) {
  return (
    <dl className="border-border bg-surface divide-border divide-y overflow-hidden rounded-lg border">
      {items.map((item) => (
        <div key={item.label} className="flex items-center justify-between gap-4 px-5 py-4">
          <dt className="text-text-muted font-mono text-[11px] tracking-[0.12em] uppercase">{item.label}</dt>
          <dd className="text-text-strong text-right text-sm font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
