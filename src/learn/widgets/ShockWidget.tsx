import { useState } from "react";
import { useT } from "../prefs";

type Mode = "shortage" | "surplus";

const HOURS = 24;
const SHOCK_START = 6;
const SHOCK_END = 15;
const OIL_BASE = 80; // $/bbl, illustrative
const POWER_BASE = 60; // £/MWh, illustrative
const POWER_CAP = 3000; // £/MWh, illustrative scarcity ceiling
const DEMAND = 34; // GW
const CAPACITY = 40; // GW available on a normal day

// Power has to clear on the spot: price follows a hockey-stick supply curve.
function powerPrice(util: number) {
  if (util <= 0.8) return POWER_BASE;
  if (util <= 0.95) return POWER_BASE + ((util - 0.8) / 0.15) * 90;
  if (util <= 1) return 150 + ((util - 0.95) / 0.05) * (POWER_CAP - 150);
  return POWER_CAP;
}

function simulate(mode: Mode, size: number) {
  const s = size / 100;
  const oil: number[] = [];
  const stock: number[] = [];
  const power: number[] = [];
  let shed = 0;
  let inv = 100;
  for (let h = 0; h < HOURS; h++) {
    const on = h >= SHOCK_START && h < SHOCK_END;
    if (mode === "shortage") {
      // Oil: the missing barrels come out of tanks; price barely moves.
      if (on) inv -= s * 20;
      oil.push(OIL_BASE * (1 + (on ? 0.3 * s : 0)));
      // Power: the missing capacity has to be replaced instantly, or demand cut.
      const cap = CAPACITY * (1 - (on ? s : 0));
      const util = DEMAND / cap;
      if (util > 1) shed = Math.max(shed, DEMAND - cap);
      power.push(powerPrice(util));
    } else {
      // Surplus: extra inflexible output (wind at night, say).
      if (on) inv += s * 20;
      oil.push(OIL_BASE * (1 - (on ? 0.3 * s : 0)));
      const mustRun = 0.85 + (on ? s * 1.5 : 0); // share of demand that can't switch off
      const p = mustRun <= 1 ? POWER_BASE - ((mustRun - 0.85) / 0.15) * 50 : -Math.min(150, 10 + (mustRun - 1) * 600);
      power.push(p);
    }
    stock.push(inv);
  }
  return { oil, stock, power, shed };
}

function Spark({ values, min, max, color, zero }: { values: number[]; min: number; max: number; color: string; zero?: boolean }) {
  const W = 300;
  const H = 90;
  const x = (i: number) => (i / (values.length - 1)) * W;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const d = values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="lr-spark" preserveAspectRatio="none">
      <rect x={x(SHOCK_START)} y={0} width={x(SHOCK_END) - x(SHOCK_START)} height={H} className="lr-spark-shock" />
      {zero && min < 0 && <line x1={0} x2={W} y1={y(0)} y2={y(0)} className="lr-spark-zero" />}
      <path d={d} fill="none" stroke={color} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function ShockWidget() {
  const t = useT();
  const [mode, setMode] = useState<Mode>("shortage");
  const [size, setSize] = useState(10);
  const r = simulate(mode, size);

  const oilPeak = mode === "shortage" ? Math.max(...r.oil) : Math.min(...r.oil);
  const powerPeak = mode === "shortage" ? Math.max(...r.power) : Math.min(...r.power);
  const oilMove = ((oilPeak - OIL_BASE) / OIL_BASE) * 100;
  const fmtPct = (v: number) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(v !== 0 && Math.abs(v) < 10 ? 1 : 0)}%`;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Same shock, two markets", fr: "Même choc, deux marchés" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Hit oil and power with the same shock, as a share of supply. Oil has tanks to absorb it; power has nothing between production and consumption, so the price (or the lights) takes the hit.",
          fr: "Envoie le même choc, en part de l'offre, sur le pétrole et sur l'électricité. Le pétrole a des cuves pour l'absorber ; l'électricité n'a rien entre production et consommation, alors c'est le prix (ou la lumière) qui encaisse.",
        })}
      </p>

      <div className="lr-chips">
        <button className={mode === "shortage" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setMode("shortage")}>
          {t({ en: "Supply outage", fr: "Panne d'offre" })}
        </button>
        <button className={mode === "surplus" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setMode("surplus")}>
          {t({ en: "Supply glut (windy night)", fr: "Trop d'offre (nuit venteuse)" })}
        </button>
      </div>
      <div className="lr-controls lr-controls-1">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Shock size", fr: "Taille du choc" })}</span>
            <strong>{size}%</strong>
          </span>
          <input type="range" min={0} max={20} step={1} value={size} onChange={(e) => setSize(Number(e.target.value))} />
        </label>
      </div>

      <div className="lr-twin">
        <div>
          <div className="lr-stat-label">{t({ en: "Oil price ($/bbl)", fr: "Prix du pétrole ($/bbl)" })}</div>
          <Spark values={r.oil} min={OIL_BASE * 0.85} max={OIL_BASE * 1.15} color="#64748b" />
          <div className="lr-stat-mid">{fmtPct(oilMove)}</div>
          <div className="lr-stat-label">
            {t({ en: "Stocks", fr: "Stocks" })}: {Math.round(r.stock[HOURS - 1])}% {t({ en: "of normal at the end", fr: "du normal à la fin" })}
          </div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Power price (£/MWh)", fr: "Prix de l'électricité (£/MWh)" })}</div>
          <Spark values={r.power} min={mode === "shortage" ? 0 : -160} max={mode === "shortage" ? POWER_CAP : 80} color="#0b5ed7" zero />
          <div className={powerPeak < 0 || powerPeak >= POWER_CAP ? "lr-stat-mid lr-bad-text" : "lr-stat-mid"}>
            £{Math.round(powerPeak).toLocaleString()}/MWh
          </div>
          <div className="lr-stat-label">
            {r.shed > 0
              ? t({ en: `${r.shed.toFixed(1)} GW of demand cut (load shedding)`, fr: `${r.shed.toFixed(1)} GW de demande coupée (délestage)` })
              : t({ en: "no stocks to draw on", fr: "aucun stock à utiliser" })}
          </div>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "Try 10%, then 15%: oil barely moves, while power goes from a few pounds more to the price ceiling, because the last few GW are the scarcest. Switch to the glut: the oil just goes into tanks, but inflexible power has nowhere to go, so the price turns negative. Illustrative model: the shape is what matters, not the exact numbers.",
          fr: "Essaie 10 %, puis 15 % : le pétrole bouge à peine, alors que l'électricité passe de quelques livres de plus au prix plafond, parce que les derniers GW sont les plus rares. Passe au trop-plein : le pétrole part dans les cuves, mais l'électricité inflexible n'a nulle part où aller, donc le prix devient négatif. Modèle illustratif : c'est la forme qui compte, pas les chiffres exacts.",
        })}
      </figcaption>
    </figure>
  );
}
