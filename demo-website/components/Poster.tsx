/** The hero illustration: a two-colour "risograph" poster of a loaf and a cup. */
export default function Poster() {
  const score = { stroke: "var(--blue)", strokeWidth: 12, fill: "none", strokeLinecap: "round" as const };
  const steam = { stroke: "#fff", strokeWidth: 9, fill: "none", strokeLinecap: "round" as const };
  return (
    <div className="poster" aria-hidden="true">
      <svg viewBox="0 0 520 560">
        <defs>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2.2" fill="#fff" opacity=".18" />
          </pattern>
        </defs>
        <rect width="520" height="560" fill="var(--blue)" />
        <rect width="520" height="560" fill="url(#dots)" />
        <circle cx="330" cy="170" r="128" fill="var(--pink)" style={{ mixBlendMode: "multiply" }} />

        <g transform="translate(70 250)">
          <path d="M10 170 C -10 60 90 0 200 0 C 310 0 400 60 380 170 Z" fill="#fff" />
          <path
            d="M10 170 C -10 60 90 0 200 0 C 310 0 400 60 380 170 Z"
            fill="var(--pink)"
            opacity=".28"
            transform="translate(10 10)"
            style={{ mixBlendMode: "multiply" }}
          />
          <path d="M90 60 C 130 40 170 38 205 48" {...score} />
          <path d="M150 105 C 200 80 250 80 300 92" {...score} />
          <path d="M70 140 C 120 118 170 116 215 126" {...score} />
          <rect x="-20" y="170" width="430" height="18" rx="9" fill="#fff" />
        </g>

        <g transform="translate(300 380)">
          <path d="M0 0 H150 L136 120 C134 136 122 146 106 146 H44 C28 146 16 136 14 120 Z" fill="var(--pink)" />
          <path d="M150 28 C 200 28 200 92 146 92" stroke="var(--pink)" strokeWidth="16" fill="none" />
          <ellipse cx="75" cy="2" rx="75" ry="12" fill="var(--ink-print)" />
          <path d="M45 -30 C 25 -60 65 -80 45 -110" {...steam} />
          <path d="M95 -30 C 75 -60 115 -80 95 -110" {...steam} />
        </g>

        <g transform="translate(70 70) rotate(-18)" fill="#fff">
          <rect x="58" y="0" width="6" height="150" rx="3" />
          {[30, 66].map((y) => (
            <g key={y}>
              <ellipse cx="48" cy={y} rx="12" ry="22" transform={`rotate(-25 48 ${y})`} />
              <ellipse cx="74" cy={y} rx="12" ry="22" transform={`rotate(25 74 ${y})`} />
            </g>
          ))}
          <ellipse cx="61" cy="-4" rx="10" ry="20" />
        </g>

        <text x="30" y="535" fill="#fff" fontFamily="var(--display)" fontStretch="112%" fontWeight="800" fontSize="30">
          Baked on Foundry Lane
        </text>
      </svg>
    </div>
  );
}
