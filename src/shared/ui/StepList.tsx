type StepListProps = {
  steps: string[];
};

// Numbered steps, each with a round number badge. The browser also announces the order (ordered list).
export function StepList({ steps }: StepListProps) {
  return (
    <ol className="flex flex-col gap-3">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="bg-primary-soft text-primary flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium"
          >
            {index + 1}
          </span>
          <span className="text-text text-sm">{step}</span>
        </li>
      ))}
    </ol>
  );
}
