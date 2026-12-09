"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectPreview } from "@/components/ProjectPreview";
import { usePreferences } from "@/components/PreferencesProvider";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";

const CATEGORIES: ("ALL" | ProjectCategory)[] = [
  "ALL",
  "WEB DEVELOPMENT",
  "MOBILE DEVELOPMENT",
  "GAME DEVELOPMENT",
];

export function ProjectArchiveSection() {
  const [activeCategory, setActiveCategory] = useState<
    "ALL" | ProjectCategory
  >("ALL");
  const { lang } = usePreferences();

  const filtered =
    activeCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="project-archive"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-cyan)]">
              PROJECT_ARCHIVE {"//"} DATABASE_INDEX
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {lang === "id"
                ? "ARSIP PROYEK UNGGULAN"
                : "FEATURED ENGINEERING ARCHIVE"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
              {lang === "id"
                ? `${PROJECTS.length} sistem terdokumentasi di bidang pengembangan web, aplikasi mobile, dan game Unity 2D. Pilih proyek untuk melihat detail arsitekturnya.`
                : `${PROJECTS.length} documented systems across web platforms, mobile utilities, and Unity 2D game development. Select any record to inspect its architecture.`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs tracking-wider transition ${
                    isSelected
                      ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--accent-blue)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="terminal-panel terminal-panel-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Realistic Product UI Preview */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/10] overflow-hidden border-b border-[var(--border-subtle)] bg-slate-950"
              >
                <div className="h-full w-full transition duration-300 group-hover:scale-[1.02]">
                  <ProjectPreview slug={project.slug} compact />
                </div>
                <span className="absolute bottom-2.5 left-2.5 rounded-md border border-cyan-400/40 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-cyan-300 backdrop-blur-sm">
                  {project.code}
                </span>
                <span className="absolute bottom-2.5 right-2.5 rounded-md border border-blue-400/35 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
                  {project.year}
                </span>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-[var(--accent-blue)]">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>{project.category}</span>
                </div>

                <h3 className="font-sans text-xl font-bold text-[var(--text-primary)] transition group-hover:text-[var(--accent-cyan)]">
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description[lang]}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-cyan)] transition hover:text-[var(--text-primary)]"
                  >
                    {lang === "id" ? "LIHAT DETAIL" : "VIEW DETAILS"}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--text-muted)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--text-muted)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
