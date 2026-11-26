import Markdown, { type Components } from "react-markdown";

type MarkdownTextProps = {
  children: string;
};

// Headings start at level 3 because the page already has an h1 and h2 sections. Raw HTML is not rendered.
const COMPONENTS: Components = {
  h1: ({ children }) => <h3 className="font-heading text-text text-xl font-semibold tracking-tight">{children}</h3>,
  h2: ({ children }) => <h3 className="font-heading text-text text-lg font-semibold tracking-tight">{children}</h3>,
  h3: ({ children }) => <h4 className="font-heading text-text text-base font-semibold">{children}</h4>,
  p: ({ children }) => <p className="text-text text-base break-words">{children}</p>,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="text-text w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-border border px-3 py-2 font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-border border px-3 py-2 align-top">{children}</td>,
  ul: ({ children }) => <ul className="text-text list-disc space-y-1 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="text-text list-decimal space-y-1 pl-6">{children}</ol>,
  a: ({ href, children }) => (
    <a href={href} rel="noopener noreferrer" className="text-primary hover:text-primary-hover underline-offset-4 hover:underline">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="bg-surface-muted rounded-sm px-1 font-mono text-sm break-words">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="bg-surface-muted border-border overflow-x-auto rounded-lg border p-3 font-mono text-sm">{children}</pre>
  ),
};

export function MarkdownText({ children }: MarkdownTextProps) {
  return (
    <div className="flex flex-col gap-4">
      <Markdown components={COMPONENTS}>{children}</Markdown>
    </div>
  );
}
