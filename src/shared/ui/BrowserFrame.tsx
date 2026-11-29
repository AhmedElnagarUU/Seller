import Image from "next/image";

type BrowserFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  // Text in the address bar, e.g. the theme name.
  label: string;
  priority?: boolean;
};

// A theme image (1376 x 768, shown as 43:24) inside a small browser window with three dots and a label.
export function BrowserFrame({ src, alt, sizes, label, priority = false }: BrowserFrameProps) {
  return (
    <div className="bg-surface border-border-strong overflow-hidden rounded-lg border shadow-md">
      <div className="border-border bg-surface-muted flex items-center gap-3 border-b px-3 py-2">
        <span aria-hidden="true" className="flex shrink-0 gap-1">
          <span className="bg-border-strong size-1.5 rounded-full" />
          <span className="bg-border-strong size-1.5 rounded-full" />
          <span className="bg-border-strong size-1.5 rounded-full" />
        </span>
        <span className="text-text-muted min-w-0 truncate font-mono text-[10px] tracking-wider uppercase">{label}</span>
      </div>
      <div className="bg-surface-muted relative aspect-[43/24] w-full">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}
