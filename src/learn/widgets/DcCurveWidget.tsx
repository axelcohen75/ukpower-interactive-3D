import { useState } from "react";
import { useT, type L } from "../prefs";

// Dynamic Containment response curve, from NESO's DC product design
// (January 2020): 0% inside ±0.015 Hz, linear to 5% at ±0.2 Hz (knee point),
// then linear to 100% at ±0.5 Hz. Low = export when frequency falls,
// High = import when frequency rises.

function dcShare(dev: number) {
  const a = Math.abs(dev);
  if (a <= 0.015) return 0;
  if (a <= 0.2) return (0.05 * (a - 0.015)) / (0.2 - 0.015);
  if (a <= 0.5) return 0.05 + (0.95 * (a - 0.2)) / 0.3;
  return 1;
}

const CONTRACT = 50; // MW in each direction
const BATTERY_MWH = 100;

interface Scenario {
  f: number;
  name: L;
  text: L;
}

const SCENARIOS: Scenario[] = [
  {
    f: 50.03,
    name: { en: "Ordinary minute", fr: "Minute ordinaire" },
    text: {
      en: "Frequency wanders a few hundredths of a hertz around 50. DC barely moves: that is the job of the pre-fault services (DM, DR).",
      fr: "La fréquence flotte de quelques centièmes de hertz autour de 50. La DC bouge à peine : c'est le travail des services pre-fault (DM, DR).",
    },
  },
  {
    f: 49.75,
    name: { en: "Large trip", fr: "Gros décrochage" },
    text: {
      en: "A big plant trips and frequency breaks below 49.8 Hz. Past the knee point, the battery ramps up hard, within a second.",
      fr: "Une grosse centrale décroche et la fréquence passe sous 49.8 Hz. Passé le knee point, la batterie monte fort, en moins d'une seconde.",
    },
  },
  {
    f: 49.5,
    name: { en: "Statutory floor", fr: "Plancher réglementaire" },
    text: {
      en: "At 49.5 Hz, the edge of the statutory range, DC delivers 100% of its contract. Its whole purpose is to stop the fall before this point.",
      fr: "À 49.5 Hz, le bord de la plage réglementaire, la DC livre 100 % de son contrat. Tout son rôle est d'arrêter la chute avant ce point.",
    },
  },
  {
    f: 49.1,
    name: { en: "9 August 2019", fr: "9 août 2019" },
    text: {
      en: "The first low point on 9 August 2019, before a further trip pushed frequency down to 48.8 Hz and triggered demand disconnection. DC did not exist yet: it went live in October 2020.",
      fr: "Le premier point bas du 9 août 2019, avant une nouvelle perte qui a fait tomber la fréquence à 48.8 Hz et déclenché le délestage. La DC n'existait pas encore : elle a démarré en octobre 2020.",
    },
  },
  {
    f: 50.35,
    name: { en: "Sudden surplus", fr: "Surplus soudain" },
    text: {
      en: "A large demand block or an interconnector export is lost: frequency rises. DC High makes the battery charge to absorb the surplus.",
      fr: "Un gros bloc de demande ou un export par interconnexion disparaît : la fréquence monte. La DC High fait charger la batterie pour absorber le surplus.",
    },
  },
];

