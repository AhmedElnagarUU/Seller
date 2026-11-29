type MeasureWidth = "prose" | "form";

type MeasureProps = {
  width?: MeasureWidth;
  children: React.ReactNode;
};

const WIDTH_CLASSES: Record<MeasureWidth, string> = {
  prose: "max-w-3xl",
  form: "max-w-xl",
};

// Centers a column of readable width (long text or a single form) inside a Section.
export function Measure({ width = "prose", children }: MeasureProps) {
  return <div className={`mx-auto w-full min-w-0 ${WIDTH_CLASSES[width]}`}>{children}</div>;
}
