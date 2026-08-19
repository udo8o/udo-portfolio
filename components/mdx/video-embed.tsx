import { LazyVideo } from "@/components/lazy-video";

interface VideoEmbedProps {
  src: string;
  caption?: string;
}

export function VideoEmbed({ src, caption }: VideoEmbedProps) {
  return (
    <figure className="my-10">
      <LazyVideo
        src={src}
        controls
        preload="metadata"
        className="w-full"
        style={{ colorScheme: "dark" }}
      />
      {caption && (
        <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
