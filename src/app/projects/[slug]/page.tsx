import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Cpu,
  CheckCircle2,
  Layers,
  Terminal,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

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
    description: project.description,
    openGraph: {
      title: `${project.title} — Pieter Alva Pradana`,
      description: project.description,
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
  const isTinyPredators = project.slug === "tiny-predators";

  return (
    <div className="relative min-h-screen bg-[#080D18] text-[#F5F7FA]">
      <div className="bg-tech-grid pointer-events-none fixed inset-0 z-0 opacity-70" />
      <div className="bg-core-radial pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#project-archive"
              className="inline-flex items-center gap-2 rounded-lg border border-[#438BFF]/30 bg-[#101827] px-3.5 py-2 font-mono text-xs text-[#94A3B8] transition hover:border-[#42D9E8] hover:text-[#42D9E8]"
            >
              <ArrowLeft className="h-4 w-4" />
              RETURN_TO_ARCHIVE
            </Link>

            <span className="font-mono text-xs text-[#42D9E8]">
              {project.code} {"//"} {project.year}
            </span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42D9E8]/35 bg-[#101827] px-3.5 py-1 font-mono text-xs text-[#42D9E8]">
              <Terminal className="h-3.5 w-3.5" />
              {project.category}
            </span>
            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {project.longDescription}
            </p>
          </div>

          {/* Main Visual */}
          <div className="terminal-panel mb-10 overflow-hidden rounded-2xl p-3">
            <div className="overflow-hidden rounded-xl border border-[#438BFF]/25 bg-[#080D18]">
              <Image
                src={
                  isTinyPredators
                    ? "/images/tiny-predators-banner.svg"
                    : project.thumbnail
                }
                alt={`${project.title} visual showcase`}
                width={1200}
                height={540}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Metadata & Links */}
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="terminal-panel rounded-2xl p-6 lg:col-span-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#42D9E8]">
                <CheckCircle2 className="h-4 w-4" />
                <span>KEY_FEATURES &amp; IMPLEMENTATION</span>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-[#F5F7FA]/90">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#42D9E8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#438BFF]/15 pt-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[#438BFF]">
                  <Layers className="h-4 w-4" />
                  <span>SYSTEM_ARCHITECTURE</span>
                </div>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {project.architecture}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-4">
              <div className="terminal-panel rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#42D9E8]">
                  <Cpu className="h-4 w-4" />
                  <span>PROJECT_METADATA</span>
                </div>
                <dl className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-[#438BFF]/10 pb-2">
                    <dt className="text-[#94A3B8]">ROLE</dt>
                    <dd className="text-[#F5F7FA]">{project.role}</dd>
                  </div>
                  <div className="flex justify-between border-b border-[#438BFF]/10 pb-2">
                    <dt className="text-[#94A3B8]">YEAR</dt>
                    <dd className="text-[#F5F7FA]">{project.year}</dd>
                  </div>
                  <div className="flex justify-between pb-1">
                    <dt className="text-[#94A3B8]">TYPE</dt>
                    <dd className="text-[#42D9E8]">{project.shortTag}</dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <p className="mb-2.5 font-mono text-[11px] text-[#94A3B8]">
                    TECH_STACK
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#438BFF]/25 bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#F5F7FA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#438BFF]/40 bg-[#080D18] px-4 py-2.5 font-mono text-xs font-semibold text-[#F5F7FA] transition hover:border-[#42D9E8] hover:text-[#42D9E8]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GITHUB_REPOSITORY
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-4 py-2.5 font-mono text-xs font-semibold text-[#080D18] transition hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    LIVE_DEMO
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Special Underwater Gallery for Tiny Predators */}
          {isTinyPredators && (
            <div className="mb-12 rounded-3xl border border-cyan-300/35 bg-gradient-to-br from-sky-900/70 via-cyan-950/80 to-slate-950 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-wider text-cyan-300">
                UNITY_2D // GAMEPLAY_GALLERY
              </p>
              <h2 className="mt-1 font-sans text-2xl font-bold text-white">
                Underwater Reef Gameplay Previews
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950/70 p-2.5">
                  <Image
                    src="/images/tiny-predators-gameplay-1.svg"
                    alt="Tiny Predators feeding frenzy and level growth HUD"
                    width={800}
                    height={450}
                    className="h-auto w-full rounded-xl"
                  />
                  <p className="mt-2 px-2 font-mono text-xs text-cyan-200">
                    FEEDING FRENZY &amp; SIZE GROWTH
                  </p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950/70 p-2.5">
                  <Image
                    src="/images/tiny-predators-gameplay-2.svg"
                    alt="Tiny Predators dash boost and apex predator alert"
                    width={800}
                    height={450}
                    className="h-auto w-full rounded-xl"
                  />
                  <p className="mt-2 px-2 font-mono text-xs text-amber-200">
                    DASH BOOST &amp; PREDATOR EVASION
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div className="grid gap-4 border-t border-[#438BFF]/20 pt-8 sm:grid-cols-2">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <ArrowLeft className="h-4 w-4 text-[#42D9E8]" />
                <div>
                  <p className="font-mono text-[10px] text-[#94A3B8]">
                    PREVIOUS_RECORD
                  </p>
                  <p className="font-sans text-sm font-semibold text-[#F5F7FA]">
                    {prevProject.title}
                  </p>
                </div>
              </div>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-xl p-4 text-right sm:justify-end"
            >
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-mono text-[10px] text-[#94A3B8]">
                    NEXT_RECORD
                  </p>
                  <p className="font-sans text-sm font-semibold text-[#F5F7FA]">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#42D9E8]" />
              </div>
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
