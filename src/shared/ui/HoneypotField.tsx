type HoneypotFieldProps = {
  name: string;
};

// A spam trap: visually hidden, skipped by keyboard and screen readers, so only bots fill it in.
export function HoneypotField({ name }: HoneypotFieldProps) {
  return (
    <div aria-hidden="true" className="sr-only">
      <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
