import type { ReactNode } from "react";

function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      className="diagram"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function Lathe() {
  return (
    <Diagram>
      <path d="M3 30h34M6 31v4m28-4v4M4 26V7h9v19zM30 26V13h6v13z" />
      <path d="M13 12h5v10h-5m5-8h9l3 3-3 3h-9" />
      <path className="spindle" stroke="var(--text)" d="M20 16h6" />
      <path d="M20 26h7l-5-4z" fill="currentColor" />
    </Diagram>
  );
}

export function Mill() {
  return (
    <Diagram>
      <path d="M4 35h32M7 34V5h20v6H13v23M16 29h20v-5H16zM26 29v6" />
      <g className="cutter" stroke="var(--text)">
        <path d="M21 11v5h8v-5M25 16v5m-2-2 4-1" />
      </g>
    </Diagram>
  );
}

export function Cnc() {
  return (
    <Diagram>
      <rect x="3" y="5" width="34" height="25" rx="4" />
      <path d="M20 30v5m-7 0h14" />
      <path className="trace" pathLength="1" stroke="var(--text)" d="M9 24V11h22v13H15v-7h10" />
    </Diagram>
  );
}

export function SolidModel() {
  return (
    <Diagram>
      <path fill="currentColor" fillOpacity=".22" d="M4 11 20 3l16 8v18l-16 8-16-8z" />
      <path d="M4 11l16 8 16-8M20 19v18" />
      <path className="trace" pathLength="1" stroke="var(--text)" d="M12 15l16-8m0 8v9l-8 4-8-4v-9" />
    </Diagram>
  );
}

export function Toolpath() {
  return (
    <Diagram>
      <path d="M3 33V9l9 11 8-14 8 14 9-11v24" strokeWidth="3.5" />
      <path className="trace" pathLength="1" stroke="var(--text)" d="M10 32h20l-10-14-5 8h6" />
    </Diagram>
  );
}

function Projection({ first }: { first: boolean }) {
  return (
    <Diagram>
      <path strokeWidth="1" strokeDasharray="5 2 1 2" d="M0 20h40" />
      <g transform={first ? "translate(20 0)" : undefined}>
        <path strokeWidth="1" d="M10 8v24" />
        <circle cx="10" cy="20" r="8" />
        <circle cx="10" cy="20" r="4" />
      </g>
      <path
        className="trace"
        pathLength="1"
        transform={first ? undefined : "translate(20 0)"}
        d="M2 16 18 12v16L2 24Z"
      />
    </Diagram>
  );
}

export function FirstAngle() {
  return <Projection first />;
}

export function ThirdAngle() {
  return <Projection first={false} />;
}
