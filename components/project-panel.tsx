import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { WallLabel } from "@/components/wall-label";
import { fileExists, getProjectThumbnailSourceSet } from "@/lib/images";
import type { Project } from "@/lib/types";

interface ProjectPanelProps {
  project: Project;
}

/**
 * Large, image-led, cinematic — never a thumbnail-grid card. Renders
 * project.heroImage the moment that file exists in /public; until
 * then, falls back to a gradient tinted with the project's own
 * accentColor, which is the "living palette" placeholder treatment
 * used everywhere on the site that doesn't have real photography yet.
 *
 * Metadata line intentionally reduced to type/location/year — the
 * same restricted field set as the Projects index cards, for
 * consistency across the site's two catalogue-style card treatments.
 * Role, collaborators, and technologies live on the project's own
 * page only.
 */
export function ProjectPanel({ project }: ProjectPanelProps) {
  const hasImage = fileExists(project.heroImage);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden p-8 transition-[filter] duration-600 hover:brightness-110"
    >
      <div className="absolute inset-0">
        {hasImage ? (
          <>
            <ResponsiveImage
              sourceSet={getProjectThumbnailSourceSet(project.slug)}
              src={project.heroImage}
              alt={project.title}
              sizes="(min-width: 1200px) 50vw, (min-width: 768px) 50vw, 100vw"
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
              background: `radial-gradient(ellipse 70% 60% at 40% 20%, ${project.accentColor}33, transparent 60%), #0D0B0A`,
            }}
          />
        )}
      </div>

      <div className="relative">
        <h2 className="font-display text-[1.65rem] font-normal text-gallery">
          {project.title}
        </h2>
        <WallLabel
          medium={project.medium}
          location={project.location}
          year={project.year}
          className="mt-2"
        />
      </div>
    </Link>
  );
}
