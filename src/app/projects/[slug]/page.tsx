import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const title = project.title.id,
    description = project.description.id,
    url = "/projects/" + slug;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images:
        process.env.NEXT_PUBLIC_DRIVE_COVERS === "1"
          ? ["/api/cover/" + slug]
          : ["/images/pieter-profile.jpg"],
    },
    twitter: { card: "summary", title, description },
  };
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const link = (n: number) => {
    const { slug, title } = projects[(n + projects.length) % projects.length];
    return { slug, title };
  };
  return (
    <ProjectDetailClient
      key={slug}
      project={projects[i]}
      index={i}
      prev={link(i - 1)}
      next={link(i + 1)}
    />
  );
}
