import { Heading } from "@/shared/ui/Heading";

type CtaBandProps = {
  // The h2. Wrap accent words in <em>.
  title: React.ReactNode;
  text: string;
  // The buttons.
  children: React.ReactNode;
};

// Big closing call to action with an orange glow in the corner.
export function CtaBand({ title, text, children }: CtaBandProps) {
  return (
    <div className="border-border bg-surface relative isolate overflow-hidden rounded-lg border px-6 py-14 sm:px-12 sm:py-20 lg:px-20">
      <div
        aria-hidden="true"
        className="bg-primary/25 absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full blur-[110px]"
      />
      <div className="flex max-w-2xl flex-col items-start gap-6">
        <Heading level={2} size="section">
          {title}
        </Heading>
        <p className="text-text-muted max-w-lg text-lg leading-relaxed">{text}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">{children}</div>
      </div>
    </div>
  );
}
