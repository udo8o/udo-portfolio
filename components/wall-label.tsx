import type { ReactNode } from "react";
import type { Project } from "@/lib/types";

interface WallLabelProps {
  role?: string;
  year?: string;
  location?: string;
  medium?: string;
  collaborators?: string[];
  technologies?: string[];
  /** Simple mode: pass a project and get its label built automatically. */
  project?: Project;
  /** Freeform mode: skip the project-shaped fields entirely and pass
   * any content — used where the label isn't describing a project. */
  children?: ReactNode;
  className?: string;
}

/** The signature styling itself, exported so anything on the site can
 * borrow it without having to route through the project-shaped API. */
export const wallLabelClass =
  "font-mono text-xs uppercase tracking-[0.14em] text-wall-label";

/**
 * The one component that should feel unmistakably "UDO" out of
 * context. Small caps, letter-spaced mono, muted colour — reads like
 * a caption beside an artwork in a gallery. Field order is fixed and
 * never changes: Role, Year, Location, Medium, Collaborators,
 * Technologies. Missing fields are simply skipped, never shown empty.
 */
export function WallLabel({
  project,
  children,
  className = "",
  ...fields
}: WallLabelProps) {
  if (children !== undefined) {
    return <div className={`${wallLabelClass} ${className}`}>{children}</div>;
  }

  const { role, year, location, medium, collaborators, technologies } = project
    ? {
        role: project.role,
        year: project.year,
        location: project.location,
        medium: project.medium,
        collaborators: project.collaborators,
        technologies: project.technologies,
      }
    : fields;

  const parts = [
    medium,
    location,
    year,
    role,
    collaborators?.join(", "),
    technologies?.join(", "),
  ].filter(Boolean);

  if (parts.length === 0) return null;

  return (
    <div className={`${wallLabelClass} ${className}`}>{parts.join(" — ")}</div>
  );
}
