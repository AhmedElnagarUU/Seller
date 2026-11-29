// A translucent bar that sticks under the store header (64px) while the page scrolls. Shown from md up.
export function StickyBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface/90 border-border sticky top-16 z-20 hidden border-b backdrop-blur-md md:block">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-8 py-3 lg:px-14">
        {children}
      </div>
    </div>
  );
}
