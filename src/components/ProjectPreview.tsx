"use client";
import Image from "next/image";
import { useState } from "react";
import {
  Wrench,
  BookOpenCheck,
  ClipboardList,
  GraduationCap,
  Pill,
  Utensils,
  Car,
  Apple,
  Fish,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { usePreferences } from "./PreferencesProvider";
const art = [
  [Wrench, "#ffb96d", "#5d2814"],
  [BookOpenCheck, "#bcb8ff", "#302855"],
  [ClipboardList, "#91ded3", "#133f40"],
  [GraduationCap, "#a6c6ff", "#182d54"],
  [Pill, "#aee0b5", "#183c2d"],
  [Utensils, "#ffdb7e", "#723a08"],
  [Car, "#ff9f93", "#58171b"],
  [Apple, "#d6e887", "#3b4813"],
  [Fish, "#77deea", "#0d3b5a"],
] as const;
export function ProjectPreview({
  project,
  index,
  priority = false,
}: {
  project: Project;
  index: number;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const { en } = usePreferences();
  const [Icon, color, background] = art[index];
  const drive = process.env.NEXT_PUBLIC_DRIVE_COVERS === "1";
  return (
    <div className="cover" style={{ color, background }}>
      <div className="poster" aria-hidden>
        <i>
          {project.category} / 0{index + 1}
        </i>
        <strong>{project.cover}</strong>
        <Icon strokeWidth={1.2} />
      </div>
      {drive && !failed && (
        <Image
          fill
          unoptimized
          preload={priority}
          src={"/api/cover/" + project.slug}
          alt={project.title[en ? "en" : "id"]}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
