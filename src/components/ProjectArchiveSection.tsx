"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { galleryProjects } from "@/data/projects";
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
        <div className="gallery" key={filter}>
          {galleryProjects.map((p) =>
            filter === "All" || filter === p.category ? (
              <article
                key={p.slug}
                className={p.featured ? "featured" : undefined}
                onPointerMove={trackPointer}
                onPointerLeave={resetPointer}
              >
                <Link href={"/projects/" + p.slug} prefetch={false}>
                  <ProjectPreview project={p} />
                  <div className="project-info">
                    {p.featured && <OrbitBackdrop />}
                    <small>
                      {p.category} · {p.year}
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
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
