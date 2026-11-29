import clsx from "clsx";

type CardPadding = "md" | "lg";

type CardProps = {
  children: React.ReactNode;
  padding?: CardPadding;
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  md: "p-4",
  lg: "p-5",
};

export function Card({ children, padding = "md" }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-surface border-border hover:border-border-strong min-w-0 rounded-md border break-words transition-colors",
        PADDING_CLASSES[padding],
      )}
    >
      {children}
    </div>
  );
}
