import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Heading } from "@/shared/ui/Heading";

type SectionHeadProps = {
  eyebrow: string;
  index?: string;
  // The h2. Wrap the accent words in <em>.
  title: React.ReactNode;
  // Optional text (and link) on the right of the title on wide screens.
  children?: React.ReactNode;
};

// Landing-page section header: eyebrow and big title on the left, short text on the right.
export function SectionHead({ eyebrow, index, title, children }: SectionHeadProps) {
  return (
    <div className="mb-10 grid items-end gap-6 sm:mb-12 lg:mb-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
      <div className="flex min-w-0 flex-col gap-4">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <Heading level={2} size="section">
          {title}
        </Heading>
      </div>
      {children ? (
        <div className="text-text-muted flex max-w-md min-w-0 flex-col items-start gap-4 text-[15px] leading-relaxed lg:justify-self-end">
          {children}
        </div>
      ) : null}
    </div>
  );
}
