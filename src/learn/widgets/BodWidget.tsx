import { useState } from "react";
import { useT } from "../prefs";

type Tab = "ccgt" | "wind" | "battery";

function Margin({ label, value, hint }: { label: string; value: number; hint: string }) {
  return (
    <div>
      <div className="lr-stat-label">{label}</div>
      <div className={value < 0 ? "lr-stat-mid lr-bad-text" : "lr-stat-mid lr-good"}>
        {value < 0 ? "−" : "+"}£{Math.abs(Math.round(value))}/MWh
      </div>
      <div className="lr-stat-label">{hint}</div>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, unit = "£/MWh" }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit?: string }) {
  return (
    <label className="lr-control">
      <span className="lr-control-head">
        <span>{label}</span>
        <strong>
          {unit === "£/MWh" ? `${value < 0 ? "−" : ""}£${Math.abs(value)}/MWh` : `${value}${unit}`}
        </strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function BodWidget() {
  const t = useT();
  const [tab, setTab] = useState<Tab>("ccgt");
  // CCGT
  const [srmc, setSrmc] = useState(78);
  const [offer, setOffer] = useState(95);
  const [bid, setBid] = useState(70);
  // Wind
  const [support, setSupport] = useState(65);
  const [wbid, setWbid] = useState(-65);
  // Battery
  const [later, setLater] = useState(90);
  const [eff, setEff] = useState(88);
  const [boffer, setBoffer] = useState(120);
  const [bbid, setBbid] = useState(60);

  const setOfferSafe = (v: number) => {
    setOffer(v);
    if (v < bid) setBid(v);
  };
  const setBidSafe = (v: number) => {
    setBid(v);
    if (v > offer) setOffer(v);
  };
  const setBofferSafe = (v: number) => {
    setBoffer(v);
    if (v < bbid) setBbid(v);
  };
  const setBbidSafe = (v: number) => {
    setBbid(v);
    if (v > boffer) setBoffer(v);
  };

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Price your own bid and offer", fr: "Fixe toi-même ton bid et ton offer" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "A good bid-offer pair makes money whichever way NESO uses it. Set the prices and check the margin per MWh in each case.",
          fr: "Une bonne paire bid/offer gagne de l'argent quel que soit l'usage qu'en fait NESO. Fixe les prix et regarde la marge par MWh dans chaque cas.",
        })}
      </p>
      <div className="lr-chips">
        <button className={tab === "ccgt" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setTab("ccgt")}>
          {t({ en: "Gas CCGT", fr: "CCGT gaz" })}
        </button>
        <button className={tab === "wind" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setTab("wind")}>
          {t({ en: "Wind (RO)", fr: "Éolien (RO)" })}
        </button>
        <button className={tab === "battery" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setTab("battery")}>
          {t({ en: "Battery", fr: "Batterie" })}
        </button>
      </div>

      {tab === "ccgt" && (
        <>
          <div className="lr-controls">
            <Slider label={t({ en: "SRMC (gas + carbon)", fr: "SRMC (gaz + carbone)" })} value={srmc} min={40} max={150} step={1} onChange={setSrmc} />
            <Slider label="Offer" value={offer} min={30} max={200} step={1} onChange={setOfferSafe} />
            <Slider label="Bid" value={bid} min={0} max={200} step={1} onChange={setBidSafe} />
          </div>
          <div className="lr-stats-grid lr-stats-3">
            <Margin
              label={t({ en: "Offer accepted", fr: "Offer acceptée" })}
              value={offer - srmc}
              hint={t({ en: "paid the offer, burns gas at SRMC", fr: "touche l'offer, brûle du gaz au SRMC" })}
            />
            <Margin
              label={t({ en: "Bid accepted", fr: "Bid accepté" })}
              value={srmc - bid}
              hint={t({ en: "pays the bid, saves gas at SRMC", fr: "paie le bid, économise du gaz au SRMC" })}
            />
            <Margin
              label={t({ en: "Accepted, then undone", fr: "Accepté puis annulé" })}
              value={offer - bid}
              hint={t({ en: "the spread: offer in, bid out", fr: "le spread : offer encaissée, bid payé" })}
            />
          </div>
        </>
      )}

      {tab === "wind" && (
        <>
          <div className="lr-controls">
            <Slider label={t({ en: "Support lost per MWh (ROCs, REGOs)", fr: "Soutien perdu par MWh (ROC, REGO)" })} value={support} min={0} max={120} step={1} onChange={setSupport} />
            <Slider label="Bid" value={wbid} min={-150} max={20} step={1} onChange={setWbid} />
          </div>
          <div className="lr-stats-grid">
            <Margin
              label={t({ en: "Bid accepted (per MWh curtailed)", fr: "Bid accepté (par MWh curtailé)" })}
              value={-wbid - support}
              hint={t({ en: "receives −bid, loses the support, saves no fuel", fr: "reçoit −bid, perd le soutien, n'économise aucun combustible" })}
            />
            <div>
              <div className="lr-stat-label">{t({ en: "Break-even bid", fr: "Bid d'équilibre" })}</div>
              <div className="lr-stat-mid">−£{support}/MWh</div>
              <div className="lr-stat-label">
                {t({
                  en: `5 MWh curtailed at your bid: the farm ${wbid < 0 ? "receives" : "pays"} £${Math.abs(5 * wbid)}`,
                  fr: `5 MWh curtailés à ton bid : le parc ${wbid < 0 ? "reçoit" : "paie"} £${Math.abs(5 * wbid)}`,
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === "battery" && (
        <>
          <div className="lr-controls">
            <Slider label={t({ en: "Price it expects to sell at later", fr: "Prix de revente attendu plus tard" })} value={later} min={20} max={200} step={1} onChange={setLater} />
            <Slider label={t({ en: "Round-trip efficiency", fr: "Rendement aller-retour" })} value={eff} min={70} max={95} step={1} onChange={setEff} unit="%" />
            <Slider label="Offer" value={boffer} min={0} max={250} step={1} onChange={setBofferSafe} />
            <Slider label="Bid" value={bbid} min={-50} max={200} step={1} onChange={setBbidSafe} />
          </div>
          <div className="lr-stats-grid lr-stats-3">
            <Margin
              label={t({ en: "Offer: discharge 1 MWh more now", fr: "Offer : décharger 1 MWh de plus maintenant" })}
              value={boffer - later}
              hint={t({ en: "paid the offer, that MWh can't be sold later", fr: "touche l'offer, ce MWh ne sera pas revendu plus tard" })}
            />
            <Margin
              label={t({ en: "Bid: discharge 1 MWh less", fr: "Bid : décharger 1 MWh de moins" })}
              value={later - bbid}
              hint={t({ en: "pays the bid, keeps the MWh to sell later", fr: "paie le bid, garde le MWh pour le revendre" })}
            />
            <Margin
              label={t({ en: "Bid: charge 1 MWh more", fr: "Bid : charger 1 MWh de plus" })}
              value={(later * eff) / 100 - bbid}
              hint={t({ en: "pays the bid, stores it minus losses", fr: "paie le bid, stocke ce MWh moins les pertes" })}
            />
          </div>
        </>
      )}

      <figcaption className="lr-widget-note">
        {t({
          en: "The BSC requires offer ≥ bid within a pair: the sliders enforce it. Wear, start costs and the risk of not being able to resell are left out. Illustrative numbers.",
          fr: "La BSC impose offer ≥ bid dans une paire : les curseurs le font respecter. L'usure, les coûts de démarrage et le risque de ne pas pouvoir revendre sont laissés de côté. Chiffres illustratifs.",
        })}
      </figcaption>
    </figure>
  );
}
