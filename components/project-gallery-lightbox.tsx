"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ProjectGalleryLightboxProps {
  images: string[];
  alt: string;
}

export function ProjectGalleryLightbox({ images, alt }: ProjectGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const savedScrollY = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const body = document.body;
    savedScrollY.current = window.scrollY;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current === null ? null : (current - 1 + images.length) % images.length));
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current === null ? null : (current + 1) % images.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = previousOverflow;
      if (savedScrollY.current !== null) {
        window.scrollTo({ top: savedScrollY.current, behavior: "auto" });
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length]);

  const currentImage = activeIndex === null ? null : images[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) => (current === null ? null : (current - 1 + images.length) % images.length));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % images.length));
  };

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-6">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-video overflow-hidden border border-hairline/60 bg-black/20 text-left transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gallery/80"
              aria-label={`Open image ${index + 1}`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 1280px) 16vw, (min-width: 900px) 25vw, (min-width: 640px) 33vw, 50vw"
                quality={75}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {currentImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-[2px]"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Project image viewer"
        >
          <div className="absolute inset-0" aria-hidden="true" />

          <div
            className="relative z-10 flex w-full max-w-[90vw] items-center justify-center transition-opacity duration-200"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous image"
              onClick={showPrevious}
              className="mr-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-lg text-gallery transition-colors hover:bg-black/40"
            >
              ←
            </button>

            <div className="relative flex max-h-[82vh] w-[min(80vw,1100px)] items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-black/30">
              <button
                type="button"
                aria-label="Previous image"
                onClick={showPrevious}
                className="absolute inset-y-0 left-0 z-10 w-[20%] bg-transparent"
              />
              <div className="relative w-full max-h-[82vh]">
                <Image
                  src={currentImage}
                  alt={alt}
                  width={1200}
                  height={900}
                  quality={75}
                  sizes="min(90vw, 1100px)"
                  className="max-h-[82vh] w-auto object-contain transition-opacity duration-200"
                />
              </div>
              <button
                type="button"
                aria-label="Next image"
                onClick={showNext}
                className="absolute inset-y-0 right-0 z-10 w-[20%] bg-transparent"
              />
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={showNext}
              className="ml-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-lg text-gallery transition-colors hover:bg-black/40"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
