import Image from "next/image";

type HeroCollageImage = { src: string; alt: string };

type HeroCollageProps = {
  images: HeroCollageImage[];
};

// Scattered tile positions (percent of the hero box) and sizes; the first ones are used first.
const TILES = [
  "left-[3%] top-[8%] w-32 -rotate-3",
  "left-[17%] top-[52%] w-28 rotate-2",
  "left-[30%] top-[4%] w-24 rotate-3",
  "left-[8%] top-[78%] w-24 -rotate-2",
  "right-[3%] top-[10%] w-32 rotate-3",
  "right-[18%] top-[55%] w-28 -rotate-2",
  "right-[31%] top-[3%] w-24 -rotate-3",
  "right-[7%] top-[80%] w-24 rotate-2",
];

// Decorative faded cover images behind the hero. Hidden from screen readers.
export function HeroCollage({ images }: HeroCollageProps) {
  if (images.length === 0) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden sm:block">
      {images.slice(0, TILES.length).map((image, index) => (
        <div
          key={image.src}
          className={`bg-surface-muted absolute aspect-[43/24] overflow-hidden rounded-md opacity-25 ${TILES[index]}`}
        >
          <Image src={image.src} alt="" fill sizes="128px" className="object-cover" />
        </div>
      ))}
      <div className="to-background absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-b from-transparent" />
    </div>
  );
}
