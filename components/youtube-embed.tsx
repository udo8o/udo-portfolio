"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface YouTubeEmbedProps {
  url: string;
  title: string;
}

function getYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.replace("/", "") || null;
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");
      const path = parsed.pathname.replace(/^\//, "");
      if (path.startsWith("embed/")) return path.replace("embed/", "");
      if (path.startsWith("shorts/")) return path.replace("shorts/", "");
    }
  } catch {
    return null;
  }

  return null;
}

export function YouTubeEmbed({ url, title }: YouTubeEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const videoId = useMemo(() => getYouTubeVideoId(url), [url]);
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : undefined;

  useEffect(() => {
    if (!containerRef.current) return;

    const node = containerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const active = shouldLoad || hasInteracted;

  return (
    <figure ref={containerRef} className="overflow-hidden">
      <div className="relative aspect-video overflow-hidden border border-hairline bg-black/20">
        {!active && thumbnailUrl ? (
          <button
            type="button"
            onClick={() => setHasInteracted(true)}
            className="group relative block h-full w-full text-left"
            aria-label={`Play video: ${title}`}
          >
            <img
              src={thumbnailUrl}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-black/15" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-black/40 shadow-[0_0_24px_rgba(0,0,0,0.45)] backdrop-blur-[2px] transition-transform duration-200 group-hover:scale-105">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-7 w-7 fill-gallery">
                  <path d="M8 6.5v11l9-5.5-9-5.5z" />
                </svg>
              </div>
            </div>
          </button>
        ) : (
          <iframe
            src={`${url}${url.includes("?") ? "&" : "?"}autoplay=0&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full"
          />
        )}
      </div>
    </figure>
  );
}
