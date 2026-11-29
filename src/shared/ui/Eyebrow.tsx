type EyebrowProps = {
  children: React.ReactNode;
  // Small boxed number before the label, e.g. "01".
  index?: string;
};

// Small uppercase mono label above a title, e.g. "01  The collection".
export function Eyebrow({ children, index }: EyebrowProps) {
  return (
    <p className="text-text-muted inline-flex items-center gap-2.5 font-mono text-[11px] leading-none tracking-[0.15em] uppercase">
      {index ? (
        <span className="border-border-strong text-primary inline-grid min-w-6 place-items-center rounded-sm border px-1.5 py-1 text-[10px] tracking-wider">
          {index}
        </span>
      ) : null}
      {children}
    </p>
  );
}
