import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = "https://pieter-portofolio.vercel.app";
  return [
    { url },
    ...projects.map((p) => ({ url: url + "/projects/" + p.slug })),
  ];
}
