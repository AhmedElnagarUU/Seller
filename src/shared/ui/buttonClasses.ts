import clsx from "clsx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "inverse" | "overlay";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonClassesInput = {
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth: boolean;
};

const BASE_CLASSES =
  "group inline-flex max-w-full items-center justify-center gap-2 text-center rounded-button font-medium tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-invert text-invert-foreground hover:bg-primary hover:text-primary-foreground",
  secondary: "border border-border-strong bg-transparent text-text hover:border-primary hover:text-primary",
  ghost: "bg-transparent text-text hover:bg-surface-muted",
  danger: "border border-danger bg-danger-soft text-danger hover:opacity-90",
  inverse: "bg-primary text-primary-foreground hover:bg-primary-hover",
  // Translucent pill that sits on top of an image.
  overlay: "border border-border-strong bg-background/70 text-text-strong backdrop-blur-md hover:bg-background/90",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-2.5 py-1.5 text-sm",
  md: "px-3.5 py-2 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export function buttonClasses({ variant, size, fullWidth }: ButtonClassesInput): string {
  return clsx(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && "w-full");
}
