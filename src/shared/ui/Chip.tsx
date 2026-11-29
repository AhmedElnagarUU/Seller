import Link from "next/link";

type ChipProps = {
  children: React.ReactNode;
  href?: string;
};

const CHIP_CLASSES =
  "border-border-strong text-text-muted inline-block rounded-button border px-3.5 py-1.5 text-sm transition-colors";
const LINK_CLASSES =
  "hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

// Small bordered tag; becomes a link when href is given.
export function Chip({ children, href }: ChipProps) {
  if (!href) return <span className={CHIP_CLASSES}>{children}</span>;
  return (
    <Link href={href} className={`${CHIP_CLASSES} ${LINK_CLASSES}`}>
      {children}
    </Link>
  );
}
