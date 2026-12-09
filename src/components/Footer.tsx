import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#438BFF]/20 bg-[#080D18] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[#F5F7FA]">
          <Terminal className="h-4 w-4 text-[#42D9E8]" />
          <span>PIETER // DIGITAL ARCHITECT</span>
        </div>

        <p className="text-center">
          DESIGN. DEVELOP. INNOVATE. &copy; {new Date().getFullYear()} Pieter
          Alva Pradana
        </p>

        <div className="flex items-center gap-4">
          <Link href="/#core-sys" className="transition hover:text-[#42D9E8]">
            TOP
          </Link>
          <Link
            href="/#project-archive"
            className="transition hover:text-[#42D9E8]"
          >
            ARCHIVE
          </Link>
          <Link href="/#comms" className="transition hover:text-[#42D9E8]">
            COMMS
          </Link>
        </div>
      </div>
    </footer>
  );
}
