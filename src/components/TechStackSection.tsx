import {
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siPhp,
  siLaravel,
  siFlutter,
  siDart,
  siFirebase,
  siMysql,
  siGooglesheets,
  siFigma,
  siGit,
  siGithub,
  siPostman,
  siVercel,
  siUnity,
  siNodedotjs,
  siSqlite,
} from "simple-icons";
import { Cloud, Network, PenTool, CodeXml, Brush } from "lucide-react";
import { Localized } from "./Localized";

import type { CSSProperties } from "react";

const groups = [
  [
    "Frontend",
    "Frontend",
    [
      siHtml5,
      siCss,
      siJavascript,
      siTypescript,
      siReact,
      siNextdotjs,
      siTailwindcss,
    ],
  ],
  [
    "Backend",
    "Backend",
    [siPhp, siLaravel, siNodedotjs, { title: "REST API", Icon: Network }],
  ],
  ["Aplikasi mobile", "Mobile development", [siFlutter, siDart, siFirebase]],
  [
    "Basis data",
    "Databases",
    [siMysql, siSqlite, { title: "Firestore", Icon: Cloud }, siGooglesheets],
  ],
  [
    "Desain",
    "Design",
    [
      siFigma,
      { title: "Canva", Icon: Brush },
      { title: "UI/UX Design", Icon: PenTool },
    ],
  ],
  [
    "Alat pengembangan",
    "Developer tools",
    [
      { title: "Visual Studio Code", Icon: CodeXml },
      siGit,
      siGithub,
      siPostman,
      siVercel,
      siUnity,
    ],
  ],
] as const;

export function TechStackSection() {
  return (
    <section className="wrap section" id="tech-stack">
      <h2>
        <Localized id="Keahlian" en="Skills" />
        <span>.</span>
      </h2>
      <div className="skills" id="technology-groups">
        {groups.map(([id, en, items], groupIndex) => (
          <div key={id} style={{ "--phase": (groupIndex * 0.85 - 6) + "s" } as CSSProperties}>
            <h3>
              <Localized id={id} en={en} />
            </h3>
            <ul>
              {items.map((item, index) => (
                <li
                  key={item.title}
                  style={
                    {
                      "--delay": index * 0.24 + "s",
                      "--brand":
                        "hex" in item && item.hex !== "000000"
                          ? "#" + item.hex
                          : "currentColor",
                    } as CSSProperties
                  }
                >
                  {"Icon" in item ? (
                    <item.Icon />
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d={item.path} />
                    </svg>
                  )}
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
