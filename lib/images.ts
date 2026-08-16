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
 * it, sorted alphabetically, EXCLUDING any file named "hero.*" (that's
 * reserved for the explicit heroImage field). This is the whole
 * mechanism behind "drop files in the folder, no code changes" — there
 * is no separate registry or frontmatter list for the main gallery.
 *
 * Sorted alphabetically so a content editor can control display order
 * with filename prefixes (01-, 02-, ...) without needing to touch
 * anything else. Returns an empty array (not a placeholder) if the
 * folder doesn't exist or is empty — the caller decides whether that
 * means "render nothing" or "show a placeholder."
 */
export function getProjectGalleryImages(slug: string, exclude: string[] = []): string[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!fs.existsSync(dir)) return [];

  const excluded = new Set(exclude.map((file) => file.trim().toLowerCase()));

  return fs
    .readdirSync(dir)
    .filter((file) => GALLERY_EXTENSIONS.includes(path.extname(file).toLowerCase()))
    .filter((file) => !/^hero\./i.test(file))
    .filter((file) => !excluded.has(file.toLowerCase()))
    .sort()
    .map((file) => `/images/projects/${slug}/${file}`);
}

