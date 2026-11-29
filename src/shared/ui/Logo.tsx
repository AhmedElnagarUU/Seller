import clsx from "clsx";

type LogoSize = "sm" | "md" | "lg";

type LogoProps = {
  size?: LogoSize;
};

const SIZE_CLASSES: Record<LogoSize, string> = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-3xl",
};

// Wordmark BOCHKE: thin, wide-spaced capitals. Screen readers read it as "Bochke".
export function Logo({ size = "md" }: LogoProps) {
  return (
    <span
      aria-label="Bochke"
      role="img"
      className={clsx(
        "text-brand-light inline-block leading-none font-light tracking-[0.32em] uppercase",
        SIZE_CLASSES[size],
      )}
    >
      <span aria-hidden="true">BOCHKE</span>
    </span>
  );
}
