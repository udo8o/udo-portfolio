import Link from "next/link";
import Image from "next/image";
import { WallLabel } from "@/components/wall-label";
import { fileExists } from "@/lib/images";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

/**
 * Deliberately minimal: thumbnail, title, and only type/location/year
 * underneath — role, technologies, collaborators, and the summary all
 * belong on the project's own page, not here. This is what makes the
 * grid read as a catalogue you browse rather than a set of summaries
 * you read.
 *
 * Text sits below the image, not overlaid on top of it — for a dense
 * grid of many cards, that's cleaner and more scannable than the
 * text-on-image treatment used for the homepage's single/paired
 * panels, which only have one or two images to carry at a time.
 */
export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const hasImage = fileExists(project.heroImage);

  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch={false}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {hasImage ? (
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            sizes="(min-width: 768px) calc(50vw - 64px), calc(100vw - 48px)"
            quality={75}
            priority={priority}
            className="object-cover transition-[filter] duration-600 group-hover:brightness-110"
          />
        ) : (
          <div
            className="h-full w-full transition-[filter] duration-600 group-hover:brightness-110"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 40% 25%, ${project.accentColor}33, transparent 60%), #0D0B0A`,
            }}
          />
        )}
      </div>

      <h2 className="mt-4 font-display text-xl font-normal text-gallery">
        {project.title}
      </h2>
      <WallLabel
        medium={project.medium}
        location={project.location}
        year={project.year}
        className="mt-1"
      />
    </Link>
  );
}
