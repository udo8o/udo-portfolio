import Image from "next/image";
import { LazyVideo } from "@/components/lazy-video";
import { DURATION } from "@/lib/motion";
import { fileExists } from "@/lib/images";
import type { Project } from "@/lib/types";

interface HeroProps {
  project: Project;
}

/**
 * Server Component — the load-in sequence is a fixed, one-time
 * animation with no user input, so a CSS @keyframes animation-delay
 * handles it with zero JavaScript.
 *
 * Background priority: video > image > gradient placeholder. Nothing
 * here needs the video/image to exist — set heroVideo or heroImage in
 * a project's frontmatter any time; it renders the moment the file is
 * actually dropped into /public, and falls back gracefully until then.
 *
 * The section is a normal in-flow block (no position: fixed/sticky),
 * so the video or image simply scrolls away with the rest of the
 * section — no extra JS needed for it to "disappear naturally."
 */
export function Hero({ project }: HeroProps) {
  const hasVideo = fileExists(project.heroVideo);
  const hasImage = fileExists(project.heroImage);

  return (
    <section className="relative flex min-h-[74vh] flex-col justify-end overflow-hidden px-6 pb-12 pt-12 md:px-12">
      <div className="absolute inset-0">
        {hasVideo ? (
          <>
            <LazyVideo
              src={project.heroVideo ?? ""}
              poster="/videos/projects/fear-and-faith-ii/Hero.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              deferLoad
              className="h-full w-full object-cover"
              style={{ filter: "blur(3px) brightness(0.7) saturate(0.85)" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(13,11,10,0.82) 0%, rgba(13,11,10,0.4) 35%, rgba(13,11,10,0.1) 65%, rgba(13,11,10,0.02) 100%)",
              }}
            />
          </>
        ) : hasImage ? (
          <>
            <Image
              src={project.heroImage}
              alt=""
              fill
              priority
              sizes="(min-width: 1200px) 1200px, 100vw"
              quality={75}
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(13,11,10,0.78) 0%, rgba(13,11,10,0.32) 35%, rgba(13,11,10,0.06) 65%, rgba(13,11,10,0.02) 100%)",
              }}
            />
          </>
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `
                radial-gradient(ellipse 60% 50% at 68% 22%, rgba(156,59,46,0.18), transparent 60%),
                radial-gradient(ellipse 90% 70% at 50% 105%, rgba(60,50,44,0.45), transparent 70%),
                radial-gradient(ellipse 140% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.4) 100%)
              `,
            }}
          />
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
        <p className="max-w-[720px] font-display text-[clamp(1.65rem,3vw,2.7rem)] italic leading-[1.2] text-gallery drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
          Some things are felt before they&apos;re understood.
        </p>
      </div>

      <div
        className="animate-fade-in absolute bottom-8 left-6 md:left-12"
        style={{ animationDelay: `${DURATION.extended * 0.75}ms` }}
      >
        <svg width="16" height="26" viewBox="0 0 16 26" fill="none" aria-hidden="true">
          <line x1="8" y1="0" x2="8" y2="20" stroke="#8C877E" strokeWidth="1" />
          <path d="M2 15L8 21L14 15" stroke="#8C877E" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </section>
  );
}
