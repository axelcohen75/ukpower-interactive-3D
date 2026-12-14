import { useState } from "react";
import { useT } from "../prefs";

// 1 therm = 29.3071 kWh, so p/therm × 0.341214 = £/MWh of gas (thermal).
const P_PER_THERM_TO_GBP_PER_MWH = 1 / 100 / 0.0293071;
// ≈0.18 tCO2 per MWh of gas burned (gross calorific value, the basis NBP is
// quoted on), per the UK government's GHG conversion factors.
const TCO2_PER_MWH_GAS = 0.184;
const CARBON_PRICE_SUPPORT = 18; // £/tCO2, paid by GB generators on top of the UK ETS
const VARIABLE_OM = 3; // £/MWh, illustrative

export function SrmcWidget() {
  const t = useT();
  const [gasP, setGasP] = useState(90);
  const [eff, setEff] = useState(53);
  const [ets, setEts] = useState(40);
  const [power, setPower] = useState(85);

  const gasPerMwhTh = gasP * P_PER_THERM_TO_GBP_PER_MWH;
  const e = eff / 100;
  const fuel = gasPerMwhTh / e;
  const carbonPrice = ets + CARBON_PRICE_SUPPORT;
  const carbon = (carbonPrice * TCO2_PER_MWH_GAS) / e;
  const srmc = fuel + carbon + VARIABLE_OM;
  const spread = power - srmc;
  const runs = spread > 0;

  const parts = [
    { key: "fuel", label: t({ en: "Gas", fr: "Gaz" }), value: fuel, color: "#64748b" },
    { key: "carbon", label: t({ en: "Carbon", fr: "Carbone" }), value: carbon, color: "#a855f7" },
    { key: "vom", label: "O&M", value: VARIABLE_OM, color: "#94a3b8" },
  ];

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Where a gas plant's SRMC comes from", fr: "D'où vient le SRMC d'une centrale gaz" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Set the gas price, the plant's efficiency and the carbon price. The SRMC is the cost of the gas burned plus the carbon emitted per MWh of electricity. Compare it with the power price: the gap is the clean spark spread.",
          fr: "Règle le prix du gaz, le rendement de la centrale et le prix du carbone. Le SRMC, c'est le coût du gaz brûlé plus celui du carbone émis par MWh d'électricité. Compare-le au prix de l'électricité : l'écart, c'est le clean spark spread.",
        })}
      </p>

      <div className="lr-controls">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Gas price (NBP)", fr: "Prix du gaz (NBP)" })}</span>
            <strong>
              {gasP} p/therm · £{gasPerMwhTh.toFixed(1)}/MWh
            </strong>
          </span>
          <input type="range" min={30} max={300} step={5} value={gasP} onChange={(e2) => setGasP(Number(e2.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Efficiency", fr: "Rendement" })}</span>
            <strong>
              {eff}% · {eff >= 48 ? "CCGT" : "OCGT"}
            </strong>
          </span>
          <input type="range" min={33} max={60} step={1} value={eff} onChange={(e2) => setEff(Number(e2.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "UK ETS price", fr: "Prix UK ETS" })}</span>
            <strong>
              £{ets}/t + £{CARBON_PRICE_SUPPORT} CPS
            </strong>
          </span>
          <input type="range" min={0} max={120} step={1} value={ets} onChange={(e2) => setEts(Number(e2.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Power price", fr: "Prix de l'électricité" })}</span>
            <strong>£{power}/MWh</strong>
          </span>
          <input type="range" min={0} max={300} step={1} value={power} onChange={(e2) => setPower(Number(e2.target.value))} />
        </label>
      </div>

      <div className="lr-stats">
        <div>
          <div className="lr-stat-label">SRMC</div>
          <div className="lr-stat-big">£{srmc.toFixed(0)}/MWh</div>
        </div>
        <div className="lr-stat-right">
          <div className="lr-stat-label">Clean spark spread</div>
          <div className={runs ? "lr-stat-mid lr-good" : "lr-stat-mid lr-bad-text"}>
            {spread >= 0 ? "+" : "−"}£{Math.abs(spread).toFixed(0)}/MWh
          </div>
          <div className="lr-stat-label">
            {runs
              ? t({ en: "in the money: the plant runs", fr: "dans la monnaie : la centrale tourne" })
              : t({ en: "out of the money: it stays off", fr: "hors de la monnaie : elle reste à l'arrêt" })}
          </div>
        </div>
      </div>

      <div className="lr-stackbar" aria-hidden="true">
        {parts.map((p) => (
          <span key={p.key} style={{ flexGrow: p.value, background: p.color }} />
        ))}
      </div>
      <div className="lr-stats-grid">
        {parts.map((p) => (
          <div key={p.key}>
            <div className="lr-stat-label">
              <span className="lr-dot" style={{ background: p.color }} />
              {p.label}
            </div>
            <div className="lr-stat-small">£{p.value.toFixed(1)}/MWh</div>
          </div>
        ))}
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: `Drop the efficiency to 38% (a peaker): the same gas now costs far more per MWh, which is why peakers sit at the top of the stack. Then push the gas price up: every gas plant's SRMC rises with it, and since gas is usually the marginal plant in GB, so does the power price. Assumptions: ${TCO2_PER_MWH_GAS} tCO2 per MWh of gas, Carbon Price Support of £${CARBON_PRICE_SUPPORT}/t, £${VARIABLE_OM}/MWh of variable O&M.`,
          fr: `Baisse le rendement à 38 % (un peaker) : le même gaz coûte bien plus cher par MWh, c'est pour ça que les peakers sont en haut du stack. Puis monte le prix du gaz : le SRMC de toutes les centrales gaz monte avec, et comme le gaz est en général la centrale marginale en GB, le prix de l'électricité aussi. Hypothèses : ${TCO2_PER_MWH_GAS} tCO2 par MWh de gaz, Carbon Price Support de £${CARBON_PRICE_SUPPORT}/t, £${VARIABLE_OM}/MWh d'O&M variable.`,
        })}
      </figcaption>
    </figure>
  );
}
