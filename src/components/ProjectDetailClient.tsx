"use client";

import Link from "next/link";
import Image from "next/image";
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
import { ProjectPreview } from "@/components/ProjectPreview";
import { usePreferences } from "@/components/PreferencesProvider";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectDetailClientProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
  hasCustomImage?: boolean;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
  hasCustomImage = false,
}: ProjectDetailClientProps) {
  const { lang } = usePreferences();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#project-archive"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === "id" ? "Kembali ke Daftar Proyek" : "Back to Projects"}
        </Link>

        <span className="text-xs font-medium text-[var(--accent-cyan)]">
          {project.year} · {project.role}
        </span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glow)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono text-xs text-[var(--accent-cyan)]">
          <Terminal className="h-3.5 w-3.5" />
          {project.category}
        </span>
        <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {project.longDescription[lang]}
        </p>
      </div>

      {/* Main Project Image / Preview */}
      <div className="terminal-panel mb-10 overflow-hidden rounded-2xl p-3">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950">
          {hasCustomImage ? (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              priority
              className="object-cover"
            />
          ) : (
            <ProjectPreview slug={project.slug} />
          )}
        </div>
      </div>

      {/* Metadata & Links */}
      <div className="mb-10 grid gap-6 lg:grid-cols-12">
        <div className="terminal-panel rounded-2xl p-6 lg:col-span-8">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {lang === "id"
                ? "Fitur Utama & Implementasi"
                : "Key Features & Implementation"}
            </span>
          </div>
          <ul className="space-y-3 text-sm leading-relaxed text-[var(--text-primary)]">
            {project.highlights[lang].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
              <Layers className="h-4 w-4" />
              <span>
                {lang === "id" ? "Arsitektur Sistem" : "System Architecture"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {project.architecture[lang]}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="terminal-panel rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
              <Cpu className="h-4 w-4" />
              <span>{lang === "id" ? "Informasi Proyek" : "Project Info"}</span>
            </div>
            <dl className="space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">ROLE</dt>
                <dd className="text-[var(--text-primary)]">{project.role}</dd>
              </div>
              <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">YEAR</dt>
                <dd className="text-[var(--text-primary)]">{project.year}</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="text-[var(--text-muted)]">TYPE</dt>
                <dd className="text-[var(--accent-cyan)]">
                  {project.shortTag[lang]}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                TECH_STACK
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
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
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                <GithubIcon className="h-4 w-4" />
                {lang === "id" ? "Lihat di GitHub" : "View on GitHub"}
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                {lang === "id" ? "Lihat Demo" : "Live Demo"}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Previous / Next Navigation */}
      <div className="grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2">
        <Link
          href={`/projects/${prevProject.slug}`}
          className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-xl p-4"
        >
          <div className="flex items-center gap-3">
            <ArrowLeft className="h-4 w-4 text-[var(--accent-cyan)]" />
            <div>
              <p className="text-[11px] text-[var(--text-muted)]">
                {lang === "id" ? "Proyek Sebelumnya" : "Previous Project"}
              </p>
              <p className="font-sans text-sm font-semibold text-[var(--text-primary)]">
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
              <p className="text-[11px] text-[var(--text-muted)]">
                {lang === "id" ? "Proyek Berikutnya" : "Next Project"}
              </p>
              <p className="font-sans text-sm font-semibold text-[var(--text-primary)]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--accent-cyan)]" />
          </div>
        </Link>
      </div>
    </main>
  );
}
