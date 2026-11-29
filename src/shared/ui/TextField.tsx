import { useId } from "react";
import clsx from "clsx";
import { Text } from "@/shared/ui/Text";

type TextFieldProps = {
  label: string;
  name: string;
  type?: "text" | "email" | "password" | "url" | "number" | "tel" | "date";
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  hint?: string;
  errors?: string[];
  id?: string;
  step?: string;
  inputMode?: "text" | "decimal" | "numeric" | "email";
};

const INPUT_CLASSES =
  "w-full h-9 rounded-md border bg-surface-muted px-3 text-sm text-text placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function TextField({
  label,
  name,
  type = "text",
  defaultValue,
  placeholder,
  required,
  autoComplete,
  hint,
  errors = [],
  id,
  step,
  inputMode,
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorsId = `${fieldId}-errors`;
  const hasErrors = errors.length > 0;
  const describedBy = [hint ? hintId : null, hasErrors ? errorsId : null].filter(Boolean).join(" ");

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label htmlFor={fieldId} className="text-text-muted font-mono text-[11px] tracking-[0.12em] uppercase">
        {label}
      </label>
      <input
        id={fieldId}
        name={name}
        type={type}
        step={step}
        inputMode={inputMode}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={hasErrors ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={clsx(INPUT_CLASSES, hasErrors ? "border-danger" : "border-border")}
      />
      {hint ? (
        <span id={hintId}>
          <Text size="sm" tone="muted">
            {hint}
          </Text>
        </span>
      ) : null}
      {hasErrors ? (
        <div id={errorsId}>
          {errors.map((error) => (
            <Text key={error} size="sm" tone="danger">
              {error}
            </Text>
          ))}
        </div>
      ) : null}
    </div>
  );
}
