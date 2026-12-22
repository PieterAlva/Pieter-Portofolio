import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
import { getAvailableProjectImages } from "@/lib/media";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — PIETER // DIGITAL ARCHITECT",
    };
  }

  return {
    title: `${project.title} (${project.code}) — PIETER // DIGITAL ARCHITECT`,
    description: project.description.en,
    openGraph: {
      title: `${project.title} — Pieter Alva Pradana`,
      description: project.description.en,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const hasCustomImage =
    getAvailableProjectImages([project.thumbnail]).length > 0;

  return (
    <div className="relative min-h-screen bg-[var(--bg-deep)] text-[var(--text-primary)]">
      <div className="bg-tech-grid pointer-events-none fixed inset-0 z-0 opacity-70" />
      <div className="bg-core-radial pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <ProjectDetailClient
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
          hasCustomImage={hasCustomImage}
        />
        <Footer />
      </div>
    </div>
  );
}
