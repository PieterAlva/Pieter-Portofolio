import type { MetadataRoute } from "next";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { projectUrls, siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url, images: [siteUrl(profile.photo)] },
    ...projects.map((project) => {
      const { url, image } = projectUrls(project);
      return { url, images: [image] };
    }),
  ];
}
