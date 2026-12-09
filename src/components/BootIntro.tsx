"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, SkipForward, CheckCircle2 } from "lucide-react";

const BOOT_LINES = [
  "INITIALIZING PIETER_SYSTEM...",
  "LOADING CORE MODULES...",
  "CONNECTING DIGITAL ARCHIVE...",
  "LOADING PROJECT DATABASE...",
  "SYSTEM STATUS: ONLINE.",
];

export function BootIntro() {
  const [visible, setVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const alreadyBooted = sessionStorage.getItem("pieter_sys_booted");
    if (alreadyBooted) {
      return;
    }

    const startTimer = setTimeout(() => {
      setVisible(true);
    }, 0);

    const stepTimers = BOOT_LINES.map((_, idx) =>
      setTimeout(() => {
        setLineIndex(idx + 1);
      }, idx * 320 + 160)
    );

    const finishTimer = setTimeout(() => {
      sessionStorage.setItem("pieter_sys_booted", "1");
      setVisible(false);
    }, BOOT_LINES.length * 320 + 500);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        sessionStorage.setItem("pieter_sys_booted", "1");
        setVisible(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(startTimer);
      stepTimers.forEach(clearTimeout);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("pieter_sys_booted", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-deep)] px-6"
          role="dialog"
          aria-label="System boot sequence"
        >
          <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="terminal-panel relative w-full max-w-xl rounded-xl p-6 sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-[var(--accent-cyan)]">
                <Terminal className="h-4 w-4" />
                <span>PIETER_OS // BOOT_SEQUENCE</span>
              </div>
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-muted)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
              >
                <SkipForward className="h-3.5 w-3.5" />
                SKIP_INTRO
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs sm:text-sm">
              {BOOT_LINES.map((line, idx) => {
                const isShown = idx < lineIndex;
                const isLast = idx === BOOT_LINES.length - 1;
                return (
                  <motion.div
                    key={line}
                    initial={{ opacity: 0, x: -6 }}
                    animate={
                      isShown ? { opacity: 1, x: 0 } : { opacity: 0.15, x: 0 }
                    }
                    transition={{ duration: 0.2 }}
                    className={`flex items-center gap-2.5 ${
                      isLast && isShown
                        ? "font-semibold text-[var(--accent-cyan)]"
                        : isShown
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)]/40"
                    }`}
                  >
                    <span className="text-[var(--accent-blue)]">&gt;</span>
                    <span>{line}</span>
                    {isLast && isShown && (
                      <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400" />
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6">
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-700/30">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#438BFF] to-[#42D9E8]"
                  initial={{ width: "0%" }}
                  animate={{
                    width: `${(lineIndex / BOOT_LINES.length) * 100}%`,
                  }}
                  transition={{ duration: 0.25 }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
