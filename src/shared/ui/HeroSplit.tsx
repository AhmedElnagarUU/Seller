import { Eyebrow } from "@/shared/ui/Eyebrow";

type HeroSplitProps = {
  eyebrow: string;
  // Title, text, buttons and small facts, in the left column.
  children: React.ReactNode;
  // Right column (usually a HeroStage). Without it the text uses the full width.
  visual?: React.ReactNode;
  // Short facts under the buttons, separated by a thin line.
  footer?: React.ReactNode;
};

// Landing-page hero: text on the left, a visual on the right, a soft orange glow behind.
export function HeroSplit({ eyebrow, children, visual, footer }: HeroSplitProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-primary/15 absolute -top-40 -right-40 -z-10 size-[34rem] rounded-full blur-[120px]"
      />
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:px-14 lg:pt-16 lg:pb-24">
        <div className="border-border mb-10 flex items-center gap-3 border-b pb-4 sm:mb-14">
          <span
            aria-hidden="true"
            className="bg-primary size-1.5 animate-pulse rounded-full motion-reduce:animate-none"
          />
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,0.97fr)] lg:gap-14">
          <div className="flex min-w-0 flex-col items-start gap-7">
            {children}
            {footer ? <div className="border-border w-full max-w-xl border-t pt-6">{footer}</div> : null}
          </div>
          {visual ? <div className="min-w-0">{visual}</div> : null}
        </div>
      </div>
    </section>
  );
}
