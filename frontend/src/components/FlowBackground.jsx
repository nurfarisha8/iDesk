import "./FlowBackground.css";

const ribbons = [
  {
    d: "M-120 780 C 240 650, 520 840, 830 570 S 1290 230, 1580 110",
    w: 3,
    dur: 9,
    delay: 0,
  },
  {
    d: "M-120 870 C 300 770, 610 910, 910 690 S 1360 370, 1580 300",
    w: 2.5,
    dur: 12,
    delay: 2,
  },
  {
    d: "M-120 600 C 200 540, 480 660, 770 430 S 1210 90, 1580 -10",
    w: 2,
    dur: 10,
    delay: 4,
  },
  {
    d: "M-120 700 C 260 700, 560 560, 860 480 S 1320 300, 1580 200",
    w: 1.5,
    dur: 14,
    delay: 1,
  },
  {
    d: "M-120 450 C 220 380, 520 520, 800 300 S 1230 0, 1580 -90",
    w: 1.5,
    dur: 16,
    delay: 6,
  },
];

export default function FlowBackground() {
  return (
    <div className="flow-bg" aria-hidden="true">
      <div className="flow-glow g1" />
      <div className="flow-glow g2" />
      <div className="flow-glow g3" />
      <svg
        className="flow-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7dd3fc" />
            <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
          </linearGradient>
          <filter id="flowBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g
          className="flow-sway"
          fill="none"
          strokeLinecap="round"
          filter="url(#flowBlur)"
        >
          {ribbons.map((r, i) => (
            <g key={i}>
              <path
                d={r.d}
                stroke="url(#flowGrad)"
                strokeWidth={r.w}
                opacity="0.28"
              />
              <path
                d={r.d}
                stroke="url(#flowGrad)"
                strokeWidth={r.w + 1.5}
                pathLength="1000"
                strokeDasharray="200 800"
                className="flow-run"
                style={{
                  animationDuration: `${r.dur}s`,
                  animationDelay: `-${r.delay}s`,
                }}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
