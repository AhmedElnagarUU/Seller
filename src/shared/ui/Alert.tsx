import clsx from "clsx";

type AlertTone = "info" | "success" | "warning" | "danger";

type AlertProps = {
  tone: AlertTone;
  title?: string;
  children: React.ReactNode;
};

const TONE_CLASSES: Record<AlertTone, string> = {
  info: "bg-primary-soft text-text",
  success: "bg-primary-soft text-text",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export function Alert({ tone, title, children }: AlertProps) {
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";
  return (
    <div role={role} className={clsx("min-w-0 break-words rounded-lg p-4 text-sm shadow-sm", TONE_CLASSES[tone])}>
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <div>{children}</div>
    </div>
  );
}
