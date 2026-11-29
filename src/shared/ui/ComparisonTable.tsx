type ComparisonTableProps = {
  // Name of the thing described in each row (the first column), for screen readers.
  rowHeading: string;
  // Column titles. The first column is highlighted (it is "us").
  columns: string[];
  rows: { label: string; values: string[] }[];
};

// Plain comparison table. The first value column is highlighted. It scrolls sideways on small screens.
export function ComparisonTable({ rowHeading, columns, rows }: ComparisonTableProps) {
  return (
    <div className="border-border bg-surface overflow-x-auto rounded-lg border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-border border-b">
            <th scope="col" className="text-text-muted px-5 py-4 font-mono text-[11px] tracking-[0.12em] uppercase">
              {rowHeading}
            </th>
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={
                  index === 0
                    ? "bg-primary-soft text-primary px-5 py-4 font-mono text-[11px] tracking-[0.12em] uppercase"
                    : "text-text-strong px-5 py-4 font-mono text-[11px] tracking-[0.12em] uppercase"
                }
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-border divide-y">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="text-text-strong px-5 py-4 align-top font-medium">
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td
                  key={`${row.label}-${columns[index]}`}
                  className={
                    index === 0
                      ? "bg-primary-soft text-text-strong px-5 py-4 align-top"
                      : "text-text-muted px-5 py-4 align-top"
                  }
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
