import fs from "fs";
import path from "path";
import sizeOf from "image-size";

/**
 * True if the given public-relative path (e.g. "/images/projects/x/hero.jpg")
 * exists on disk under /public. Used everywhere a project might have
 * real photography or video: if the file's there, render it; if not,
 * fall back to the accent-tinted placeholder.
 *
 * Build-time only — every route in this project is statically
 * generated, so this check runs once per build, never per-request.
 */
export function fileExists(publicPath?: string): boolean {
  if (!publicPath) return false;
  // strip leading slash so path.join doesn't treat publicPath as absolute
  const cleaned = publicPath.replace(/^[/\\]+/, "");
  const fullPath = path.join(process.cwd(), "public", cleaned);
  try {
    return fs.existsSync(fullPath);
  } catch {
    return false;
  }
}

export function getResponsiveImageSourceSet(
  candidates: string[]
): string | undefined {
  const existingCandidates = candidates.filter(fileExists);
  if (existingCandidates.length === 0) return undefined;

  return existingCandidates
    .map((candidate) => {
      const fullPath = path.join(process.cwd(), "public", candidate.replace(/^[/\\]+/, ""));
      const dimensions = sizeOf(fs.readFileSync(fullPath));
      return dimensions.width ? `${candidate} ${dimensions.width}w` : undefined;
    })
    .filter((candidate): candidate is string => Boolean(candidate))
    .join(", ");
}

function getProjectImageSourceSet(
  slug: string,
  name: "thumbnail" | "hero-banner"
): string | undefined {
  return getResponsiveImageSourceSet([
    `/images/projects/${slug}/${name}-640.webp`,
    `/images/projects/${slug}/${name}.webp`,
  ]);
}

export function getProjectThumbnailSourceSet(slug: string): string | undefined {
  return getProjectImageSourceSet(slug, "thumbnail");
}

export function getProjectHeroBannerSourceSet(slug: string): string | undefined {
  return getProjectImageSourceSet(slug, "hero-banner");
}

/**
 * Return true when the image at publicPath has a taller-than-wide aspect
 * ratio. Uses the image-size package to inspect the file synchronously at
 * build time. Falls back false if the file can't be read or parsed.
 */
export function isPortrait(publicPath?: string): boolean {
  if (!publicPath) return false;
  const cleaned = publicPath.replace(/^[/\\]+/, "");
  const fullPath = path.join(process.cwd(), "public", cleaned);
  try {
    if (!fs.existsSync(fullPath)) return false;
    const dimensions = sizeOf(fullPath as any) as { width?: number; height?: number };
    if (!dimensions || !dimensions.width || !dimensions.height) return false;
    return dimensions.height > dimensions.width;
  } catch {
    return false;
  }
}

const GALLERY_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

/**
 * Scans public/images/projects/<slug>/ and returns every image file in
 * it, sorted alphabetically with numeric segments, excluding any file
 * named "hero.*" (reserved for the explicit heroImage field). This is
 * the whole "drop files in the folder, no code changes" mechanism.
 *
 * Numeric segments keep numbered files such as 1, 2, ... 10 in natural
 * order. Returns an empty array if the folder doesn't exist or is empty.
 */
export function getProjectGalleryImages(slug: string, exclude: string[] = []): string[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!fs.existsSync(dir)) return [];

  const excluded = new Set(exclude.map((file) => file.trim().toLowerCase()));

  return fs
    .readdirSync(dir)
    .filter((file) => GALLERY_EXTENSIONS.includes(path.extname(file).toLowerCase()))
    .filter((file) => !/^hero(?:[-.]|$)/i.test(file))
    .filter((file) => !/^thumbnail(?:[-.]|$)/i.test(file))
    .filter((file) => !excluded.has(file.toLowerCase()))
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    )
    .map((file) => `/images/projects/${slug}/${file}`);
}
