import { CheckList } from "@/shared/ui/CheckList";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Heading } from "@/shared/ui/Heading";

type WhatYouGetProps = {
  badge: string;
  // The h3. Wrap accent words in <em>.
  title: React.ReactNode;
  text: string;
  items: string[];
  // The button (or buttons) at the bottom of the left column.
  children: React.ReactNode;
};

// Large panel with an orange glow: the offer on the left, a checklist of what is included on the right.
export function WhatYouGet({ badge, title, text, items, children }: WhatYouGetProps) {
  return (
    <div className="border-primary/40 from-primary-soft to-surface relative grid gap-10 overflow-hidden rounded-lg border bg-linear-to-br p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
      <div className="flex min-w-0 flex-col items-start gap-6">
        <Eyebrow>{badge}</Eyebrow>
        <Heading level={3} size="title">
          {title}
        </Heading>
        <p className="text-text-muted max-w-md leading-relaxed">{text}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">{children}</div>
      </div>
      <div className="bg-background/60 border-border min-w-0 self-center rounded-md border p-6 sm:p-8">
        <CheckList items={items} />
      </div>
    </div>
  );
}
