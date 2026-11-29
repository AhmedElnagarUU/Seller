type SectionTitleProps = {
  children: React.ReactNode;
  subtitle?: string;
};

// Big centered section heading (h2) with an optional muted subtitle.
export function SectionTitle({ children, subtitle }: SectionTitleProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 className="font-heading text-text-strong text-3xl font-semibold tracking-[-0.035em] break-words sm:text-5xl">
        {children}
      </h2>
      {subtitle ? <p className="text-text-muted">{subtitle}</p> : null}
    </div>
  );
}
