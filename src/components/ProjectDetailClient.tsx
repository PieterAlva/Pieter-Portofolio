"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { profile } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { ProjectPreview } from "./ProjectPreview";
import { OrbitBackdrop } from "./OrbitBackdrop";
type Adjacent = Pick<Project, "title" | "slug">;
export function ProjectDetailClient({
  project: p,
  prev,
  next,
}: {
  project: Project;
  prev: Adjacent;
  next: Adjacent;
}) {
  const { en } = usePreferences(),
    lang = en ? "en" : "id";
  const sections = [
    [en ? "Background" : "Latar belakang", p.problem[lang]],
    [en ? "Goal" : "Tujuan", p.goal[lang]],
    [en ? "Solution" : "Solusi", p.solution[lang]],
    [
      en ? "Key features" : "Fitur utama",
      <ul key="features">
        {p.features[lang].map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>,
    ],
    [en ? "Technology" : "Teknologi", p.stack.join(" · ")],
    [
      en ? "Contribution" : "Kontribusi",
      <span key="contribution">
        <Link className="contributor" href="/#bio-data">{profile.name}</Link>
        {" · "}{p.role}
        {p.collaboration && " · " + p.collaboration[lang]}
      </span>,
    ],
  ] as const;
  return (
    <main id="main" className="wrap detail">
      <Link href="/#project-archive">
        <ArrowLeft size={19} />
        {en ? "All projects" : "Daftar proyek"}
      </Link>
      <div className="lead">
        <OrbitBackdrop />
        <small>
          {p.category} · {p.year} · {p.previewLabel}
        </small>
        <h1>{p.title[lang]}</h1>
        <p>{p.description[lang]}</p>
      </div>
      <ProjectPreview project={p} priority />
      {sections.map(([heading, content]) => (
        <section className="split" key={heading}>
          <h2>{heading}</h2>
          <div>{content}</div>
        </section>
      ))}
      <div className="adjacent">
        {[prev, next].map(({ title, slug }, i) => (
          <Link key={slug} href={"/projects/" + slug}>
            <small>
              {i
                ? en
                  ? "Next"
                  : "Berikutnya"
                : en
                  ? "Previous"
                  : "Sebelumnya"}
            </small>
            {i ? <ArrowRight /> : <ArrowLeft />}
            {title[lang]}
          </Link>
        ))}
      </div>
    </main>
  );
}
