import { useState } from "react";
import { useT, type L } from "../prefs";

// "What would NESO do?": a toy BM with a handful of bids and offers.
// Illustrative units and prices; the mechanics (no clearing, pay-as-bid,
// speed matters) are the real ones.

interface Action {
  name: L;
  mw: number;
  price: number; // £/MWh: offer price, or bid price
  notice: number; // minutes before it starts moving
  ramp: number; // MW/min once moving
}

const OFFERS: Action[] = [
  { name: { en: "CCGT, already running", fr: "CCGT déjà en marche" }, mw: 300, price: 95, notice: 2, ramp: 15 },
  { name: { en: "CCGT, switched off", fr: "CCGT à l'arrêt" }, mw: 400, price: 85, notice: 60, ramp: 15 },
  { name: { en: "Battery A", fr: "Batterie A" }, mw: 100, price: 130, notice: 0, ramp: 100 },
  { name: { en: "Battery B", fr: "Batterie B" }, mw: 100, price: 150, notice: 0, ramp: 100 },
  { name: { en: "OCGT peaker", fr: "OCGT (peaker)" }, mw: 200, price: 180, notice: 3, ramp: 40 },
];
const BIDS: Action[] = [
  { name: { en: "CCGT down to SEL", fr: "CCGT jusqu'au SEL" }, mw: 300, price: 70, notice: 2, ramp: 15 },
  { name: { en: "Battery A charging", fr: "Batterie A qui charge" }, mw: 100, price: 60, notice: 0, ramp: 100 },
  { name: { en: "Wind farm (curtail)", fr: "Parc éolien (curtailment)" }, mw: 400, price: -65, notice: 1, ramp: 100 },
];

function availableIn(a: Action, minutes: number) {
  return Math.max(0, Math.min(a.mw, (minutes - a.notice) * a.ramp));
}

export function BmChoiceWidget() {
  const t = useT();
  const [gap, setGap] = useState(400); // + = system short (MW)
  const [deadline, setDeadline] = useState<5 | 60>(5);
  const short = gap >= 0;
  const need = Math.abs(gap);
  const list = (short ? [...OFFERS].sort((a, b) => a.price - b.price) : [...BIDS].sort((a, b) => b.price - a.price)).map((a) => ({
    a,
    avail: availableIn(a, deadline),
  }));
  const rows = list.reduce<{ a: Action; avail: number; take: number }[]>((acc, r) => {
    const done = acc.reduce((s, x) => s + x.take, 0);
    return [...acc, { ...r, take: Math.min(need - done, r.avail) }];
  }, []);
  const left = need - rows.reduce((s, r) => s + r.take, 0);
  const used = rows.filter((r) => r.take > 0);
  // Cost to NESO per hour held: offers cost it the offer price; bids earn it the bid price.
  const costPAB = used.reduce((s, r) => s + r.take * (short ? r.a.price : -r.a.price), 0);
  const marginal = used.length ? used[used.length - 1].a.price : 0;
  const costPAC = used.reduce((s, r) => s + r.take, 0) * (short ? marginal : -marginal);
  const fmt = (v: number) => `${v < 0 ? "−" : ""}£${Math.abs(Math.round(v)).toLocaleString("en-GB")}`;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "What would NESO do?", fr: "Que ferait NESO ?" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "After Gate Closure, an imbalance appears (wind under or over-delivering). NESO has a few bids and offers on its screen. Set the gap and how fast it must be fixed.",
          fr: "Après la Gate Closure, un écart apparaît (le vent livre moins ou plus que prévu). NESO a quelques bids et offers sur son écran. Choisis l'écart et le délai pour le corriger.",
        })}
      </p>
      <div className="lr-controls lr-controls-1">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>
              {short
                ? t({ en: "System short by", fr: "Système short de" })
                : t({ en: "System long by", fr: "Système long de" })}
            </span>
            <strong>{need} MW</strong>
          </span>
          <input type="range" min={-600} max={900} step={50} value={gap} onChange={(e) => setGap(Number(e.target.value))} />
        </label>
      </div>
      <div className="lr-chips">
        <button className={deadline === 5 ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setDeadline(5)}>
          {t({ en: "Fix it within 5 min", fr: "À corriger en 5 min" })}
        </button>
        <button className={deadline === 60 ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setDeadline(60)}>
          {t({ en: "Within the hour", fr: "Dans l'heure" })}
        </button>
      </div>
      <div className="lr-table-wrap">
        <table className="lr-table lr-table-dense lr-num-table">
          <thead>
            <tr>
              <th>{short ? "Offers" : "Bids"}</th>
              <th>£/MWh</th>
              <th>{t({ en: "MW in time", fr: "MW à temps" })}</th>
              <th>{t({ en: "Accepted", fr: "Accepté" })}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={t(r.a.name)} className={r.take > 0 ? "lr-row-on" : r.avail === 0 ? "lr-row-off" : ""}>
                <td>{t(r.a.name)}</td>
                <td>{r.a.price < 0 ? `−£${-r.a.price}` : `£${r.a.price}`}</td>
                <td>
                  {Math.round(r.avail)} / {r.a.mw}
                </td>
                <td>{r.take > 0 ? `${Math.round(r.take)} MW` : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="lr-stats-grid">
        <div>
          <div className="lr-stat-label">{t({ en: "Cost to NESO, pay-as-bid (per hour)", fr: "Coût pour NESO, pay-as-bid (par heure)" })}</div>
          <div className="lr-stat-mid">{fmt(costPAB)}</div>
        </div>
        <div>
          <div className="lr-stat-label">
            {t({ en: "If everyone got the last price (pay-as-clear)", fr: "Si tout le monde touchait le dernier prix (pay-as-clear)" })}
          </div>
          <div className="lr-stat-mid">{fmt(costPAC)}</div>
        </div>
      </div>
      {left > 0 && (
        <p className="lr-bad-text lr-widget-alert">
          {t({
            en: `${Math.round(left)} MW still missing: nothing else can move in time. NESO would turn to reserve contracts, demand reduction or, in the extreme, the tools of a system stress event.`,
            fr: `Il manque encore ${Math.round(left)} MW : rien d'autre ne bouge à temps. NESO passerait par ses contrats de réserve, de la réduction de demande ou, à l'extrême, les outils d'une situation de tension système.`,
          })}
        </p>
      )}
      <figcaption className="lr-widget-note">
        {t({
          en: "Compare 5 min and one hour with the system short by 400 MW: the switched-off CCGT is the cheapest offer but needs an hour's notice, so in a hurry NESO pays batteries more. Each accepted action is paid its own price: there is no clearing price. Negative cost = NESO receives money (bids it is paid for). Illustrative numbers; the real control room also weighs location and constraints.",
          fr: "Compare 5 min et une heure avec un système short de 400 MW : la CCGT à l'arrêt est l'offer la moins chère, mais il lui faut une heure de préavis. Dans l'urgence, NESO paie donc plus cher des batteries. Chaque action acceptée est payée à son propre prix : il n'y a pas de prix de clearing. Coût négatif = NESO encaisse (bids que l'actif lui paie). Chiffres illustratifs ; la vraie salle de contrôle pèse aussi la localisation et les contraintes.",
        })}
      </figcaption>
    </figure>
  );
}
