import clsx from "clsx";

type SectionTone = "default" | "raised" | "deep";

type SectionProps = {
  tone?: SectionTone;
  // Anchor for links such as /#faq.
  id?: string;
  // Remove the thin line above the section.
  noBorder?: boolean;
  // Less vertical space (for thin bands such as a stat strip).
  compact?: boolean;
  children: React.ReactNode;
};

const TONE_CLASSES: Record<SectionTone, string> = {
  default: "bg-background",
  raised: "bg-surface",
  deep: "bg-background",
};

// A full-width landing-page band with the reference spacing (72px on phones, up to 124px on wide screens).
export function Section({ tone = "default", id, noBorder = false, compact = false, children }: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "scroll-mt-20",
        compact ? "py-8 lg:py-10" : "py-[72px] lg:py-[110px] xl:py-[124px]",
        TONE_CLASSES[tone],
        !noBorder && "border-border border-t",
      )}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">{children}</div>
    </section>
  );
}
