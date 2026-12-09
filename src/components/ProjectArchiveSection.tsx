"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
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

  const filtered =
    activeCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="project-archive"
      className="border-b border-[#438BFF]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#42D9E8]">
              PROJECT_ARCHIVE {"//"} DATABASE_INDEX
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              FEATURED ENGINEERING ARCHIVE
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
              {PROJECTS.length} documented systems across web platforms, mobile
              utilities, and Unity 2D game development. Select any record to
              inspect its architecture.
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
                      ? "border-[#42D9E8] bg-[#42D9E8]/15 text-[#42D9E8] shadow-[0_0_16px_-4px_rgba(66,217,232,0.45)]"
                      : "border-[#438BFF]/25 bg-[#101827] text-[#94A3B8] hover:border-[#438BFF]/60 hover:text-[#F5F7FA]"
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
              {/* Thumbnail */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/10] overflow-hidden border-b border-[#438BFF]/20 bg-[#080D18]"
              >
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} preview`}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-md border border-[#42D9E8]/40 bg-[#080D18]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#42D9E8] backdrop-blur-sm">
                  {project.code}
                </span>
                <span className="absolute top-3 right-3 rounded-md border border-[#438BFF]/35 bg-[#080D18]/85 px-2.5 py-1 font-mono text-[10px] text-[#94A3B8] backdrop-blur-sm">
                  {project.year}
                </span>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-[#438BFF]">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>{project.category}</span>
                </div>

                <h3 className="font-sans text-xl font-bold text-[#F5F7FA] transition group-hover:text-[#42D9E8]">
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#438BFF]/25 bg-[#080D18]/90 px-2.5 py-1 font-mono text-[11px] text-[#F5F7FA]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-[#438BFF]/15 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#42D9E8] transition hover:text-[#F5F7FA]"
                  >
                    VIEW DETAILS
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#438BFF]/25 bg-[#080D18] text-[#94A3B8] transition hover:border-[#42D9E8] hover:text-[#F5F7FA]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#438BFF]/25 bg-[#080D18] text-[#94A3B8] transition hover:border-[#42D9E8] hover:text-[#F5F7FA]"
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
