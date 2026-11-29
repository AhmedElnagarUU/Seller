type NumberedStep = {
  title: string;
  text: string;
};

type NumberedStepsProps = {
  steps: NumberedStep[];
};

// Ordered steps with a big mono number, a title and a short text, separated by thin lines.
export function NumberedSteps({ steps }: NumberedStepsProps) {
  return (
    <ol className="border-border flex flex-col border-t">
      {steps.map((step, index) => (
        <li key={step.title} className="border-border flex gap-5 border-b py-5">
          <span aria-hidden="true" className="text-primary w-8 shrink-0 pt-0.5 font-mono text-sm tracking-wider">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex min-w-0 flex-col gap-1.5">
            <h3 className="text-text-strong text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="text-text-muted text-sm leading-relaxed">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
