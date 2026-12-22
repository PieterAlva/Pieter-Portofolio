import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");

export function resolvePublicImage(
  preferredPath: string,
  fallbackPath: string
): string {
  const fullPath = path.join(PUBLIC_DIR, preferredPath.replace(/^\//, ""));
  return fs.existsSync(fullPath) ? preferredPath : fallbackPath;
}

export function getAvailableProjectImages(thumbnails: string[]): string[] {
  return thumbnails.filter((thumb) => {
    const fullPath = path.join(PUBLIC_DIR, thumb.replace(/^\//, ""));
    return fs.existsSync(fullPath);
  });
}
