import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { profile } from "@/data/portfolio";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
import { JsonLd } from "@/components/JsonLd";
import { projectSchema, projectUrls, siteName } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const { url, image } = projectUrls(project);
  const title = project.title.id;
  const description = project.description.id;
  const shareTitle = `${title} | ${profile.name}`;
  const images = [
    {
      url: image,
      alt: `${title} · ${project.previewLabel}`,
      width: 1280,
      height: 720,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      siteName,
      title: shareTitle,
      description,
      url,
      type: "website",
      locale: "id_ID",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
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
    <>
      <JsonLd data={projectSchema(projects[i])} />
      <ProjectDetailClient
        key={slug}
        project={projects[i]}
        prev={link(i - 1)}
        next={link(i + 1)}
      />
    </>
  );
}
