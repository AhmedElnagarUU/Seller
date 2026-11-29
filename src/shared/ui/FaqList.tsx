import { Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  items: FaqItem[];
};

// Accordion built on <details>: works without JavaScript, and opening one closes the others.
export function FaqList({ items }: FaqListProps) {
  return (
    <div className="border-border border-t">
      {items.map((item, index) => (
        <details key={item.question} name="faq" className="group border-border border-b">
          <summary className="focus-visible:outline-focus flex cursor-pointer list-none items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="text-text-muted w-7 shrink-0 font-mono text-[11px] tracking-wider">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-text-strong group-hover:text-primary min-w-0 flex-1 text-base font-medium tracking-tight transition-colors sm:text-lg">
              {item.question}
            </span>
            <Plus
              aria-hidden="true"
              className="text-text-muted group-open:text-primary size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="text-text-muted max-w-2xl pb-6 pl-11 leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
