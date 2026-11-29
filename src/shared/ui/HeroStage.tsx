import { BrowserFrame } from "@/shared/ui/BrowserFrame";

type HeroStageImage = { src: string; alt: string; label: string };

type HeroStageProps = {
  // Theme images (1376 x 768). The first is the big one; up to two more sit behind it.
  images: HeroStageImage[];
  // Small floating card, bottom left of the big image.
  badge?: { title: string; text: string };
};

const STAGE_SIZES = "(min-width: 1024px) 40vw, 90vw";

// Two or three theme previews stacked like open browser windows. One image is shown alone.
export function HeroStage({ images, badge }: HeroStageProps) {
  const [main, second, third] = images;
  if (!main) return null;
  if (!second) return <BrowserFrame {...main} sizes={STAGE_SIZES} priority />;

  return (
    <div className="relative mx-auto w-full max-w-[640px] pb-10 sm:aspect-[100/88] sm:pb-0">
      {third ? (
        <div className="hidden w-[44%] sm:absolute sm:top-[8%] sm:left-0 sm:block">
          <BrowserFrame {...third} sizes="25vw" />
        </div>
      ) : null}
      <div className="hidden w-[56%] sm:absolute sm:top-0 sm:right-0 sm:block">
        <BrowserFrame {...second} sizes="30vw" />
      </div>
      <div className="relative sm:absolute sm:bottom-0 sm:left-[4%] sm:w-[84%]">
        <BrowserFrame {...main} sizes={STAGE_SIZES} priority />
        {badge ? (
          <div className="bg-surface border-border-strong absolute -bottom-6 left-4 flex flex-col gap-0.5 rounded-md border px-4 py-3 shadow-md sm:-bottom-5 sm:-left-6">
            <span className="text-text-strong text-sm font-semibold tracking-tight">{badge.title}</span>
            <span className="text-text-muted font-mono text-[10px] tracking-wider uppercase">{badge.text}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
