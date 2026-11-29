import { Eyebrow } from "@/shared/ui/Eyebrow";

type CenteredShellProps = {
  eyebrow: string;
  children: React.ReactNode;
};

// A single narrow column under a small label, with an orange glow behind. Used by checkout pages.
export function CenteredShell({ eyebrow, children }: CenteredShellProps) {
  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-primary/15 absolute -top-40 left-1/2 -z-10 size-[30rem] -translate-x-1/2 rounded-full blur-[120px]"
      />
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-5 py-12 sm:py-16 lg:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        {children}
      </div>
    </div>
  );
}
