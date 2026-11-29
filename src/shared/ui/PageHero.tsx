import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Heading } from "@/shared/ui/Heading";

type PageHeroTitleSize = "section" | "title";

type PageHeroProps = {
  eyebrow: string;
  // The h1. Wrap accent words in <em>.
  title: React.ReactNode;
  // "title" is smaller, for long product names.
  titleSize?: PageHeroTitleSize;
  // Short text under the title, tags and other small facts.
  children?: React.ReactNode;
  // Buttons under the text.
  actions?: React.ReactNode;
};

// Header band of an inner page: eyebrow, big title, short text and buttons, with a soft orange glow behind.
export function PageHero({ eyebrow, title, titleSize = "section", children, actions }: PageHeroProps) {
  return (
    <section className="border-border relative isolate overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="bg-primary/15 absolute -top-48 -right-32 -z-10 size-[30rem] rounded-full blur-[120px]"
      />
      <div className="mx-auto w-full max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
        <div className="flex max-w-3xl min-w-0 flex-col items-start gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading level={1} size={titleSize}>
            {title}
          </Heading>
          {children ? (
            <div className="text-text-muted flex max-w-2xl min-w-0 flex-col items-start gap-4 text-base leading-relaxed sm:text-lg">
              {children}
            </div>
          ) : null}
          {actions ? <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
