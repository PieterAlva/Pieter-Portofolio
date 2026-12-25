import s from "./Launcher.module.css";

export function Logo({
  size = 42,
  busy = false,
}: {
  size?: number;
  busy?: boolean;
}) {
  return (
    <svg
      className={s.mark}
      data-busy={busy}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden
      fill="none"
    >
      <circle cx="32" cy="32" r="30" fill="#141516" />
      <g className={s.orbit} stroke="currentColor">
        <circle
          cx="32"
          cy="32"
          r="26"
          opacity=".36"
          strokeDasharray="35 6 15 6 45 5"
        />
        <path
          d="M6 32a26 26 0 0 1 26-26M58 32a26 26 0 0 1-26 26"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="m9 43 8 5 7 9m31-36-8-5-7-9" opacity=".7" />
        <g fill="currentColor">
          <circle cx="9" cy="43" r="2" />
          <circle cx="55" cy="21" r="2" />
          <circle cx="32" cy="6" r="2" />
          <circle cx="32" cy="58" r="2" />
        </g>
      </g>
      <path
        fill="currentColor"
        d="m19 47 7-30h11c14 0 12 20-2 20h-5l3-6h2c6 0 7-8 1-8h-5l-6 24z"
      />
      <path
        className={s.pulse}
        d="M40 37q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6"
        fill="#ffe0a6"
      />
    </svg>
  );
}
