import clsx from "clsx";

type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";

type BadgeProps = {
  tone?: BadgeTone;
  children: React.ReactNode;
};

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-surface-muted text-text-muted",
  primary: "bg-primary-soft text-accent",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export function Badge({ tone = "neutral", children }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-sm border border-current/25 px-2 py-0.5 font-mono text-[11px] tracking-[0.06em] uppercase whitespace-nowrap",
        TONE_CLASSES[tone],
      )}
    >
      {children}
    </span>
  );
}
