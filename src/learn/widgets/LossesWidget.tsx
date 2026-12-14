import { useState } from "react";
import { useT } from "../prefs";

const VOLTAGES = [33, 132, 275, 400]; // kV, the GB ladder from distribution to transmission
// Per-phase resistance of an illustrative conductor, chosen so that 1 GW over
// 1,000 km at 400 kV loses ~7%, in line with the figure Power 101 gives for AC.
const OHM_PER_KM = 0.011;

function compute(mw: number, km: number, kv: number) {
  const P = mw * 1e6;
  const V = kv * 1e3;
  const amps = P / (Math.sqrt(3) * V); // three-phase line current
  const R = OHM_PER_KM * km;
  const lossW = 3 * amps * amps * R;
  return { amps, lossMw: lossW / 1e6, pct: (lossW / P) * 100 };
}

export function LossesWidget() {
  const t = useT();
  const [mw, setMw] = useState(1000);
  const [km, setKm] = useState(200);
  const [kv, setKv] = useState(400);
  const r = compute(mw, km, kv);
  const impossible = r.pct >= 100;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Why the grid runs at 400 kV", fr: "Pourquoi le réseau tourne à 400 kV" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Send the same power at different voltages. Power = voltage × current, but the heat lost in the cable scales with current squared. Halve the voltage, double the current, and you lose four times as much.",
          fr: "Envoie la même puissance à différentes tensions. Puissance = tension × courant, mais la chaleur perdue dans le câble suit le carré du courant. Divise la tension par deux, le courant double, et tu perds quatre fois plus.",
        })}
      </p>

      <div className="lr-controls">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Power sent", fr: "Puissance envoyée" })}</span>
            <strong>{mw.toLocaleString()} MW</strong>
          </span>
          <input type="range" min={100} max={3000} step={50} value={mw} onChange={(e) => setMw(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Distance", fr: "Distance" })}</span>
            <strong>{km} km</strong>
          </span>
          <input type="range" min={20} max={600} step={10} value={km} onChange={(e) => setKm(Number(e.target.value))} />
        </label>
      </div>
      <div className="lr-chips">
        {VOLTAGES.map((v) => (
          <button key={v} className={kv === v ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setKv(v)}>
            {v} kV
          </button>
        ))}
      </div>

      <div className="lr-stats">
        <div>
          <div className="lr-stat-label">{t({ en: "Lost as heat", fr: "Perdu en chaleur" })}</div>
          <div className={impossible ? "lr-stat-big lr-bad" : "lr-stat-big"}>
            {impossible ? t({ en: "everything", fr: "tout" }) : `${r.pct < 10 ? r.pct.toFixed(1) : Math.round(r.pct)}%`}
          </div>
        </div>
        <div className="lr-stat-right">
          <div className="lr-stat-label">{t({ en: "Current in each conductor", fr: "Courant dans chaque conducteur" })}</div>
          <div className="lr-stat-mid">{(r.amps / 1000).toFixed(r.amps < 10000 ? 2 : 0)} kA</div>
        </div>
      </div>

      <div className="lr-bars">
        {VOLTAGES.map((v) => {
          const x = compute(mw, km, v);
          const w = Math.min(100, x.pct);
          return (
            <button key={v} className={v === kv ? "lr-bar-row lr-bar-row-on" : "lr-bar-row"} onClick={() => setKv(v)}>
              <span className="lr-bar-name">{v} kV</span>
              <span className="lr-bar-track">
                <span className="lr-bar-fill" style={{ width: `${w}%`, background: x.pct >= 100 ? "var(--lr-bad)" : "var(--lr-accent)" }} />
              </span>
              <span className="lr-bar-val">{x.pct >= 100 ? ">100%" : `${x.pct.toFixed(x.pct < 10 ? 1 : 0)}%`}</span>
            </button>
          );
        })}
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "1,000 MW over 200 km: about 1.4% lost at 400 kV, nearly 13% at 132 kV, and at 33 kV the cable would burn more than it carries. That's why 33 kV stays local (distribution) and bulk power moves at 275–400 kV. Illustrative conductor, three-phase line, real lines vary.",
          fr: "1 000 MW sur 200 km : environ 1,4 % perdu à 400 kV, près de 13 % à 132 kV, et à 33 kV le câble brûlerait plus qu'il ne transporte. C'est pour ça que le 33 kV reste local (distribution) et que les gros flux passent en 275–400 kV. Conducteur illustratif, ligne triphasée, les vraies lignes varient.",
        })}
      </figcaption>
    </figure>
  );
}
