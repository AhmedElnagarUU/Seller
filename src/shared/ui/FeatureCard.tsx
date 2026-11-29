import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon?: LucideIcon;
  title: string;
  children: React.ReactNode;
};

// Card with an optional icon in a small box, a title and a short muted text.
export function FeatureCard({ icon: Icon, title, children }: FeatureCardProps) {
  return (
    <div className="bg-surface border-border hover:border-border-strong flex min-w-0 flex-col gap-3 rounded-lg border p-6 transition-colors">
      {Icon ? (
        <span className="bg-primary-soft text-primary flex size-10 items-center justify-center rounded-md">
          <Icon aria-hidden="true" className="size-5" />
        </span>
      ) : null}
      <h3 className="text-text-strong font-semibold tracking-tight">{title}</h3>
      <p className="text-text-muted text-sm leading-relaxed">{children}</p>
    </div>
  );
}
