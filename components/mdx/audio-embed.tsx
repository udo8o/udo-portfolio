interface AudioEmbedProps {
  src: string;
  title: string;
}

/**
 * Native <audio>, not a third-party embed — no external script, no
 * tracking. Visitor-initiated only: no autoplay, per the standing
 * rule that sound is implied by pacing everywhere else on the site
 * and only literal when the visitor asks for it.
 */
export function AudioEmbed({ src, title }: AudioEmbedProps) {
  return (
    <figure className="my-10">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
        {title}
      </figcaption>
      <audio controls preload="none" className="w-full" style={{ colorScheme: "dark" }}>
        <source src={src} />
      </audio>
    </figure>
  );
}
