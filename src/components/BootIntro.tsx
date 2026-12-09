"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function BootIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("pieter_intro_seen");
    if (alreadySeen) return;

    const startTimer = setTimeout(() => setVisible(true), 0);
    const finishTimer = setTimeout(() => {
      sessionStorage.setItem("pieter_intro_seen", "1");
      setVisible(false);
    }, 1150);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        sessionStorage.setItem("pieter_intro_seen", "1");
        setVisible(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("pieter_intro_seen", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-deep)] px-6"
          role="dialog"
          aria-label="Welcome screen"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-glow)] bg-[var(--bg-surface)] font-sans text-xl font-bold tracking-tight text-[var(--accent-cyan)] shadow-lg">
              PA
            </div>
            <p className="mt-4 font-sans text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Pieter Alva Pradana
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Surakarta · Software Engineering Portfolio
            </p>

            <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-slate-700/30">
              <motion.div
                className="h-full bg-gradient-to-r from-[#438BFF] to-[#42D9E8]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
              />
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-6 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
            >
              Lewati / Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
