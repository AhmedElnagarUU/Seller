import clsx from "clsx";

type AlertTone = "info" | "success" | "warning" | "danger";

type AlertProps = {
  tone: AlertTone;
  title?: string;
  children: React.ReactNode;
};

const TONE_CLASSES: Record<AlertTone, string> = {
  info: "border-border-strong bg-primary-soft text-text",
  success: "border-border-strong bg-success-soft text-success",
  warning: "border-border-strong bg-warning-soft text-warning",
  danger: "border-border-strong bg-danger-soft text-danger",
};

export function Alert({ tone, title, children }: AlertProps) {
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";
  return (
    <div role={role} className={clsx("min-w-0 rounded-md border border-l-2 p-4 text-sm break-words", TONE_CLASSES[tone])}>
      {title ? <p className="mb-1 font-mono text-xs tracking-[0.1em] uppercase">{title}</p> : null}
      <div>{children}</div>
    </div>
  );
}
