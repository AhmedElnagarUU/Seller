import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/shared/ui/buttonClasses";

type ButtonAnchorProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
  rel?: string;
  target?: "_blank";
};

// A link that opens in a new tab always gets noopener and noreferrer, so the new page cannot reach this window.
function relFor(target: "_blank" | undefined, rel: string | undefined): string | undefined {
  if (target !== "_blank") return rel;
  const parts = new Set(["noopener", "noreferrer", ...(rel ? rel.split(" ").filter(Boolean) : [])]);
  return Array.from(parts).join(" ");
}

export function ButtonAnchor({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  children,
  rel,
  target,
}: ButtonAnchorProps) {
  return (
    <a href={href} rel={relFor(target, rel)} target={target} className={buttonClasses({ variant, size, fullWidth })}>
      {children}
    </a>
  );
}
