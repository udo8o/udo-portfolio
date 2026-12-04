/**
 * The shape of a single project record.
 *
 * Every field here traces back to a specific decision made across
 * Milestones 2–4 and the V1 deployment sprint — see CONTENT-GUIDE.md
 * for the practical side of this, and the architecture doc for the
 * original reasoning. This file is the one place those decisions
 * become enforceable code.
 */

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "research"
  | "experiment"
  | "sketch";

/**
 * A single piece of supporting material. Deliberately open-ended —
 * a project defines what exists (a photo, a press write-up, a GitHub
 * repo, a Spotify release), the type doesn't force every project to
 * have every kind, and it doesn't assume "media" is the ceiling of
 * what a project might need to reference.
 */
export interface ProjectResource {
  type:
    | "photo"
    | "video"
    | "sketch"
    | "document"
    | "audio"
    | "drawing"
    | "publication";
  src: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;

  /** Sort order across the whole site. Lower = more prominent. */
  priority: number;

  /**
   * Deliberately not a "finished vs unfinished" flag with implied
   * ranking. It exists so process-driven work has a place in the
   * schema, not so the UI can badge it.
   */
  status: ProjectStatus;

  /** e.g. "Artist", "Lead Facilitator", "Sound Design", "Co-Creator" */
  role: string;
  isCollaborative: boolean;
  collaborators?: string[];

  /** Supports ranges, e.g. "2024–2025" */
  year: string;
  location?: string;
  medium: string;
  technologies?: string[];

  /** Hex value. Pulled from the project's own imagery — see the
   * "living palette" note in the Milestone 3 design system. Applied
   * only within this project's own page, never globally. */
  accentColor: string;

  /** For cards and meta descriptions — kept short deliberately. */
  summary: string;

  /** Controls whether this project is surfaced in the homepage featured area. */
  featured?: boolean;

  /**
   * Path under /public, e.g. "/images/projects/fear-and-faith-ii/hero.jpg".
   * Renders as a real image the moment the file exists there;
   * otherwise the site falls back to an accent-tinted placeholder —
   * see lib/images.ts. The field can be set before the file exists;
   * nothing breaks either way.
   */
  heroImage: string;

  /** Optional large landscape banner shown only on the individual project page. */
  heroBannerImage?: string;

  /**
   * Optional. Path under /public, e.g.
   * "/videos/projects/fear-and-faith-ii/hero.mp4". Only used for
   * whichever project is currently featured on the homepage (see
   * site.config.ts). Same graceful-fallback behaviour as heroImage:
   * falls back to heroImage, then to the placeholder, if the file
   * isn't there yet.
   */
  heroVideo?: string;

  /** Optional project-specific video embeds. Rendered only when present. */
  videoEmbeds?: { title?: string; url: string }[];

  /** Optional list of filenames to exclude from the auto-discovered gallery. */
  galleryExclude?: string[];

  /** Optional, open-ended — see ProjectResource above. */
  documentation?: ProjectResource[];

  /**
   * Optional, open-ended references to material that lives outside
   * this site — a Spotify release, a GitHub repo, an exhibition's own
   * website, a press write-up, a downloadable PDF. Deliberately a
   * flat label/url pair rather than fixed named slots (listen, watch,
   * read...): fixed slots would be the template assuming what exists
   * again, just moved to a different field. Rendered under "Further
   * Reading" near the bottom of the project page.
   */
  externalLinks?: { label: string; url: string }[];
  externalLinksHeading?: string;

  /** The raw MDX source, compiled at render time. */
  content: string;
}

/** Site-level configuration that doesn't belong to any single project —
 * the featured-project pointer, the credibility line, and the contact
 * details used on the Contact page. */
export interface SiteConfig {
  featuredProjectSlug: string;
  credibilityLine: string;
  contactEmail: string;
  socials: { label: string; url: string }[];
  press: { label: string; url: string }[];
}
