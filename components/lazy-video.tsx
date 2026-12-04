"use client";

import { useEffect, useRef, useState } from "react";

interface LazyVideoProps {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  controls?: boolean;
  preload?: "none" | "metadata" | "auto";
  className?: string;
  style?: React.CSSProperties;
  forceLoad?: boolean;
  deferLoad?: boolean;
}

export function LazyVideo({
  src,
  poster,
  autoPlay = false,
  loop = false,
  muted = false,
  playsInline = false,
  controls = false,
  preload = "metadata",
  className = "",
  style,
  forceLoad = false,
  deferLoad = false,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(forceLoad && !deferLoad);

  useEffect(() => {
    if (deferLoad && !shouldLoad) {
      let timer: number | undefined;
      const scheduleLoad = () => {
        timer = window.setTimeout(() => setShouldLoad(true), 1000);
      };

      if (document.readyState === "complete") {
        scheduleLoad();
      } else {
        window.addEventListener("load", scheduleLoad, { once: true });
      }

      return () => {
        window.removeEventListener("load", scheduleLoad);
        if (timer !== undefined) window.clearTimeout(timer);
      };
    }

    if (forceLoad || shouldLoad) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [deferLoad, forceLoad, shouldLoad]);

  return (
    <video
      ref={ref}
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      playsInline={playsInline}
      controls={controls}
      preload={shouldLoad ? preload : "none"}
      className={className}
      style={style}
    />
  );
}
