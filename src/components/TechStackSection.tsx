import {
  siAutocad,
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siPhp,
  siLaravel,
  siCodeigniter,
  siFlutter,
  siKotlin,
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
import {
  Lathe, Mill, Cnc, SolidModel, Toolpath, FirstAngle, ThirdAngle,
} from "./EngineeringIcons";
import { Localized } from "./Localized";
import { OrbitBackdrop } from "./OrbitBackdrop";

import type { CSSProperties } from "react";

const monochrome = new Set(["000000", siGithub.hex, siUnity.hex]);

export const groups = [
  [
    "Frontend",
    "Frontend",
    [siHtml5, siCss, siJavascript, siTypescript, siNextdotjs, siTailwindcss],
  ],
  [
    "Framework & Teknologi",
    "Frameworks & Technologies",
    [
      siLaravel,
      siCodeigniter,
      { ...siReact, title: "React.JS" },
      siFlutter,
      siKotlin,
    ],
  ],
  [
    "Backend",
    "Backend",
    [siPhp, siNodedotjs, { title: "REST API", Icon: Network }],
  ],
  ["Aplikasi mobile", "Mobile development", [siDart, siFirebase]],
  [
    "Basis data",
    "Databases",
    [siMysql, siSqlite, { title: "Firestore", Icon: Cloud }, siGooglesheets],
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
    "Pemesinan",
    "Machining",
    [
      { title: "Mesin bubut", en: "Lathe", Icon: Lathe, hex: "26C9AC" },
      { title: "Mesin frais (milling)", en: "Milling machine", Icon: Mill, hex: "56AEFF" },
      { title: "Simulasi CNC", en: "CNC simulation", Icon: Cnc, hex: "FFB332" },
    ],
  ],
  [
    "CAD/CAM",
    "CAD/CAM",
    [
      siAutocad,
      { title: "SOLIDWORKS", Icon: SolidModel, hex: "F74640" },
      { title: "Mastercam", Icon: Toolpath, hex: "FF9824" },
    ],
  ],
  [
    "Gambar teknik",
    "Technical drawing",
    [
      { title: "Proyeksi Eropa", en: "First-angle projection", Icon: FirstAngle, hex: "54B6FF" },
      { title: "Proyeksi Amerika", en: "Third-angle projection", Icon: ThirdAngle, hex: "AC89FF" },
    ],
  ],
] as const;

export function TechStackSection() {
  return (
    <section className="wrap section" id="tech-stack">
      <div className="section-heading">
        <h2>
          <Localized id="Keahlian" en="Skills" />
          <span>.</span>
        </h2>
        <OrbitBackdrop />
      </div>
      <div className="skills" id="technology-groups">
        {groups.map(([id, en, items], groupIndex) => (
          <div
            key={id}
            style={{
              "--phase": -groupIndex * 0.83 + "s",
              "--items": items.length,
            } as CSSProperties}
          >
            <h3>
              <Localized id={id} en={en} />
            </h3>
            <ul>
              {items.map((item, index) => (
                <li
                  key={item.title}
                  style={
                    {
                      "--delay": index * 0.42 + "s",
                      "--brand":
                        "hex" in item && !monochrome.has(item.hex)
                          ? "#" + item.hex
                          : "var(--text)",
                    } as CSSProperties
                  }
                >
                  <span className="skill-logo" aria-hidden="true">
                    {"Icon" in item ? (
                      <item.Icon />
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d={item.path} />
                      </svg>
                    )}
                  </span>
                  {"en" in item ? (
                    <Localized id={item.title} en={item.en} />
                  ) : (
                    item.title
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
