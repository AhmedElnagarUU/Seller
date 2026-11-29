import Image from "next/image";

// "43/24" is the size of every theme image: 1376 x 768 pixels (the owner's choice).
type ImageFrameAspect = "4/3" | "43/24";

type ImageFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspect?: ImageFrameAspect;
};

const ASPECT_CLASSES: Record<ImageFrameAspect, string> = {
  "4/3": "aspect-4/3",
  "43/24": "aspect-[43/24]",
};

// A box (4:3 by default, 43:24 for theme images) that fills with an image and crops it to fit.
export function ImageFrame({ src, alt, sizes, priority = false, aspect = "4/3" }: ImageFrameProps) {
  return (
    <div className={`bg-surface-muted relative w-full overflow-hidden rounded-md ${ASPECT_CLASSES[aspect]}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
