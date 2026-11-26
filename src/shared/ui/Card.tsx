import clsx from "clsx";

type CardPadding = "md" | "lg";

type CardProps = {
  children: React.ReactNode;
  padding?: CardPadding;
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-8",
};

export function Card({ children, padding = "md" }: CardProps) {
  return (
    <div className={clsx("bg-surface border-border min-w-0 rounded-lg border break-words shadow-sm", PADDING_CLASSES[padding])}>
      {children}
    </div>
  );
}
