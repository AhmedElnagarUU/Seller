import clsx from "clsx";

type HeadingLevel = 1 | 2 | 3;
type HeadingSize = "default" | "title" | "section" | "display" | "hero";

type HeadingProps = {
  level: HeadingLevel;
  // "display" is the big hero title; "section" is a landing-page section title;
  // "title" is the page title of a product page.
  // Wrap words in <em> to show them in the accent color.
  size?: HeadingSize;
  children: React.ReactNode;
};

const LEVEL_CLASSES: Record<HeadingLevel, string> = {
  1: "text-3xl tracking-[-0.03em] text-text-strong",
  2: "text-lg tracking-tight text-text",
  3: "text-base tracking-tight text-text",
};

const EMPHASIS_CLASSES = "[&_em]:text-primary [&_em]:font-serif [&_em]:font-normal [&_em]:italic [&_em]:tracking-[-0.02em]";
const TITLE_CLASSES = "text-3xl font-semibold tracking-tight text-text-strong sm:text-4xl";
const SECTION_CLASSES =
  "text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.045em] text-text-strong text-balance sm:text-5xl lg:text-6xl";
// Centered landing-page hero title, the largest size (reference: clamp 3.2rem to 5.95rem, line height 0.9).
const HERO_CLASSES =
  "text-[3.1rem] font-semibold leading-[0.92] tracking-[-0.05em] text-text-strong text-balance sm:text-6xl lg:text-[4.9rem] [&_em]:text-[1.035em]";
const DISPLAY_CLASSES =
  "text-[2.9rem] font-semibold leading-[0.94] tracking-[-0.045em] text-text-strong text-balance sm:text-6xl lg:text-7xl";

export function Heading({ level, size = "default", children }: HeadingProps) {
  const Tag = `h${level}` as const;
  const classes = {
    hero: HERO_CLASSES,
    display: DISPLAY_CLASSES,
    section: SECTION_CLASSES,
    title: TITLE_CLASSES,
    default: clsx("font-semibold", LEVEL_CLASSES[level]),
  }[size];
  return <Tag className={clsx("font-heading break-words", EMPHASIS_CLASSES, classes)}>{children}</Tag>;
}
