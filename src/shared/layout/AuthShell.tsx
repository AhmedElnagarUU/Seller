import { Eyebrow } from "@/shared/ui/Eyebrow";
import { CheckList } from "@/shared/ui/CheckList";

type AuthShellProps = {
  eyebrow: string;
  // A short line (not a heading) on the left. Wrap accent words in <em>. The page title stays inside the form card.
  headline: React.ReactNode;
  points: string[];
  children: React.ReactNode;
};

// Sign-in pages: a short pitch on the left (wide screens only) and the form card on the right.
export function AuthShell({ eyebrow, headline, points, children }: AuthShellProps) {
  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-primary/15 absolute -top-40 -left-32 -z-10 size-[30rem] rounded-full blur-[120px]"
      />
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-16 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:px-14 lg:py-24">
        <div className="hidden min-w-0 flex-col items-start gap-6 lg:flex">
          <Eyebrow>{eyebrow}</Eyebrow>
          <p className="font-heading text-text-strong [&_em]:text-primary text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance [&_em]:font-normal [&_em]:italic">
            {headline}
          </p>
          <div className="pt-2">
            <CheckList items={points} />
          </div>
        </div>
        <div className="mx-auto w-full max-w-md min-w-0 lg:max-w-none">{children}</div>
      </div>
    </div>
  );
}