export function DcCurveWidget() {
  const t = useT();
  const [f, setF] = useState(49.75);
  const dev = f - 50;
  const share = dcShare(dev);
  const mw = (dev < 0 ? 1 : -1) * share * CONTRACT;
  const scenario = SCENARIOS.find((s) => Math.abs(s.f - f) < 0.001);

  const W = 620;
  const H = 250;
  const PL = 46;
  const PR = 14;
  const PT = 12;
  const PB = 30;
  const F0 = 49.3;
  const F1 = 50.7;
  const xs = (hz: number) => PL + ((hz - F0) / (F1 - F0)) * (W - PL - PR);
  const ys = (pct: number) => PT + (1 - (pct + 100) / 200) * (H - PT - PB);
  const pts: string[] = [];
  for (let hz = F0; hz <= F1 + 1e-9; hz += 0.005) {
    const d = hz - 50;
    pts.push(`${xs(hz).toFixed(1)},${ys((d < 0 ? 1 : -1) * dcShare(d) * 100).toFixed(1)}`);
  }
  const fc = Math.min(Math.max(f, F0), F1);

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Dynamic Containment: the response curve", fr: "Dynamic Containment : la courbe de réponse" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "A 50 MW / 100 MWh battery holds 50 MW of DC Low and 50 MW of DC High. Move the frequency, or pick a scenario: the battery follows the curve automatically.",
          fr: "Une batterie de 50 MW / 100 MWh détient 50 MW de DC Low et 50 MW de DC High. Bouge la fréquence, ou choisis un scénario : la batterie suit la courbe automatiquement.",
        })}
      </p>
      <div className="lr-chips">
        {SCENARIOS.map((s) => (
          <button key={s.f} className={scenario?.f === s.f ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setF(s.f)}>
            {t(s.name)} · {s.f.toFixed(2)} Hz
          </button>
        ))}
      </div>
      <div className="lr-controls lr-controls-1">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "System frequency", fr: "Fréquence du système" })}</span>
            <strong>{f.toFixed(2)} Hz</strong>
          </span>
          <input type="range" min={49} max={51} step={0.01} value={f} onChange={(e) => setF(Number(e.target.value))} />
        </label>
      </div>
      <div className="lr-chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="lr-chart" role="img" aria-label={t({ en: "DC response curve", fr: "Courbe de réponse DC" })}>
          <rect x={xs(49.5)} y={PT} width={xs(50.5) - xs(49.5)} height={H - PT - PB} className="lr-dc-band-stat" />
          <rect x={xs(49.8)} y={PT} width={xs(50.2) - xs(49.8)} height={H - PT - PB} className="lr-dc-band-op" />
          {[-100, -50, 0, 50, 100].map((p) => (
            <g key={p}>
              <line x1={PL} x2={W - PR} y1={ys(p)} y2={ys(p)} className="lr-grid" />
              <text x={PL - 6} y={ys(p) + 4} className="lr-axis" textAnchor="end">
                {p > 0 ? `+${p}` : p}%
              </text>
            </g>
          ))}
          {[49.5, 49.8, 50, 50.2, 50.5].map((hz) => (
            <text key={hz} x={xs(hz)} y={H - 10} className="lr-axis" textAnchor="middle">
              {hz.toFixed(1)}
            </text>
          ))}
          <text x={xs(49.32)} y={ys(62)} className="lr-axis">
            {t({ en: "export (DC Low)", fr: "export (DC Low)" })}
          </text>
          <text x={xs(50.68)} y={ys(-58)} className="lr-axis" textAnchor="end">
            {t({ en: "import (DC High)", fr: "import (DC High)" })}
          </text>
          <polyline points={pts.join(" ")} className="lr-dc-curve" />
          <line x1={xs(fc)} x2={xs(fc)} y1={PT} y2={H - PB} className="lr-rt-cursor" />
          <circle cx={xs(fc)} cy={ys((dev < 0 ? 1 : -1) * share * 100)} r={6} className="lr-dc-dot" />
        </svg>
      </div>
      <div className="lr-legend">
        <span>
          <i className="lr-dc-sw-op" /> {t({ en: "operational limits ±0.2 Hz", fr: "limites opérationnelles ±0.2 Hz" })}
        </span>
        <span>
          <i className="lr-dc-sw-stat" /> {t({ en: "statutory range ±0.5 Hz", fr: "plage réglementaire ±0.5 Hz" })}
        </span>
      </div>
      <div className="lr-au-stats lr-au-stats-3">
        <div>
          <span>{t({ en: "Share of contract", fr: "Part du contrat" })}</span>
          <strong>{(share * 100).toFixed(share < 0.1 ? 1 : 0)}%</strong>
        </div>
        <div>
          <span>{t({ en: "Battery output", fr: "Puissance de la batterie" })}</span>
          <strong>
            {Math.abs(mw) < 0.05
              ? "0 MW"
              : mw > 0
                ? t({ en: `discharging ${mw.toFixed(1)} MW`, fr: `décharge ${mw.toFixed(1)} MW` })
                : t({ en: `charging ${(-mw).toFixed(1)} MW`, fr: `charge ${(-mw).toFixed(1)} MW` })}
          </strong>
        </div>
        <div>
          <span>{t({ en: "Energy if held 15 min", fr: "Énergie si tenu 15 min" })}</span>
          <strong>{(Math.abs(mw) * 0.25).toFixed(1)} MWh</strong>
        </div>
      </div>
      <p className="lr-au-explain">
        {scenario
          ? t(scenario.text)
          : t({
              en: "Inside ±0.015 Hz the battery does nothing; up to ±0.2 Hz it delivers at most 5%; beyond, it climbs steeply to 100% at ±0.5 Hz.",
              fr: "Dans ±0.015 Hz la batterie ne fait rien ; jusqu'à ±0.2 Hz elle livre au plus 5 % ; au-delà, elle grimpe fort jusqu'à 100 % à ±0.5 Hz.",
            })}
      </p>
      <figcaption className="lr-widget-note">
        {t({
          en: `State of charge follows from the 15-minute duration: to deliver 50 MW of DC Low for 15 min the battery keeps at least 12.5 MWh stored, and to absorb 50 MW of DC High it keeps 12.5 MWh of empty room. Out of ${BATTERY_MWH} MWh, it must stay between 12.5 and 87.5 MWh.`,
          fr: `Le state of charge découle de la durée de 15 minutes : pour livrer 50 MW de DC Low pendant 15 min, la batterie garde au moins 12.5 MWh en stock, et pour absorber 50 MW de DC High elle garde 12.5 MWh de place libre. Sur ${BATTERY_MWH} MWh, elle doit rester entre 12.5 et 87.5 MWh.`,
        })}
      </figcaption>
    </figure>
  );
}
