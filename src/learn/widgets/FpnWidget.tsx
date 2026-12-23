import { useState } from "react";
import { useT, type L } from "../prefs";

// Contracts vs FPN vs metered, for one Settlement Period of a wind farm.
const PRESETS: { label: L; c: number; f: number; m: number }[] = [
  { label: { en: "Aligned", fr: "Aligné" }, c: 50, f: 100, m: 50 },
  { label: { en: "Under-sold", fr: "Sous-vendu" }, c: 40, f: 100, m: 50 },
  { label: { en: "Forecast error", fr: "Erreur de prévision" }, c: 50, f: 100, m: 45 },
];
const CASH_OUT = 100; // £/MWh, illustrative

export function FpnWidget() {
  const t = useT();
  const [c, setC] = useState(50);
  const [f, setF] = useState(100);
  const [m, setM] = useState(50);
  const fpnMWh = f / 2;
  const imb = m - c;
  const phys = m - fpnMWh;
  const max = 80;
  const bar = (v: number) => `${Math.min(100, (v / max) * 100)}%`;
  const sign = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Two positions, one meter", fr: "Deux positions, un compteur" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "A wind farm, SP35 (30 minutes). Move what it sold, what it told NESO (FPN, in MW) and what the meter recorded. Watch which gap creates an imbalance.",
          fr: "Un parc éolien, SP35 (30 minutes). Fais varier ce qu'il a vendu, ce qu'il a annoncé à NESO (FPN, en MW) et ce que le compteur a mesuré. Regarde quel écart crée une imbalance.",
        })}
      </p>
      <div className="lr-chips">
        {PRESETS.map((p) => (
          <button
            key={p.c + "-" + p.m}
            className={p.c === c && p.f === f && p.m === m ? "lr-chip lr-chip-on" : "lr-chip"}
            onClick={() => {
              setC(p.c);
              setF(p.f);
              setM(p.m);
            }}
          >
            {t(p.label)}
          </button>
        ))}
      </div>
      <div className="lr-controls">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Contracts (to Elexon)", fr: "Contrats (à Elexon)" })}</span>
            <strong>{c} MWh</strong>
          </span>
          <input type="range" min={0} max={max} step={5} value={c} onChange={(e) => setC(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "FPN (to NESO)", fr: "FPN (à NESO)" })}</span>
            <strong>
              {f} MW = {fpnMWh} MWh
            </strong>
          </span>
          <input type="range" min={0} max={max * 2} step={10} value={f} onChange={(e) => setF(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Metered", fr: "Mesuré" })}</span>
            <strong>{m} MWh</strong>
          </span>
          <input type="range" min={0} max={max} step={1} value={m} onChange={(e) => setM(Number(e.target.value))} />
        </label>
      </div>
      <div className="lr-fpn-bars">
        {[
          { k: t({ en: "Contracts", fr: "Contrats" }), v: c, cls: "lr-fpn-c" },
          { k: "FPN", v: fpnMWh, cls: "lr-fpn-f" },
          { k: t({ en: "Metered", fr: "Mesuré" }), v: m, cls: "lr-fpn-m" },
        ].map((b) => (
          <div key={b.k} className="lr-fpn-row">
            <span>{b.k}</span>
            <span className="lr-fpn-track">
              <span className={b.cls} style={{ width: bar(b.v) }} />
            </span>
            <strong>{b.v} MWh</strong>
          </div>
        ))}
      </div>
      <div className="lr-stats-grid">
        <div>
          <div className="lr-stat-label">{t({ en: "Imbalance = metered − contracts", fr: "Imbalance = mesuré − contrats" })}</div>
          <div className={imb === 0 ? "lr-stat-mid" : "lr-stat-mid lr-bad-text"}>
            {sign(imb)} MWh{" "}
            {imb > 0 ? t({ en: "(long)", fr: "(long)" }) : imb < 0 ? t({ en: "(short)", fr: "(short)" }) : ""}
          </div>
          <div className="lr-stat-label">
            {imb === 0
              ? t({ en: "Nothing to settle at cash-out", fr: "Rien à régler au cash-out" })
              : t({
                  en: `Settled at cash-out: ${imb > 0 ? "+" : "−"}£${Math.abs(imb * CASH_OUT).toLocaleString("en-GB")} at £${CASH_OUT}/MWh`,
                  fr: `Réglé au cash-out : ${imb > 0 ? "+" : "−"}£${Math.abs(imb * CASH_OUT).toLocaleString("en-GB")} à £${CASH_OUT}/MWh`,
                })}
          </div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Metered vs FPN (what NESO expected)", fr: "Mesuré vs FPN (ce que NESO attendait)" })}</div>
          <div className="lr-stat-mid">{sign(phys)} MWh</div>
          <div className="lr-stat-label">
            {phys === 0
              ? t({ en: "The plan was followed", fr: "Le plan a été suivi" })
              : t({
                  en: "Not a price in itself, but NESO had to balance it, and a habit of wrong FPNs is a compliance issue",
                  fr: "Pas un prix en soi, mais NESO a dû le compenser, et des FPN régulièrement faux posent un problème de conformité",
                })}
          </div>
        </div>
      </div>
      <figcaption className="lr-widget-note">
        {t({
          en: "Try \"Under-sold\": the farm did exactly what it told NESO, yet it is long 10 MWh, because imbalance compares the meter with contracts. Move the FPN alone: the imbalance doesn't change. Cash-out price illustrative (one price for long and short).",
          fr: "Essaie « Sous-vendu » : le parc a fait exactement ce qu'il avait annoncé à NESO, et pourtant il est long de 10 MWh, parce que l'imbalance compare le compteur aux contrats. Bouge le FPN seul : l'imbalance ne change pas. Prix de cash-out illustratif (un seul prix, long comme short).",
        })}
      </figcaption>
    </figure>
  );
}
