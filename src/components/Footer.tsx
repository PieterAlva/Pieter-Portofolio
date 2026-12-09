import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[var(--text-primary)]">
          <Terminal className="h-4 w-4 text-[var(--accent-cyan)]" />
          <span>PIETER // DIGITAL ARCHITECT</span>
        </div>

        <p className="text-center">
          DESIGN. DEVELOP. INNOVATE. &copy; {new Date().getFullYear()} Pieter
          Alva Pradana
        </p>

        <div className="flex items-center gap-4">
          <Link
            href="/#core-sys"
            className="transition hover:text-[var(--accent-cyan)]"
          >
            TOP
          </Link>
          <Link
            href="/#project-archive"
            className="transition hover:text-[var(--accent-cyan)]"
          >
            ARCHIVE
          </Link>
          <Link
            href="/#comms"
            className="transition hover:text-[var(--accent-cyan)]"
          >
            COMMS
          </Link>
        </div>
      </div>
    </footer>
  );
}
