import styles from "./SectionArt.module.css";

type Scene = "bio" | "work" | "community" | "school" | "contact";

function Workshop() {
  return (
    <>
      <g strokeWidth="1.2" opacity=".5">
        <path d="M30 94H322M104 20V168M245 20V168" strokeDasharray="3 6" />
        <circle cx="104" cy="94" r="62" strokeDasharray="2 6" />
        <path d="M140 64H170L194 88H219M150 118H184L200 102H224" />
      </g>
      <path className={styles.signal} d="M140 64H170L194 88H219" pathLength="100" />
      <path className={styles.signal} d="M224 102H200L184 118H150" pathLength="100" />
      <g transform="translate(104 94)">
        <g className={styles.gear} stroke="url(#bio-gold)">
          <circle r="40" strokeWidth="9" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 30})`} d="M0 -43V-49" stroke="currentColor" strokeWidth="11" />
          ))}
          <circle r="25" strokeDasharray="23 5" strokeWidth="3" />
          <path d="M-10 -5L0 -11L10 -5V5L0 11L-10 5Z" />
        </g>
      </g>
      <g className={styles.float}>
        <rect x="191" y="53" width="108" height="82" rx="14" fill="var(--band)" />
        <path d="M191 73H299" opacity=".5" />
        <path d="M203 63H204M211 63H212M219 63H220" strokeWidth="3" />
        <path d="M227 90L213 102L227 114M263 90L277 102L263 114M251 84L239 120"
          stroke="url(#bio-gold)" strokeWidth="5" />
      </g>
    </>
  );
}

function Launch() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 14} 0)`}>
          <path d="M10 154Q117 163 183 99" opacity=".36" />
          <path className={styles.signal} style={{ animationDelay: -i * 0.6 + "s" }}
            d="M10 154Q117 163 183 99" pathLength="100" />
        </g>
      ))}
      <g className={styles.float}>
        <g transform="translate(220 79) rotate(54)">
          <path className={styles.flame} d="M-10 34Q-14 54 0 86Q14 54 10 34"
            fill="url(#work-gold)" stroke="none" />
          <path d="M-9 31L0 59L9 31" fill="#fff5cf" stroke="none" />
          <path d="M-14 0Q-37 12 -34 45L-10 29M14 0Q37 12 34 45L10 29"
            fill="url(#work-gold)" />
          <path d="M0 -64C-27 -35 -27 3 -15 29H15C27 3 27 -35 0 -64Z"
            fill="url(#work-gold)" strokeWidth="1.4" />
          <path d="M-16 -36Q0 -30 16 -36Q11 -51 0 -64Q-11 -51 -16 -36Z"
            fill="#ed870c" stroke="none" />
          <path d="M-14 29H14L11 37H-11Z" fill="var(--bg)" />
          <circle cy="-9" r="12" fill="#172638" stroke="#fff0bd" strokeWidth="3" />
          <path d="M-6 -10Q-5 -15 0 -15" stroke="#ffda79" />
        </g>
      </g>
    </>
  );
}

function NetworkGlobe() {
  return (
    <g transform="translate(180 96)">
      <g transform="rotate(-18)" stroke="url(#community-gold)">
        <circle r="74" fill="url(#community-glow)" strokeWidth="1.6" />
        <g strokeWidth="1" opacity=".72">
          <path d="M-74 0H74M-63 -38H63M-63 38H63M-43 -60H43M-43 60H43" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} className={styles.meridian} style={{ animationDelay: -i * 1.5 + "s" }}
              d="M0 -74A74 74 0 0 1 0 74" />
          ))}
        </g>
        <path d="M-55 -38L-12 0L22 -38L56 0L-22 38L-12 0H56" />
        {[[ -55,-38 ],[ -12,0 ],[ 22,-38 ],[ 56,0 ],[ -22,38 ]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="var(--accent)" stroke="var(--bg)" />
        ))}
      </g>
      <g transform="rotate(13)">
        <ellipse rx="134" ry="31" strokeWidth="1" opacity=".55" />
        <ellipse className={styles.satellite} rx="134" ry="31" pathLength="100" strokeWidth="6" />
      </g>
    </g>
  );
}

function Graduation() {
  return (
    <>
      <g stroke="url(#school-gold)" strokeWidth="2.6">
        <path d="M72 123L180 153L288 123M72 133L180 163L288 133" />
        <path d="M180 153Q159 123 89 110L79 120L180 153Q201 123 271 110L281 120Z"
          fill="url(#school-glow)" />
      </g>
      <g className={styles.float}>
        <path d="M130 66V100Q180 130 230 100V66Z" fill="var(--surface)" />
        <path d="M130 91Q180 119 230 91" opacity=".55" />
        <path d="M86 55L180 20L274 55L180 91Z" fill="url(#school-gold)" />
        <path d="M86 55V61L180 97L274 61V55L180 91Z" fill="#aa590b" />
        <path d="M180 54L249 60" stroke="#975008" />
        <circle cx="180" cy="54" r="4" fill="#fff5cb" stroke="#a95900" />
        <g className={styles.tassel}>
          <path d="M249 60V95" />
          <path d="M249 88L243 107H255Z" fill="url(#school-gold)" />
        </g>
      </g>
    </>
  );
}

function MailFlight() {
  const route = "M30 135C93 192 203 25 117 64C67 88 166 154 247 79";
  return (
    <>
      <path d={route} strokeDasharray="4 7" opacity=".6" />
      <path d={route} pathLength="100" className={styles.signal} />
      <g className={styles.plane}>
        <path d="M191 67L310 21L271 123L244 88L222 102L225 81Z" fill="url(#contact-gold)" />
        <path d="M225 81L310 21L244 88L222 102Z" fill="#b25805" stroke="none" />
        <path d="M222 102L237 85L310 21" fill="none" stroke="#fff0bd" />
        <path d="M237 85L271 123" stroke="#fff1bc" />
      </g>
    </>
  );
}

const scenes = {
  bio: Workshop, work: Launch, community: NetworkGlobe, school: Graduation, contact: MailFlight,
};

export function SectionArt({ scene }: { scene: Scene }) {
  const Illustration = scenes[scene];
  return (
    <svg aria-hidden="true" className={styles.art} data-scene={scene}
      viewBox="0 0 360 192" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={scene + "-gold"} x1="0%" y1="0%" x2="95%" y2="65%">
          <stop stopColor="#b56107" />
          <stop offset=".28" stopColor="#ffba34" />
          <stop offset=".48" stopColor="#fff1bc" />
          <stop offset=".7" stopColor="#ffbe44" />
          <stop offset="1" stopColor="#da7404" />
        </linearGradient>
        <radialGradient id={scene + "-glow"} cx="32%" cy="20%" r="82%">
          <stop stopColor="currentColor" stopOpacity=".32" />
          <stop offset=".75" stopColor="currentColor" stopOpacity=".04" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".2" />
        </radialGradient>
      </defs>
      <g stroke="none" fill="currentColor">
        {[[31, 72], [66, 26], [88, 162], [144, 36], [213, 155], [292, 135], [330, 74]].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.55 : 1})`}>
            <path className={styles.star} style={{ animationDelay: -i * 0.76 + "s" }}
              d="M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9" />
          </g>
        ))}
      </g>
      <Illustration />
    </svg>
  );
}
