type MarqueeProps = {
  items: string[];
};

// A slow, endless strip of short labels. It stands still for visitors who prefer reduced motion,
// and stops while the mouse is over it. The copy is hidden from screen readers.
export function Marquee({ items }: MarqueeProps) {
  if (items.length === 0) return null;
  return (
    <div className="group border-border bg-surface overflow-hidden border-y" aria-label={items.join(", ")} role="img">
      <div className="animate-marquee flex w-max items-center gap-7 py-3.5 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden="true"
            className="text-text-muted flex items-center gap-7 font-mono text-[11px] tracking-[0.16em] whitespace-nowrap uppercase"
          >
            {item}
            <span className="text-primary text-[9px]">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
