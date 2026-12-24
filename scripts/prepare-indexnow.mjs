import { writeFileSync } from "node:fs";

// The verification file must be reachable by IndexNow, but its location
// stays out of the public repository and the sitemap.
const key = process.env.INDEXNOW_KEY?.trim();
if (key) {
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error("Invalid INDEXNOW_KEY format");
  }
  writeFileSync(`public/indexnow-${key}.txt`, key, "utf8");
}
