import { Eyebrow } from "@/shared/ui/Eyebrow";

type HeroBlueprintProps = {
  eyebrow: string;
  // Short line on the right of the top row, e.g. "Independent seller · Pay once".
  meta: string;
  // Eyebrow-free content: title, text, buttons, facts. It is centered.
  children: React.ReactNode;
};

const BLOCK = "bg-surface-active rounded-sm";
const LINE = "bg-border-strong/40 h-1 rounded-full";

function WireCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-border bg-surface/90 shadow-lift overflow-hidden rounded-md border">
      <div className="border-border flex items-center gap-1 border-b px-2.5 py-2">
        <span className="bg-border-strong/60 size-1.5 rounded-full" />
        <span className="bg-border-strong/60 size-1.5 rounded-full" />
        <span className="bg-border-strong/60 size-1.5 rounded-full" />
        <span className="bg-surface-muted ml-2 h-2 flex-1 rounded-full" />
      </div>
      <div className="flex flex-col gap-2 p-2.5">{children}</div>
    </div>
  );
}

function BlogLayout() {
  return (
    <WireCard>
      <div className="flex items-center justify-between">
        <span className="bg-text/20 h-1.5 w-8 rounded-full" />
        <span className="flex gap-1">
          <span className={`${LINE} w-4`} />
          <span className={`${LINE} w-4`} />
          <span className={`${LINE} w-4`} />
        </span>
      </div>
      <div className={`${BLOCK} h-12`} />
      <div className="grid grid-cols-[1fr_0.45fr] gap-2">
        <div className="flex flex-col gap-1.5">
          <span className={`${LINE} w-full`} />
          <span className={`${LINE} w-11/12`} />
          <span className={`${LINE} w-full`} />
          <span className={`${LINE} w-2/3`} />
          <span className={`${LINE} w-5/6`} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={`${BLOCK} h-5`} />
          <span className={`${BLOCK} h-5`} />
        </div>
      </div>
    </WireCard>
  );
}

function ShopLayout() {
  return (
    <WireCard>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2, 3, 4, 5].map((tile) => (
          <div key={tile} className="flex flex-col gap-1">
            <span className={`${BLOCK} h-9`} />
            <span className={`${LINE} w-full`} />
            <span className={`h-1 w-1/2 rounded-full ${tile === 1 ? "bg-primary/70" : "bg-border-strong/40"}`} />
          </div>
        ))}
      </div>
    </WireCard>
  );
}

function LandingLayout() {
  return (
    <WireCard>
      <div className={`${BLOCK} flex h-16 flex-col items-center justify-center gap-1.5`}>
        <span className="bg-text/25 h-1.5 w-2/3 rounded-full" />
        <span className={`${LINE} w-1/2`} />
        <span className="bg-primary/80 mt-1 h-2.5 w-10 rounded-sm" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((column) => (
          <div key={column} className="flex flex-col gap-1.5">
            <span className="border-border-strong/50 size-3 rounded-full border" />
            <span className={`${LINE} w-full`} />
            <span className={`${LINE} w-3/4`} />
          </div>
        ))}
      </div>
    </WireCard>
  );
}

function PortfolioLayout() {
  return (
    <WireCard>
      <div className="grid h-24 grid-cols-3 grid-rows-3 gap-1.5">
        <span className={`${BLOCK} col-span-2 row-span-2`} />
        <span className={BLOCK} />
        <span className={`${BLOCK} row-span-2`} />
        <span className={BLOCK} />
        <span className={`${BLOCK} col-span-2`} />
        <span className={BLOCK} />
      </div>
    </WireCard>
  );
}

function PhoneLayout() {
  return (
    <div className="border-border bg-surface/90 shadow-lift flex flex-col gap-1.5 rounded-lg border p-2">
      <span className="bg-border-strong/50 mx-auto h-1 w-5 rounded-full" />
      <span className={`${BLOCK} h-10`} />
      <span className={`${LINE} w-full`} />
      <span className={`${LINE} w-3/4`} />
      <span className="grid grid-cols-2 gap-1.5">
        <span className={`${BLOCK} h-6`} />
        <span className={`${BLOCK} h-6`} />
      </span>
      <span className="bg-primary/70 h-2 rounded-sm" />
    </div>
  );
}

