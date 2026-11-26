import { TextLink } from "@/shared/ui/TextLink";

type StoreHeaderProps = {
  accountSlot: React.ReactNode;
};

export function StoreHeader({ accountSlot }: StoreHeaderProps) {
  return (
    <header className="border-border bg-surface border-b">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 sm:px-6 sm:py-5">
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
          <span className="font-heading text-xl font-semibold whitespace-nowrap tracking-tight">
            <TextLink href="/">Theme Store</TextLink>
          </span>
          <TextLink href="/themes" tone="muted">
            Themes
          </TextLink>
          <TextLink href="/blog" tone="muted">
            Blog
          </TextLink>
        </nav>
        <div className="min-w-0">{accountSlot}</div>
      </div>
    </header>
  );
}
