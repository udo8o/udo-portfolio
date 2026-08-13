import Image from "next/image";
import { WallLabel } from "@/components/wall-label";
import { DURATION } from "@/lib/motion";
import { fileExists } from "@/lib/images";
import fs from "fs";
import path from "path";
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

  // Debug logs to diagnose missing hero video. These run on the server.
  try {
    const rel = project.heroVideo ? project.heroVideo.replace(/^[/\\]+/, "") : project.heroVideo;
    const resolved = path.join(process.cwd(), "public", rel || "");
    const existsAtResolved = rel ? fs.existsSync(resolved) : false;
    // Use console.warn to make logs obvious in server output.
    console.warn("[Hero debug]", {
      heroVideo: project.heroVideo,
      hasVideo,
      resolved,
      existsAtResolved,
    });
  } catch (e) {
    console.warn('[Hero debug] error while logging hero video state', e);
  }

  return (
    <section className="relative flex min-h-[86vh] flex-col justify-end overflow-hidden px-6 pb-20 pt-16 md:px-12">
      <div className="absolute inset-0">
        {hasVideo ? (
          <>
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={hasImage ? project.heroImage : undefined}
              className="h-full w-full object-cover"
              style={{ filter: "blur(3px) brightness(0.7) saturate(0.85)" }}
            >
              <source src={project.heroVideo} />
            </video>
            {/* Dark scrim, heavier at the bottom where the title sits,
                so typography stays readable over a moving background. */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(13,11,10,0.92) 0%, rgba(13,11,10,0.55) 35%, rgba(13,11,10,0.15) 70%, rgba(13,11,10,0.05) 100%)",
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
              sizes="100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(13,11,10,0.88) 0%, rgba(13,11,10,0.45) 35%, rgba(13,11,10,0.1) 70%, rgba(13,11,10,0.05) 100%)",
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

      <div className="relative">
        <h1
          className="animate-reveal font-display text-[clamp(2.75rem,9vw,7.25rem)] font-normal leading-[0.98] tracking-[-0.01em] text-gallery"
          style={{ animationDelay: `${DURATION.short}ms` }}
        >
          {project.title}
        </h1>

        <div
          className="animate-reveal mt-6"
          style={{ animationDelay: `${DURATION.base * 1.5}ms` }}
        >
          <WallLabel project={project} />
        </div>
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
