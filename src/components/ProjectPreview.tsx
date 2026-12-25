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
        preload={priority}
        loading={priority ? undefined : "lazy"}
        sizes={
          priority
            ? "(max-width: 1066px) 90vw, 960px"
            : "auto, (max-width: 659px) 90vw, (max-width: 1315px) 45vw, 554px"
        }
        src={"/images/projects/" + project.file}
        alt={project.title[en ? "en" : "id"]}
      />
      {drive && (
        <Image
          fill
          unoptimized
          loading="lazy"
          fetchPriority="low"
          src={"/api/cover/" + project.slug + "?v=" + project.file}
          alt=""
          style={{ opacity: ready ? 1 : 0 }}
          onLoad={() => setReady(true)}
          onError={() => setReady(false)}
        />
      )}
    </div>
  );
}
