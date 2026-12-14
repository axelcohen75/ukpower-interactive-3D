import { useState } from "react";
import { useT, type L } from "../prefs";

interface Unit {
  id: "wind" | "nuclear" | "gas" | "peaker";
  name: L;
  capacity: number;
  srmc: number;
  color: string;
}

// The toy system from the notes: four units, a town peaking at 90 MW.
const UNITS: Unit[] = [
  { id: "wind", name: { en: "Wind", fr: "Éolien" }, capacity: 20, srmc: 1, color: "#14b8a6" },
  { id: "nuclear", name: { en: "Nuclear", fr: "Nucléaire" }, capacity: 50, srmc: 2, color: "#eab308" },
  { id: "gas", name: { en: "Gas turbines", fr: "Turbines gaz" }, capacity: 25, srmc: 4, color: "#64748b" },
  { id: "peaker", name: { en: "Gas peaker", fr: "Peaker gaz" }, capacity: 5, srmc: 6, color: "#ef4444" },
];

// Low overnight, morning rise, 50 MW at 14:00, 90 MW evening peak.
const DEMAND_BY_HOUR = [26, 21, 18, 17, 18, 22, 32, 45, 55, 58, 56, 54, 52, 51, 50, 53, 62, 78, 90, 85, 72, 58, 44, 33];

const MAX_MW = 100;
const MAX_PRICE = 7;

function dispatch(demand: number, windMW: number) {
  let remaining = demand;
  let marginal: Unit | null = null;
  const rows = UNITS.map((unit) => {
    const available = unit.id === "wind" ? windMW : unit.capacity;
    const used = Math.min(available, Math.max(remaining, 0));
    if (used > 0) marginal = unit;
    remaining -= used;
    return { unit, available, used };
  });
  const shortfall = Math.max(remaining, 0);
  const price = marginal ? (marginal as Unit).srmc : 0;
  return { rows, marginal: marginal as Unit | null, price, shortfall };
}

const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;

