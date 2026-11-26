import clsx from "clsx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

type ButtonClassesInput = {
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth: boolean;
};

const BASE_CLASSES =
  "inline-flex max-w-full items-center justify-center text-center rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover",
  secondary: "border-border-strong bg-surface text-text hover:bg-primary-soft border",
  ghost: "text-text hover:bg-primary-soft bg-transparent",
  danger: "bg-danger text-primary-foreground shadow-sm hover:opacity-90",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-base sm:px-6",
};

export function buttonClasses({ variant, size, fullWidth }: ButtonClassesInput): string {
  return clsx(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && "w-full");
}
