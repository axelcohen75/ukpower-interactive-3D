import { useState } from "react";
import { useT } from "../prefs";

const S = 100; // MVA, apparent power the line carries

export function PhaseWidget() {
  const t = useT();
  const [deg, setDeg] = useState(30);
  const phi = (deg * Math.PI) / 180;
  const P = S * Math.cos(phi);
  const Q = S * Math.sin(phi);

  const W = 600;
  const H = 180;
  const mid = H / 2;
  const amp = 62;
  const N = 240;
  const xs = (i: number) => (i / N) * W;
  const theta = (i: number) => (i / N) * 4 * Math.PI; // two cycles
  const path = (f: (th: number) => number, scale: number) =>
    Array.from({ length: N + 1 }, (_, i) => `${i === 0 ? "M" : "L"}${xs(i).toFixed(1)},${(mid - f(theta(i)) * scale).toFixed(1)}`).join(" ");

  // instantaneous power p = v·i, shaded positive (delivered) vs negative (sent back)
  const pPos: string[] = [];
  const pNeg: string[] = [];
  for (let i = 0; i <= N; i++) {
    const p = Math.sin(theta(i)) * Math.sin(theta(i) - phi);
    const y = mid - p * amp;
    pPos.push(`${xs(i).toFixed(1)},${(p > 0 ? y : mid).toFixed(1)}`);
    pNeg.push(`${xs(i).toFixed(1)},${(p < 0 ? y : mid).toFixed(1)}`);
  }
  const area = (pts: string[]) => `M0,${mid} L${pts.join(" L")} L${W},${mid} Z`;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "When voltage and current fall out of step", fr: "Quand tension et courant se décalent" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "On AC, voltage and current are both waves. In step, every instant delivers energy. Out of step, part of each cycle sends energy back the way it came: the line stays just as loaded, but delivers less real power.",
          fr: "En AC, tension et courant sont deux ondes. En phase, chaque instant livre de l'énergie. Décalées, une partie de chaque cycle renvoie l'énergie d'où elle vient : la ligne reste aussi chargée, mais livre moins de puissance réelle.",
        })}
      </p>

      <div className="lr-controls lr-controls-1">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Phase shift between voltage and current", fr: "Décalage entre tension et courant" })}</span>
            <strong>{deg}°</strong>
          </span>
          <input type="range" min={0} max={90} step={1} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
        </label>
      </div>

      <div className="lr-chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="lr-chart" role="img" aria-label="Voltage, current and power waves">
          <path d={area(pPos)} className="lr-wave-pos" />
          <path d={area(pNeg)} className="lr-wave-neg" />
          <line x1={0} x2={W} y1={mid} y2={mid} className="lr-grid" />
          <path d={path((th) => Math.sin(th), amp)} className="lr-wave-v" />
          <path d={path((th) => Math.sin(th - phi), amp * 0.8)} className="lr-wave-i" />
        </svg>
      </div>
      <div className="lr-legend">
        <span>
          <i className="lr-key lr-key-v" /> {t({ en: "voltage", fr: "tension" })}
        </span>
        <span>
          <i className="lr-key lr-key-i" /> {t({ en: "current", fr: "courant" })}
        </span>
        <span>
          <i className="lr-key lr-key-pos" /> {t({ en: "energy delivered", fr: "énergie livrée" })}
        </span>
        <span>
          <i className="lr-key lr-key-neg" /> {t({ en: "energy sent back", fr: "énergie renvoyée" })}
        </span>
      </div>

      <div className="lr-stats">
        <div>
          <div className="lr-stat-label">{t({ en: "Real power (does work)", fr: "Puissance active (fait le travail)" })}</div>
          <div className="lr-stat-big">{P.toFixed(0)} MW</div>
        </div>
        <div className="lr-stat-right">
          <div className="lr-stat-label">{t({ en: "Reactive power (sloshes back and forth)", fr: "Puissance réactive (fait des allers-retours)" })}</div>
          <div className="lr-stat-mid">{Q.toFixed(0)} MVAr</div>
        </div>
      </div>
      <div className="lr-stats-grid">
        <div>
          <div className="lr-stat-label">{t({ en: "Line loading (apparent power)", fr: "Charge de la ligne (puissance apparente)" })}</div>
          <div className="lr-stat-small">{S} MVA</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Power factor", fr: "Facteur de puissance" })}</div>
          <div className="lr-stat-small">cos φ = {Math.cos(phi).toFixed(2)}</div>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "At 0°, all 100 MVA is useful. At 90°, the line is still carrying 100 MVA, but delivers zero MW: everything sent forward comes back. That gap between MVA and MW is reactive power, and managing it (to hold voltage) is an ancillary service NESO pays for.",
          fr: "À 0°, les 100 MVA sont utiles. À 90°, la ligne transporte toujours 100 MVA mais livre zéro MW : tout ce qui part revient. Cet écart entre MVA et MW, c'est la puissance réactive, et la gérer (pour tenir la tension) est un ancillary service que NESO rémunère.",
        })}
      </figcaption>
    </figure>
  );
}
