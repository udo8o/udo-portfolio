import Image from "next/image";
import { fileExists } from "@/lib/images";

interface GalleryImage {
  src: string;
  caption?: string;
  accentColor?: string;
}

interface GalleryProps {
  images: GalleryImage[];
}

/**
 * Same fallback rule as every other image surface on the site: a real
 * file at `src` renders via next/image; until then, an accent-tinted
 * placeholder stands in per-image, so a gallery can be partly real
 * photos and partly placeholders as documentation comes in over time.
 */
export function Gallery({ images }: GalleryProps) {
  if (!images || images.length === 0) return null;

  return (
    <div className="my-12 grid grid-cols-1 gap-2 sm:grid-cols-2">
      {images.map((image, i) => {
        const hasImage = fileExists(image.src);
        return (
          <figure key={i} className="flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden">
              {hasImage ? (
                <Image
                  src={image.src}
                  alt={image.caption ?? ""}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{
                    background: `radial-gradient(ellipse 70% 60% at 40% 25%, ${image.accentColor ?? "#8C877E"}33, transparent 60%), #0D0B0A`,
                  }}
                />
              )}
            </div>
            {image.caption && (
              <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
                {image.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
