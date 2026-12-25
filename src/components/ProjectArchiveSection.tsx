"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectsByYear } from "@/data/projects";
import { OrbitBackdrop } from "./OrbitBackdrop";
import { usePreferences } from "./PreferencesProvider";
import { ProjectPreview } from "./ProjectPreview";
import { resetPointer, trackPointer } from "./pointerMotion";
export function ProjectArchiveSection() {
  const { en } = usePreferences();
  const lang = en ? "en" : "id";
  const [filter, setFilter] = useState("All");
  return (
    <section id="project-archive" className="band">
      <div className="section wrap">
        <div className="archive">
          <h2>
            {en ? "Projects" : "Proyek"}
            <span>.</span>
          </h2>
          <OrbitBackdrop />
          <div
            className="filters"
            aria-label={en ? "Project category" : "Kategori proyek"}
            role="group"
          >
            {["All", "Website", "Mobile", "Game"].map((name) => (
              <button
                key={name}
                aria-pressed={name === filter}
                onClick={() => setFilter(name)}
              >
                {name === "All" && !en ? "Semua" : name}
              </button>
            ))}
          </div>
        </div>
        {projectsByYear(filter).map(([year, projects]) => (
          <div
            className="project-year"
            id={"projects-" + year}
            role="group"
            aria-label={year}
            key={filter + year}
          >
            <div className="year-label" aria-hidden="true">{year}</div>
            <div className="gallery">
              {projects.map((p) => (
                <article
                  key={p.slug}
                  onPointerMove={trackPointer}
                  onPointerLeave={resetPointer}
                >
                  <Link href={"/projects/" + p.slug} prefetch={false}>
                    <ProjectPreview project={p} />
                    <div className="project-info">
                      <small>
                        {p.category} · {p.year} · {p.previewLabel}
                      </small>
                      <h3>{p.title[lang]}</h3>
                      <p>{p.description[lang]}</p>
                      <div className="stack">
                        {p.stack.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                      <div className="role">
                        {p.role}
                        {p.collaboration && " · " + p.collaboration[lang]}
                      </div>
                      <b>
                        {en ? "View details" : "Lihat Detail"}{" "}
                        <ArrowUpRight size={18} />
                      </b>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
