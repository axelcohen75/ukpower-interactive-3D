import { useState } from "react";
import { useT } from "../prefs";

const KWH_PER_THERM = 29.3071;

function Num({ value, onChange, step = 1 }: { value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <input
      className="lr-num"
      type="number"
      value={Number.isFinite(value) ? value : 0}
      step={step}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

export function ConverterWidget() {
  const t = useT();
  const [mw, setMw] = useState(10);
  const [h, setH] = useState(745);
  const [price, setPrice] = useState(80);
  const [therm, setTherm] = useState(90);
  const [gbpMwh, setGbpMwh] = useState(250);

  const mwh = mw * h;
  const value = mwh * price;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "The desk converter", fr: "Le convertisseur du desk" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "The four conversions that come up every day. Change any figure.",
          fr: "Les quatre conversions qui reviennent tous les jours. Modifie n'importe quel chiffre.",
        })}
      </p>
      <div className="lr-conv">
        <div className="lr-conv-card">
          <div className="lr-conv-title">{t({ en: "Power × time = energy", fr: "Puissance × temps = énergie" })}</div>
          <div className="lr-conv-row">
            <Num value={mw} onChange={setMw} /> MW × <Num value={h} onChange={setH} /> h
          </div>
          <div className="lr-conv-out">= {mwh.toLocaleString()} MWh</div>
          <div className="lr-conv-hint">
            {t({
              en: "745 h = October 2026 baseload (31 days + the clock-change hour).",
              fr: "745 h = baseload d'octobre 2026 (31 jours + l'heure du changement d'heure).",
            })}
          </div>
        </div>
        <div className="lr-conv-card">
          <div className="lr-conv-title">{t({ en: "Energy × price = value", fr: "Énergie × prix = valeur" })}</div>
          <div className="lr-conv-row">
            {mwh.toLocaleString()} MWh × £<Num value={price} onChange={setPrice} />
            /MWh
          </div>
          <div className="lr-conv-out">= £{Math.round(value).toLocaleString()}</div>
          <div className="lr-conv-hint">{t({ en: "The notional of the trade above.", fr: "Le nominal du trade ci-dessus." })}</div>
        </div>
        <div className="lr-conv-card">
          <div className="lr-conv-title">{t({ en: "Gas: p/therm → £/MWh", fr: "Gaz : p/therm → £/MWh" })}</div>
          <div className="lr-conv-row">
            <Num value={therm} onChange={setTherm} /> p/therm
          </div>
          <div className="lr-conv-out">= £{((therm / 100 / KWH_PER_THERM) * 1000).toFixed(2)}/MWh</div>
          <div className="lr-conv-hint">{t({ en: "1 therm = 29.3071 kWh of gas.", fr: "1 therm = 29,3071 kWh de gaz." })}</div>
        </div>
        <div className="lr-conv-card">
          <div className="lr-conv-title">{t({ en: "Wholesale → retail units", fr: "Unités wholesale → retail" })}</div>
          <div className="lr-conv-row">
            £<Num value={gbpMwh} onChange={setGbpMwh} />
            /MWh
          </div>
          <div className="lr-conv-out">= {(gbpMwh / 10).toFixed(1)} p/kWh</div>
          <div className="lr-conv-hint">
            {t({
              en: "Divide by 10. A household bill is in p/kWh; the wholesale market in £/MWh.",
              fr: "On divise par 10. La facture d'un foyer est en p/kWh ; le marché de gros en £/MWh.",
            })}
          </div>
        </div>
      </div>
    </figure>
  );
}
