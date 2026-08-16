import Link from "next/link";
import Image from "next/image";
import { WallLabel } from "@/components/wall-label";
import { fileExists } from "@/lib/images";
import type { Project } from "@/lib/types";

interface ProjectRoomProps {
  project: Project;
}

/**
 * One project, one room. Full width, most of the viewport tall —
 * scrolling the Projects index should feel like walking down a
 * corridor of doorways, not scanning a grid of thumbnails. Same
 * real-image-with-fallback approach as ProjectPanel.
 */
export function ProjectRoom({ project }: ProjectRoomProps) {
  const hasImage = fileExists(project.heroImage);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex min-h-[85vh] flex-col justify-end overflow-hidden px-6 pb-16 pt-16 transition-[filter] duration-600 hover:brightness-110 md:px-12"
    >
      <div className="absolute inset-0">
        {hasImage ? (
          <>
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              quality={90}
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(13,11,10,0.85) 0%, rgba(13,11,10,0.25) 50%, transparent 100%)",
              }}
            />
          </>
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 40% 25%, ${project.accentColor}33, transparent 60%), #0D0B0A`,
            }}
          />
        )}
      </div>

      <div className="relative">
        <h2 className="font-display text-[clamp(2.25rem,7vw,5.5rem)] font-normal leading-[0.98] text-gallery">
          {project.title}
        </h2>
        <WallLabel project={project} className="mt-4" />
      </div>
    </Link>
  );
}
