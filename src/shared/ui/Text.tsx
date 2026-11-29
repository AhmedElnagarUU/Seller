import clsx from "clsx";

// "label" is a small uppercase mono caption; "stat" is a big number for dashboard tiles.
type TextSize = "sm" | "md" | "lg" | "label" | "stat";
type TextTone = "default" | "muted" | "danger" | "success";
type TextWeight = "normal" | "bold";

type TextProps = {
  as?: "p" | "span";
  size?: TextSize;
  tone?: TextTone;
  weight?: TextWeight;
  // Keeps the line breaks of the text (customer messages and replies).
  preserveLines?: boolean;
  children: React.ReactNode;
};

const SIZE_CLASSES: Record<TextSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  label: "font-mono text-[11px] tracking-[0.12em] uppercase",
  stat: "font-heading text-3xl tracking-tight",
};

const TONE_CLASSES: Record<TextTone, string> = {
  default: "text-text",
  muted: "text-text-muted",
  danger: "text-danger",
  success: "text-success",
};

const WEIGHT_CLASSES: Record<TextWeight, string> = {
  normal: "font-normal",
  bold: "font-semibold",
};

export function Text({
  as: Tag = "p",
  size = "md",
  tone = "default",
  weight = "normal",
  preserveLines = false,
  children,
}: TextProps) {
  return (
    <Tag
      className={clsx(
        "break-words",
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        WEIGHT_CLASSES[weight],
        preserveLines && "whitespace-pre-wrap",
      )}
    >
      {children}
    </Tag>
  );
}
