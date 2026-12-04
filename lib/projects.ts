import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { z } from "zod";
import type { Project } from "@/lib/types";

const PROJECTS_DIR = path.join(process.cwd(), "content/projects");

const resourceSchema = z.object({
  type: z.enum([
    "photo",
    "video",
    "sketch",
    "document",
    "audio",
    "drawing",
    "publication",
  ]),
  src: z.string(),
  caption: z.string().optional(),
});

const externalLinkSchema = z.object({
  label: z.string(),
  url: z.string(),
});

/**
 * Validated at build time so a malformed project file fails the build
 * instead of silently breaking a page in production. This is the
 * "project defines what content exists" rule made enforceable:
 * everything required is required, everything optional is genuinely
 * optional.
 */
const frontmatterSchema = z.object({
  title: z.string(),
  priority: z.number(),
  status: z.enum(["completed", "in-progress", "research", "experiment", "sketch"]),
  role: z.string(),
  isCollaborative: z.boolean(),
  collaborators: z.array(z.string()).optional(),
  year: z.string(),
  location: z.string().optional(),
  medium: z.string(),
  technologies: z.array(z.string()).optional(),
  accentColor: z.string(),
  summary: z.string(),
  featured: z.boolean().optional(),
  heroImage: z.string(),
  heroBannerImage: z.string().optional(),
  heroVideo: z.string().optional(),
  videoEmbeds: z
    .array(
      z.object({
        title: z.string().optional(),
        url: z.string(),
      })
    )
    .optional(),
  galleryExclude: z.array(z.string()).optional(),
  documentation: z.array(resourceSchema).optional(),
  externalLinks: z.array(externalLinkSchema).optional(),
  externalLinksHeading: z.string().optional(),
});

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx$/, "");
}

/**
 * Reads and validates every project once per build. Not cached across
 * requests deliberately — this is meant to run at build time under
 * static generation, not on a hot request path.
 */
export function getAllProjects(): Project[] {
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const projectsWithMeta = files.map((file) => {
    const filePath = path.join(PROJECTS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    const parsed = frontmatterSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(
        `Invalid frontmatter in content/projects/${file}:\n${parsed.error.message}`
      );
    }

    const stat = fs.statSync(filePath);

    return {
      project: {
        slug: slugFromFilename(file),
        ...parsed.data,
        content,
      } satisfies Project,
      mtimeMs: stat.mtimeMs,
    };
  });

  // Sort by priority (ascending). When two projects share the same
  // priority, fall back to file modification time (older first). This
  // produces a stable, editorial ordering where existing projects keep
  // their place when new projects with the same priority are added.
  projectsWithMeta.sort((a, b) => {
    const pr = a.project.priority - b.project.priority;
    if (pr !== 0) return pr;
    return a.mtimeMs - b.mtimeMs;
  });

  return projectsWithMeta.map((p) => p.project);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
