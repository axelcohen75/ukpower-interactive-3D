// Small shared line chart for the BM widgets (time on x, MW on y).
export type XY = [number, number];

export interface Series {
  pts: XY[];
  className: string;
}
export interface Area {
  top: XY[];
  bottom: XY[];
  className: string;
}
export interface HLine {
  y: number;
  label?: string;
  className: string;
}
export interface Marker {
  x: number;
  y: number;
  className: string;
}

export function MiniChart({
  xMin,
  xMax,
  yMin,
  yMax,
  xTicks,
  yTicks,
  series = [],
  areas = [],
  hlines = [],
  markers = [],
  vbands = [],
  height = 240,
  label,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xTicks: { x: number; label: string }[];
  yTicks: number[];
  series?: Series[];
  areas?: Area[];
  hlines?: HLine[];
  markers?: Marker[];
  vbands?: { x0: number; x1: number; label?: string; className: string }[];
  height?: number;
  label: string;
}) {
  const W = 640;
  const H = height;
  const L = 46;
  const R = 14;
  const T = 16;
  const B = 26;
  const x = (v: number) => L + ((v - xMin) / (xMax - xMin)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - yMin) / (yMax - yMin)) * (H - T - B);
  const d = (pts: XY[]) => pts.map(([a, b], i) => `${i ? "L" : "M"}${x(a).toFixed(1)},${y(b).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="lr-mc" role="img" aria-label={label}>
      {vbands.map((v, i) => (
        <g key={`vb${i}`}>
          <rect x={x(v.x0)} y={T} width={x(v.x1) - x(v.x0)} height={H - T - B} className={v.className} />
          {v.label && (
            <text x={(x(v.x0) + x(v.x1)) / 2} y={T + 12} textAnchor="middle" className="lr-mc-axis">
              {v.label}
            </text>
          )}
        </g>
      ))}
      {yTicks.map((v) => (
        <g key={`y${v}`}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className={v === 0 ? "lr-mc-zero" : "lr-mc-grid"} />
          <text x={L - 6} y={y(v) + 4} textAnchor="end" className="lr-mc-axis">
            {v}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <text
          key={`x${t.x}`}
          x={x(t.x)}
          y={H - 8}
          textAnchor={t.x >= xMax ? "end" : t.x <= xMin ? "start" : "middle"}
          className="lr-mc-axis"
        >
          {t.label}
        </text>
      ))}
      {areas.map((a, i) => (
        <path key={`a${i}`} d={`${d(a.top)} ${d([...a.bottom].reverse()).replace(/^M/, "L")} Z`} className={a.className} />
      ))}
      {hlines.map((h, i) => (
        <g key={`h${i}`}>
          <line x1={L} x2={W - R} y1={y(h.y)} y2={y(h.y)} className={h.className} />
          {h.label && (
            <text x={W - R - 4} y={y(h.y) - 5} textAnchor="end" className="lr-mc-tag">
              {h.label}
            </text>
          )}
        </g>
      ))}
      {series.map((s, i) => (
        <path key={`s${i}`} d={d(s.pts)} className={s.className} />
      ))}
      {markers.map((m, i) => (
        <circle key={`m${i}`} cx={x(m.x)} cy={y(m.y)} r={4} className={m.className} />
      ))}
    </svg>
  );
}