export function MeritOrderWidget() {
  const t = useT();
  const [hour, setHour] = useState(14);
  const [wind, setWind] = useState(20);
  const demand = DEMAND_BY_HOUR[hour];
  const result = dispatch(demand, wind);

  // chart geometry
  const W = 600;
  const H = 230;
  const PL = 44;
  const PR = 12;
  const PT = 14;
  const PB = 30;
  const xs = (mw: number) => PL + (mw / MAX_MW) * (W - PL - PR);
  const ys = (p: number) => PT + (1 - p / MAX_PRICE) * (H - PT - PB);

  const blocks = result.rows.map((row, i) => ({
    ...row,
    x0: result.rows.slice(0, i).reduce((sum, r) => sum + r.available, 0),
  }));

  const short = result.shortfall > 0;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "The merit order, live", fr: "Le merit order en direct" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Pick an hour and how windy it is. Generators are called cheapest-first until demand is met. The last one called sets the price for everyone.",
          fr: "Choisis une heure et la force du vent. Les centrales sont appelées de la moins chère à la plus chère jusqu'à couvrir la demande. La dernière appelée fixe le prix pour tout le monde.",
        })}
      </p>

      <div className="lr-controls">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Hour of day", fr: "Heure" })}</span>
            <strong>
              {hh(hour)} · {demand} MW
            </strong>
          </span>
          <input type="range" min={0} max={23} step={1} value={hour} onChange={(e) => setHour(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Wind output", fr: "Production éolienne" })}</span>
            <strong>{wind} / 20 MW</strong>
          </span>
          <input type="range" min={0} max={20} step={1} value={wind} onChange={(e) => setWind(Number(e.target.value))} />
        </label>
      </div>

      <div className="lr-chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="lr-chart" role="img" aria-label={t({ en: "Merit order supply curve", fr: "Courbe d'offre en merit order" })}>
          {[0, 2, 4, 6].map((p) => (
            <g key={p}>
              <line x1={PL} x2={W - PR} y1={ys(p)} y2={ys(p)} className="lr-grid" />
              <text x={PL - 8} y={ys(p) + 4} className="lr-axis" textAnchor="end">
                £{p}
              </text>
            </g>
          ))}
          {[0, 25, 50, 75, 100].map((mw) => (
            <text key={mw} x={xs(mw)} y={H - 10} className="lr-axis" textAnchor={mw === MAX_MW ? "end" : "middle"}>
              {mw} MW
            </text>
          ))}

          {blocks.map((b) => {
            if (b.available <= 0) return null;
            const isMarginal = result.marginal?.id === b.unit.id;
            return (
              <g key={b.unit.id}>
                <rect
                  x={xs(b.x0)}
                  y={ys(b.unit.srmc)}
                  width={xs(b.x0 + b.available) - xs(b.x0)}
                  height={ys(0) - ys(b.unit.srmc)}
                  fill={b.unit.color}
                  opacity={0.22}
                />
                {b.used > 0 && (
                  <rect
                    x={xs(b.x0)}
                    y={ys(b.unit.srmc)}
                    width={xs(b.x0 + b.used) - xs(b.x0)}
                    height={ys(0) - ys(b.unit.srmc)}
                    fill={b.unit.color}
                  />
                )}
                {isMarginal && !short && (
                  <rect
                    x={xs(b.x0)}
                    y={ys(b.unit.srmc)}
                    width={xs(b.x0 + b.available) - xs(b.x0)}
                    height={ys(0) - ys(b.unit.srmc)}
                    fill="none"
                    className="lr-marginal-outline"
                  />
                )}
                {b.available >= 9 && (
                  <text x={(xs(b.x0) + xs(b.x0 + b.available)) / 2} y={ys(b.unit.srmc) - 6} className="lr-bar-label" textAnchor="middle">
                    {t(b.unit.name)}
                  </text>
                )}
              </g>
            );
          })}

          {!short && (
            <line x1={PL} x2={xs(demand)} y1={ys(result.price)} y2={ys(result.price)} className="lr-price-line" />
          )}
          <line x1={xs(demand)} x2={xs(demand)} y1={PT} y2={ys(0)} className={short ? "lr-demand-line lr-demand-short" : "lr-demand-line"} />
          <text x={xs(demand) + 5} y={PT + 10} className="lr-demand-label">
            {t({ en: "demand", fr: "demande" })}
          </text>
        </svg>
      </div>

      <div className="lr-stats">
        <div>
          <div className="lr-stat-label">{t({ en: "Clearing price", fr: "Clearing price" })}</div>
          {short ? (
            <div className="lr-stat-big lr-bad">{t({ en: `${result.shortfall} MW short`, fr: `${result.shortfall} MW manquants` })}</div>
          ) : (
            <div className="lr-stat-big">£{result.price}/MWh</div>
          )}
        </div>
        <div className="lr-stat-right">
          <div className="lr-stat-label">{t({ en: "Set by", fr: "Fixé par" })}</div>
          <div className="lr-stat-mid">{short ? t({ en: "nobody", fr: "personne" }) : result.marginal ? t(result.marginal.name) : ""}</div>
        </div>
      </div>

      <div className="lr-stats-grid">
        {result.rows
          .filter((r) => r.used > 0)
          .map((r) => (
            <div key={r.unit.id}>
              <div className="lr-stat-label">
                <span className="lr-dot" style={{ background: r.unit.color }} />
                {t(r.unit.name)} · {r.used} MW
                {!short && t({ en: " · margin", fr: " · marge" })}
              </div>
              <div className="lr-stat-small lr-nowrap">
                {short ? (
                  t({ en: `costs £${r.unit.srmc}/MWh`, fr: `coûte £${r.unit.srmc}/MWh` })
                ) : (
                  <>
                    +£{result.price - r.unit.srmc}/MWh{" "}
                    <span className="lr-muted">
                      (£{result.price} − £{r.unit.srmc})
                    </span>
                  </>
                )}
              </div>
            </div>
          ))}
      </div>

      <div className="lr-day-strip">
        <div className="lr-stat-label">
          {t({ en: "Price across the day (same wind). Click an hour.", fr: "Le prix sur la journée (même vent). Clique sur une heure." })}
        </div>
        <div className="lr-day-bars">
          {DEMAND_BY_HOUR.map((d, h) => {
            const r = dispatch(d, wind);
            const isShort = r.shortfall > 0;
            const height = isShort ? 100 : (r.price / MAX_PRICE) * 100;
            return (
              <button
                key={h}
                className={h === hour ? "lr-day-bar lr-day-bar-active" : "lr-day-bar"}
                onClick={() => setHour(h)}
                title={`${hh(h)} · ${d} MW · ${isShort ? t({ en: "short", fr: "manque" }) : `£${r.price}`}`}
                aria-label={`${hh(h)}`}
              >
                <span
                  style={{
                    height: `${height}%`,
                    background: isShort ? "repeating-linear-gradient(45deg,#ef4444 0 3px,#fecaca 3px 6px)" : r.marginal?.color,
                  }}
                />
              </button>
            );
          })}
        </div>
        <div className="lr-day-axis">
          <span>00h</span>
          <span>06h</span>
          <span>12h</span>
          <span>18h</span>
          <span>23h</span>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "Start at 14:00 with full wind: nuclear is marginal at £2. Slide to 18:00: gas turbines take over and the price doubles. Now drop the wind below 15 MW: the peaker becomes marginal at £6. Drop it to zero: even the peaker isn't enough, and the system is short.",
          fr: "Pars de 14:00 avec plein vent : le nucléaire est marginal à £2. Passe à 18:00 : les turbines gaz prennent le relais et le prix double. Descends maintenant le vent sous 15 MW : le peaker devient marginal à £6. Mets-le à zéro : même le peaker ne suffit plus, le système est en manque.",
        })}
      </figcaption>
    </figure>
  );
}
