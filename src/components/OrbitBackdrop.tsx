// The same family of curves carries the fine lines and their moving highlights.
function trajectory(i: number) {
  return `M-80 ${300 + 15 * i}
    C220 ${10 + 23 * i} 358 ${660 - 14 * i} 710 ${338 - 10 * i}
    S1200 ${20 + 26 * i} 1520 ${220 + 16 * i}`;
}

const stars = [
  [5, 23], [12, 71], [24, 9], [39, 77], [44, 18], [49, 55],
  [56, 85], [65, 12], [85, 81], [93, 19], [96, 59],
];

export function OrbitBackdrop() {
  return (
    <div className="orbit-field" aria-hidden="true">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
      >
        <g opacity=".22">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={trajectory(i)} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        {[1, 6, 11].map((i) => (
          <g key={i} className="orbit-trail" strokeLinecap="round">
            <path d={trajectory(i)} pathLength="100" strokeDasharray="4 96" strokeWidth="1.6" />
            <path d={trajectory(i)} pathLength="100" strokeDasharray=".01 99.99" strokeWidth="5" />
          </g>
        ))}
      </svg>
      {stars.map(([x, y], i) => (
        <i
          key={x}
          style={{ left: x + "%", top: y + "%", animationDelay: -i * 0.73 + "s" }}
        />
      ))}
    </div>
  );
}
