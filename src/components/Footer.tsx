import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
          <Terminal className="h-4 w-4 text-[var(--accent-cyan)]" />
          <span>Pieter Alva Pradana</span>
        </div>

        <p className="text-center">
          &copy; {new Date().getFullYear()} Pieter Alva Pradana · Surakarta, Indonesia
        </p>

        <div className="flex items-center gap-4 font-medium">
          <Link
            href="/#core-sys"
            className="transition hover:text-[var(--accent-cyan)]"
          >
            Home
          </Link>
          <Link
            href="/#project-archive"
            className="transition hover:text-[var(--accent-cyan)]"
          >
            Projects
          </Link>
          <Link
            href="/#comms"
            className="transition hover:text-[var(--accent-cyan)]"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
