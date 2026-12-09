"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Server,
  Layers,
  Cpu,
  Network,
  Code2,
  Atom,
  Palette,
  Sparkles,
  Smartphone,
  Terminal,
  Tablet,
  Flame,
  Database,
  HardDrive,
  Cloud,
  FileCode2,
  PenTool,
  LayoutGrid,
  GitBranch,
  Gamepad2,
  GitCommitHorizontal,
  Rocket,
  Wrench,
} from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  server: Server,
  layers: Layers,
  cpu: Cpu,
  network: Network,
  code: Code2,
  atom: Atom,
  palette: Palette,
  sparkles: Sparkles,
  smartphone: Smartphone,
  terminal: Terminal,
  tablet: Tablet,
  flame: Flame,
  database: Database,
  "hard-drive": HardDrive,
  cloud: Cloud,
  "file-code": FileCode2,
  figma: PenTool,
  layout: LayoutGrid,
  "git-branch": GitBranch,
  gamepad: Gamepad2,
  "git-commit": GitCommitHorizontal,
  "gamepad-2": Gamepad2,
  rocket: Rocket,
  wrench: Wrench,
};

export function TechStackSection() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>("all");

  const visibleGroups =
    selectedGroupId === "all"
      ? TECH_STACK
      : TECH_STACK.filter((g) => g.id === selectedGroupId);

  return (
    <section
      id="tech-stack"
      className="border-b border-[#438BFF]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#42D9E8]">
              TECH_STACK {"//"} SYSTEM_MODULES
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              TECHNICAL CAPABILITIES
            </h2>
          </div>

          {/* Interactive Module Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedGroupId("all")}
              className={`rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-wider transition ${
                selectedGroupId === "all"
                  ? "border-[#42D9E8] bg-[#42D9E8]/15 text-[#42D9E8]"
                  : "border-[#438BFF]/25 bg-[#101827] text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              ALL_MODULES
            </button>
            {TECH_STACK.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroupId(group.id)}
                className={`rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-wider transition ${
                  selectedGroupId === group.id
                    ? "border-[#42D9E8] bg-[#42D9E8]/15 text-[#42D9E8]"
                    : "border-[#438BFF]/25 bg-[#101827] text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="terminal-panel terminal-panel-hover flex flex-col rounded-2xl p-6"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#438BFF]/15 pb-3">
                <span className="font-mono text-[11px] text-[#42D9E8]">
                  {group.code}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#438BFF]" />
              </div>

              <h3 className="font-sans text-xl font-bold text-[#F5F7FA]">
                {group.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                {group.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {group.items.map((tech) => {
                  const IconComponent = ICON_MAP[tech.iconKey] ?? Code2;
                  return (
                    <div
                      key={tech.name}
                      className="group flex items-center gap-3 rounded-xl border border-[#438BFF]/20 bg-[#080D18]/80 px-3 py-2.5 transition hover:border-[#42D9E8]/50"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#438BFF]/25 bg-[#101827] text-[#42D9E8] transition group-hover:scale-105">
                        <IconComponent className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-sans text-xs font-semibold text-[#F5F7FA]">
                          {tech.name}
                        </p>
                        <p className="truncate font-mono text-[10px] text-[#94A3B8]">
                          {tech.tag}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
