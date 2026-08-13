import fs from "fs";
import path from "path";

/**
 * True if the given public-relative path (e.g. "/images/projects/x/hero.jpg")
 * exists on disk under /public. Used everywhere a project might have
 * real photography or video: if the file's there, render it; if not,
 * fall back to the accent-tinted placeholder. This is the whole
 * mechanism behind "drop a file in the right folder and it just
 * works" — there is no separate "publish" step or image registry to
 * update.
 *
 * Build-time only — every route in this project is statically
 * generated, so this check runs once per build, never per-request.
 */
export function fileExists(publicPath?: string): boolean {
  if (!publicPath) return false;
  const fullPath = path.join(process.cwd(), "public", publicPath);
  try {
    return fs.existsSync(fullPath);
  } catch {
    return false;
  }
}
