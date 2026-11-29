import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/shared/ui/buttonClasses";

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: LucideIcon;
  // Icon after the text (usually an arrow); it slides a little on hover.
  trailingIcon?: LucideIcon;
  children: React.ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon: Icon,
  trailingIcon: TrailingIcon,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClasses({ variant, size, fullWidth })}>
      {Icon ? <Icon aria-hidden="true" className="size-4" /> : null}
      {children}
      {TrailingIcon ? (
        <TrailingIcon
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </Link>
  );
}
