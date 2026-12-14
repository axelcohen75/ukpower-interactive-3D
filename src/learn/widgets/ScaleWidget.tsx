import { useState } from "react";
import { useT, type L } from "../prefs";

interface Anchor {
  watts: number;
  label: L;
}

// Anchors: Power 101 ch. 1 (human, LED, US fleet), Wikipedia (Dogger Bank
// Haliade-X turbines, Hinkley Point C). Kettle: typical 3 kW appliance.
const ANCHORS: Anchor[] = [
  { watts: 8, label: { en: "LED reading bulb", fr: "Ampoule LED de lecture" } },
  { watts: 100, label: { en: "A resting human body (heat)", fr: "Un corps humain au repos (chaleur)" } },
  { watts: 3000, label: { en: "A kettle", fr: "Une bouilloire" } },
  { watts: 13e6, label: { en: "One Dogger Bank wind turbine (GE Haliade-X)", fr: "Une éolienne de Dogger Bank (GE Haliade-X)" } },
  { watts: 3.2e9, label: { en: "Hinkley Point C (two reactors)", fr: "Hinkley Point C (deux réacteurs)" } },
  { watts: 1.3e12, label: { en: "Every power station in the US", fr: "Toutes les centrales des États-Unis" } },
];

const DURATIONS: { hours: number; label: L }[] = [
  { hours: 1, label: { en: "1 hour", fr: "1 heure" } },
  { hours: 24, label: { en: "1 day", fr: "1 jour" } },
  { hours: 8760, label: { en: "1 year", fr: "1 an" } },
];

// Power 101: 1 MW running for a year covers ~800 US homes → ~10.95 MWh per home-year.
const US_HOME_KWH_YEAR = 8760 / 0.8;
const GB_TWH_2017 = 336; // DUKES via Wikipedia
const WORLD_TWH = 30000; // Power 101

function fmtPower(w: number) {
  const units: [number, string][] = [
    [1e12, "TW"],
    [1e9, "GW"],
    [1e6, "MW"],
    [1e3, "kW"],
    [1, "W"],
  ];
  const [d, u] = units.find(([d]) => w >= d) ?? [1, "W"];
  const v = w / d;
  return `${v >= 100 ? Math.round(v) : v >= 10 ? v.toFixed(1) : v.toFixed(2)} ${u}`;
}

function fmtEnergy(wh: number) {
  return `${fmtPower(wh).replace(/W$/, "Wh")}`;
}

export function ScaleWidget() {
  const t = useT();
  const [exp, setExp] = useState(6.5); // log10 of watts
  const [hours, setHours] = useState(8760);
  const watts = 10 ** exp;
  const wh = watts * hours;
  const kwh = wh / 1000;
  const twh = wh / 1e12;
  const nearest = ANCHORS.reduce((a, b) => (Math.abs(Math.log10(b.watts) - exp) < Math.abs(Math.log10(a.watts) - exp) ? b : a));

  const fmtBig = (n: number) =>
    n >= 1e6 ? `${(n / 1e6).toFixed(1)} M` : n >= 1e3 ? `${Math.round(n).toLocaleString()}` : n >= 10 ? Math.round(n).toString() : n.toFixed(2);
  const fmtPct = (p: number) => (p >= 1 ? `${p.toFixed(1)}%` : p >= 0.001 ? `${p.toFixed(3)}%` : "≈ 0%");

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "From a watt to a terawatt", fr: "Du watt au térawatt" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Slide the power (a rate, in watts), pick how long it runs, and see the energy (a quantity, in watt-hours) it adds up to.",
          fr: "Fais glisser la puissance (un débit, en watts), choisis combien de temps elle tourne, et vois l'énergie (une quantité, en wattheures) que ça représente.",
        })}
      </p>

      <div className="lr-controls lr-controls-1">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Power", fr: "Puissance" })}</span>
            <strong>{fmtPower(watts)}</strong>
          </span>
          <input type="range" min={0} max={12.3} step={0.05} value={exp} onChange={(e) => setExp(Number(e.target.value))} />
        </label>
      </div>
      <div className="lr-ladder">
        {ANCHORS.map((a) => (
          <button
            key={a.watts}
            className={a === nearest ? "lr-ladder-step lr-ladder-on" : "lr-ladder-step"}
            onClick={() => setExp(Math.log10(a.watts))}
          >
            <strong>{fmtPower(a.watts)}</strong>
            <span>{t(a.label)}</span>
          </button>
        ))}
      </div>
      <div className="lr-chips">
        {DURATIONS.map((d) => (
          <button key={d.hours} className={hours === d.hours ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setHours(d.hours)}>
            {t({ en: "for", fr: "pendant" })} {t(d.label)}
          </button>
        ))}
      </div>

      <div className="lr-stats">
        <div>
          <div className="lr-stat-label">{t({ en: "Energy", fr: "Énergie" })}</div>
          <div className="lr-stat-big">{fmtEnergy(wh)}</div>
        </div>
        <div className="lr-stat-right">
          <div className="lr-stat-label">{t({ en: "Closest anchor", fr: "Repère le plus proche" })}</div>
          <div className="lr-stat-mid">{t(nearest.label)}</div>
        </div>
      </div>
      <div className="lr-stats-grid">
        <div>
          <div className="lr-stat-label">{t({ en: "US homes for a year", fr: "Foyers américains pendant un an" })}</div>
          <div className="lr-stat-small">{fmtBig(kwh / US_HOME_KWH_YEAR)}</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Share of GB's 2017 consumption", fr: "Part de la conso GB 2017" })}</div>
          <div className="lr-stat-small">{fmtPct((twh / GB_TWH_2017) * 100)}</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Share of world generation (a year)", fr: "Part de la production mondiale (un an)" })}</div>
          <div className="lr-stat-small">{fmtPct((twh / WORLD_TWH) * 100)}</div>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "Click Hinkley Point C, then \"for 1 year\": about 28 TWh if it ran flat out all year, around 8% of GB's 2017 consumption. Then try one turbine for a year. Note that the power never \"accumulates\": only the energy does. Sources: Power 101 ch. 1, Wikipedia (Hinkley Point C, Dogger Bank), DUKES 2017.",
          fr: "Clique sur Hinkley Point C, puis « pendant 1 an » : environ 28 TWh s'il tournait à fond toute l'année, soit autour de 8 % de la consommation GB de 2017. Puis essaie une éolienne pendant un an. Note que la puissance ne « s'accumule » jamais : seule l'énergie s'accumule. Sources : Power 101 ch. 1, Wikipédia (Hinkley Point C, Dogger Bank), DUKES 2017.",
        })}
      </figcaption>
    </figure>
  );
}
