"use client";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { usePreferences } from "./PreferencesProvider";

export function ProjectPreview({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const [ready, setReady] = useState(false);
  const { en } = usePreferences();
  const drive = process.env.NEXT_PUBLIC_DRIVE_COVERS === "1";
  return (
    <div className="cover">
      <Image
        fill
        unoptimized
        preload={priority}
        src={"/images/projects/" + project.file}
        alt={project.title[en ? "en" : "id"]}
      />
      {drive && (
        <Image
          fill
          unoptimized
          loading="lazy"
          fetchPriority="low"
          src={"/api/cover/" + project.slug + "?v=2"}
          alt=""
          style={{ opacity: ready ? 1 : 0 }}
          onLoad={() => setReady(true)}
          onError={() => setReady(false)}
        />
      )}
    </div>
  );
}
