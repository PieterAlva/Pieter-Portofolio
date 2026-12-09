"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Terminal,
  Radio,
  Cpu,
} from "lucide-react";
import { COMMS_LINKS, OPERATOR_METADATA } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="core-sys"
      className="relative overflow-hidden border-b border-[#438BFF]/15 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Identity & Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#42D9E8]/35 bg-[#101827]/90 px-3.5 py-1.5 font-mono text-xs tracking-wider text-[#42D9E8]">
            <Cpu className="h-3.5 w-3.5" />
            <span>CORE_SYS // DESIGN. DEVELOP. INNOVATE.</span>
          </div>

          <h1 className="font-sans text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
            <span className="block text-[#438BFF]">PIETER {"//"}</span>
            <span className="mt-1 block">ALVA PRADANA</span>
          </h1>

          <p className="mt-3 font-mono text-sm font-semibold tracking-[0.18em] text-[#42D9E8] sm:text-base">
            DESIGN &amp; DEVELOP.
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Software Engineering student exploring the intersection of
            technology, creativity, and digital innovation. Building meaningful
            experiences through web development, mobile applications, and
            interactive games.
          </p>

          {/* Technical Metadata Terminal Block */}
          <div className="terminal-panel mt-7 rounded-xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#438BFF]/20 pb-2 font-mono text-[11px] text-[#94A3B8]">
              <span className="flex items-center gap-2 text-[#42D9E8]">
                <Terminal className="h-3.5 w-3.5" />
                SYSTEM_TELEMETRY
              </span>
              <span>NODE: SURAKARTA_ID</span>
            </div>
            <dl className="grid gap-2 font-mono text-xs sm:grid-cols-2 sm:gap-x-6">
              {OPERATOR_METADATA.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#438BFF]/10 py-1 last:border-b-0 sm:last:border-b"
                >
                  <dt className="text-[#94A3B8]">{item.key}:</dt>
                  <dd
                    className={
                      item.highlight
                        ? "inline-flex items-center gap-1.5 font-semibold text-emerald-400"
                        : "font-medium text-[#F5F7FA]"
                    }
                  >
                    {item.highlight && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    )}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#project-archive"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#080D18] shadow-[0_0_24px_-4px_rgba(66,217,232,0.55)] transition hover:brightness-110"
            >
              ACCESS PROJECT ARCHIVE
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#comms"
              className="inline-flex items-center gap-2 rounded-lg border border-[#438BFF]/40 bg-[#101827] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#F5F7FA] transition hover:border-[#42D9E8] hover:text-[#42D9E8]"
            >
              <Radio className="h-4 w-4 text-[#42D9E8]" />
              ESTABLISH COMMS
            </Link>

            <a
              href={COMMS_LINKS.cvUrl}
              download="CV-Pieter-Alva-Pradana.txt"
              className="inline-flex items-center gap-2 rounded-lg border border-[#94A3B8]/30 bg-transparent px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[#94A3B8] transition hover:border-[#F5F7FA]/60 hover:text-[#F5F7FA]"
            >
              <Download className="h-4 w-4" />
              DOWNLOAD CV
            </a>
          </div>
        </motion.div>

        {/* Right Column: 3D Holographic Core Artwork */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="terminal-panel relative overflow-hidden rounded-2xl p-3">
            <div className="mb-2.5 flex items-center justify-between px-2 font-mono text-[11px] text-[#94A3B8]">
              <span className="text-[#42D9E8]">VISUAL_CORE // 3D_ARCH</span>
              <span>RES: VECTOR_HD</span>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-[#438BFF]/25 bg-[#080D18]">
              <Image
                src="/images/hero-core.svg"
                alt="Futuristic 3D holographic command core representing Pieter Digital Architect system"
                width={640}
                height={640}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