function MonoChip({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={`bg-surface/90 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase ${
        accent ? "border-primary/60 text-primary" : "border-border text-text-muted"
      }`}
    >
      <span className={`size-1.5 rounded-full ${accent ? "bg-primary" : "bg-border-strong"}`} />
      {children}
    </span>
  );
}

type FloatingProps = { children: React.ReactNode; className: string; delay: string; duration: string };

function Floating({ children, className, delay, duration }: FloatingProps) {
  return (
    <div
      className={`animate-float motion-reduce:animate-none ${className}`}
      style={{ animationDelay: delay, animationDuration: duration }}
    >
      {children}
    </div>
  );
}

// Landing-page hero: centered text between two columns of drawn website wireframes (no photos).
// Below xl the wireframes are hidden and only a row of small chips stays under the text.
export function HeroBlueprint({ eyebrow, meta, children }: HeroBlueprintProps) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="bg-primary/15 absolute top-1/4 left-1/2 -z-10 size-[34rem] -translate-x-1/2 rounded-full blur-[130px]"
      />
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-8 pb-16 sm:px-8 lg:px-14 lg:pb-0">
        <div className="border-border flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b pb-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-primary size-1.5 animate-pulse rounded-full motion-reduce:animate-none"
            />
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <p className="text-text-muted hidden font-mono text-[11px] tracking-[0.12em] uppercase sm:block">{meta}</p>
        </div>

        <div className="relative xl:min-h-[760px]">
          <div aria-hidden="true" className="hidden xl:block">
            <div className="absolute inset-y-0 left-0 w-[calc((100%-48rem)/2)] max-w-[270px]">
              <Floating className="absolute top-[7%] left-0 w-full -rotate-3" delay="0s" duration="8s">
                <BlogLayout />
              </Floating>
              <Floating className="absolute top-[47%] left-[10%]" delay="-3s" duration="7s">
                <MonoChip accent>v2.4.0 · update ready</MonoChip>
              </Floating>
              <Floating className="absolute bottom-[7%] left-[8%] w-[88%] rotate-2" delay="-5s" duration="9s">
                <ShopLayout />
              </Floating>
            </div>
            <div className="absolute inset-y-0 right-0 w-[calc((100%-48rem)/2)] max-w-[270px]">
              <Floating className="absolute top-[7%] right-0 w-full rotate-3" delay="-2s" duration="8.5s">
                <LandingLayout />
              </Floating>
              <Floating className="absolute top-[40%] right-[10%]" delay="-4s" duration="7.5s">
                <MonoChip>Pay once</MonoChip>
              </Floating>
              <Floating className="absolute bottom-[6%] left-0 w-[34%] -rotate-3" delay="-1s" duration="9.5s">
                <PhoneLayout />
              </Floating>
              <Floating className="absolute right-0 bottom-[10%] w-[58%] rotate-2" delay="-6s" duration="8s">
                <PortfolioLayout />
              </Floating>
              <Floating className="absolute right-[6%] bottom-[1%]" delay="-2.5s" duration="6.5s">
                <MonoChip>Lifetime updates</MonoChip>
              </Floating>
            </div>
          </div>

          <div className="relative z-10 mx-auto flex max-w-[44rem] flex-col items-center gap-7 pt-14 text-center sm:pt-20 xl:absolute xl:inset-x-0 xl:top-1/2 xl:-translate-y-1/2 xl:pt-0">
            {children}
          </div>

          <div aria-hidden="true" className="mt-12 flex flex-wrap justify-center gap-2 xl:hidden">
            <MonoChip accent>v2.4.0 · update ready</MonoChip>
            <MonoChip>Pay once</MonoChip>
            <MonoChip>Lifetime updates</MonoChip>
          </div>
        </div>
      </div>
    </section>
  );
}
