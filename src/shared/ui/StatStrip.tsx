type StatItem = {
  value: string;
  label: string;
  note: string;
};

type StatStripProps = {
  items: StatItem[];
};

// Row of big facts (up to four): a large value, a mono label and one line of text. Only put true facts here.
export function StatStrip({ items }: StatStripProps) {
  return (
    <dl className="grid grid-cols-2 gap-y-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="border-border flex flex-col gap-1.5 border-l py-5 pr-4 pl-5 first:border-l-0 first:pl-0 sm:py-7 sm:pl-7 lg:pr-6 [&:nth-child(3)]:border-l-0 [&:nth-child(3)]:pl-0 lg:[&:nth-child(3)]:border-l lg:[&:nth-child(3)]:pl-7"
        >
          <dd className="font-heading text-text-strong order-1 text-4xl leading-none font-semibold tracking-[-0.05em] sm:text-5xl">
            {item.value}
          </dd>
          <dt className="text-text-strong order-2 mt-2 font-mono text-[11px] tracking-[0.12em] uppercase">
            {item.label}
          </dt>
          <dd className="text-text-muted order-3 text-sm leading-snug">{item.note}</dd>
        </div>
      ))}
    </dl>
  );
}
