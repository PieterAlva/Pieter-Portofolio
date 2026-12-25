import type { MetadataRoute } from "next";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { projectUrls, siteUrl } from "@/lib/seo";
// Dates of the profile revision and the project cover update, independent of builds.
const profileUpdated = "2026-12-25";
const coversUpdated = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.url,
      lastModified: profileUpdated,
      images: [siteUrl(profile.photo)],
    },
    ...projects.map((project) => {
      const { url, image } = projectUrls(project);
      return { url, lastModified: coversUpdated, images: [image] };
    }),
  ];
}
