import { HeroCollage } from "@/shared/ui/HeroCollage";

type HeroSectionProps = {
  collageImages: { src: string; alt: string }[];
  children: React.ReactNode;
};

// Centered hero with a faded cover-image collage behind it.
export function HeroSection({ collageImages, children }: HeroSectionProps) {
  return (
    <section className="relative z-0 px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16">
      <HeroCollage images={collageImages} />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">{children}</div>
    </section>
  );
}
