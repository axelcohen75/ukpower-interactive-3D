import { useState } from "react";
import { useT, type L } from "../prefs";

// One month, illustrative numbers. The wind farm expects 1,000 MWh; every
// contract is struck at £70/MWh. The market price stands for the price the
// farm's own output would fetch (capture price), so shape and reference-price
// basis are left out on purpose.
const EXPECTED = 1000;
const STRIKE = 70;
const FLOOR = 50;
const PREMIUM = 4;

interface Row {
  id: string;
  name: L;
  calc: (q: number, p: number) => number;
  /** How the number is built, for the selected contract. */
  how: (q: number, p: number) => L;
  priceRisk: L;
  volumeRisk: L;
}

const gbp = (v: number) => `${v < 0 ? "−" : ""}£${Math.abs(Math.round(v)).toLocaleString("en-GB")}`;

const SELLER: Row[] = [
  {
    id: "merchant",
    name: { en: "Merchant (spot)", fr: "Merchant (spot)" },
    calc: (q, p) => q * p,
    how: (q, p) => ({ en: `${q} MWh × £${p}`, fr: `${q} MWh × £${p}` }),
    priceRisk: { en: "Generator", fr: "Producteur" },
    volumeRisk: { en: "Generator", fr: "Producteur" },
  },
  {
    id: "baseload",
    name: { en: "Forward or baseload PPA", fr: "Forward ou PPA baseload" },
    calc: (q, p) => EXPECTED * STRIKE + (q - EXPECTED) * p,
    how: (q, p) => {
      const gap = q - EXPECTED;
      return gap >= 0
        ? { en: `1,000 MWh × £70, plus ${gap} MWh surplus sold at £${p}`, fr: `1 000 MWh × £70, plus ${gap} MWh de surplus vendus à £${p}` }
        : { en: `1,000 MWh × £70, minus ${-gap} MWh bought back at £${p}`, fr: `1 000 MWh × £70, moins ${-gap} MWh rachetés à £${p}` };
    },
    priceRisk: { en: "Hedged on 1,000 MWh", fr: "Couvert sur 1 000 MWh" },
    volumeRisk: { en: "Generator, at market price", fr: "Producteur, au prix du marché" },
  },
  {
    id: "pap",
    name: { en: "Pay-as-produced PPA", fr: "PPA pay-as-produced" },
    calc: (q) => q * STRIKE,
    how: (q) => ({ en: `${q} MWh × £70: the buyer takes whatever is produced`, fr: `${q} MWh × £70 : l'acheteur prend tout ce qui est produit` }),
    priceRisk: { en: "Buyer", fr: "Acheteur" },
    volumeRisk: { en: "Buyer (fills its needs elsewhere)", fr: "Acheteur (complète ailleurs)" },
  },
  {
    id: "cfd",
    name: { en: "CfD or virtual PPA", fr: "CfD ou PPA virtuel" },
    calc: (q) => q * STRIKE,
    how: (q, p) => ({
      en: `${q} MWh sold at £${p} (${gbp(q * p)}) + difference ${gbp(q * (STRIKE - p))} ${p > STRIKE ? "paid back" : "received"}`,
      fr: `${q} MWh vendus à £${p} (${gbp(q * p)}) + différence de ${gbp(q * (STRIKE - p))} ${p > STRIKE ? "reversée" : "reçue"}`,
    }),
    priceRisk: { en: "Counterparty (LCCC or buyer), both ways", fr: "Contrepartie (LCCC ou acheteur), dans les deux sens" },
    volumeRisk: { en: "Generator (paid only on what it produces)", fr: "Producteur (payé seulement sur ce qu'il produit)" },
  },
  {
    id: "floor",
    name: { en: "Merchant with a £50 floor", fr: "Merchant avec floor à £50" },
    calc: (q, p) => q * (Math.max(p, FLOOR) - PREMIUM),
    how: (q, p) => ({
      en: `${q} MWh × max(£${p}, £50), minus a £4/MWh premium`,
      fr: `${q} MWh × max(£${p}, £50), moins une prime de £4/MWh`,
    }),
    priceRisk: { en: "Floor seller below £50; generator above", fr: "Vendeur du floor sous £50 ; producteur au-dessus" },
    volumeRisk: { en: "Generator", fr: "Producteur" },
  },
];

const BUYER: Row[] = [
  {
    id: "firm",
    name: { en: "Firm volume (forward)", fr: "Volume ferme (forward)" },
    calc: (n, p) => EXPECTED * STRIKE - (EXPECTED - n) * p,
    how: (n, p) =>
      n <= EXPECTED
        ? { en: `Takes 1,000 MWh at £70, resells ${EXPECTED - n} MWh at £${p}`, fr: `Prend 1 000 MWh à £70, revend ${EXPECTED - n} MWh à £${p}` }
        : { en: `Takes 1,000 MWh at £70, buys ${n - EXPECTED} MWh more at £${p}`, fr: `Prend 1 000 MWh à £70, achète ${n - EXPECTED} MWh de plus à £${p}` },
    priceRisk: { en: "Hedged on 1,000 MWh", fr: "Couvert sur 1 000 MWh" },
    volumeRisk: { en: "Buyer, at market price", fr: "Acheteur, au prix du marché" },
  },
  {
    id: "tap",
    name: { en: "Take-and-pay (no minimum)", fr: "Take-and-pay (sans minimum)" },
    calc: (n, p) => Math.min(n, EXPECTED) * STRIKE + Math.max(n - EXPECTED, 0) * p,
    how: (n, p) =>
      n <= EXPECTED
        ? { en: `Pays only what it takes: ${n} MWh × £70`, fr: `Ne paie que ce qu'il prend : ${n} MWh × £70` }
        : { en: `1,000 MWh × £70, then ${n - EXPECTED} MWh at £${p}`, fr: `1 000 MWh × £70, puis ${n - EXPECTED} MWh à £${p}` },
    priceRisk: { en: "Hedged up to 1,000 MWh", fr: "Couvert jusqu'à 1 000 MWh" },
    volumeRisk: { en: "Seller", fr: "Vendeur" },
  },
  {
    id: "top",
    name: { en: "Take-or-pay at 80%", fr: "Take-or-pay à 80 %" },
    calc: (n, p) => Math.max(Math.min(n, EXPECTED), 800) * STRIKE + Math.max(n - EXPECTED, 0) * p,
    how: (n, p) =>
      n < 800
        ? { en: `Pays for 800 MWh × £70 but only takes ${n}: ${800 - n} MWh paid for nothing`, fr: `Paie 800 MWh × £70 mais n'en prend que ${n} : ${800 - n} MWh payés pour rien` }
        : n <= EXPECTED
          ? { en: `Above the 800 MWh minimum: ${n} MWh × £70`, fr: `Au-dessus du minimum de 800 MWh : ${n} MWh × £70` }
          : { en: `1,000 MWh × £70, then ${n - EXPECTED} MWh at £${p}`, fr: `1 000 MWh × £70, puis ${n - EXPECTED} MWh à £${p}` },
    priceRisk: { en: "Hedged up to 1,000 MWh", fr: "Couvert jusqu'à 1 000 MWh" },
    volumeRisk: { en: "Buyer below 800 MWh, seller above", fr: "Acheteur sous 800 MWh, vendeur au-dessus" },
  },
  {
    id: "swing",
    name: { en: "Swing 80–120%", fr: "Swing 80–120 %" },
    calc: (n, p) => Math.max(Math.min(n, 1200), 800) * STRIKE + Math.max(n - 1200, 0) * p,
    how: (n, p) =>
      n < 800
        ? { en: `Minimum 800 MWh × £70: ${800 - n} MWh paid for nothing`, fr: `Minimum 800 MWh × £70 : ${800 - n} MWh payés pour rien` }
        : n <= 1200
          ? { en: `Anywhere between 800 and 1,200 MWh at £70: ${n} MWh`, fr: `Entre 800 et 1 200 MWh à £70 : ${n} MWh` }
          : { en: `1,200 MWh × £70, then ${n - 1200} MWh at £${p}`, fr: `1 200 MWh × £70, puis ${n - 1200} MWh à £${p}` },
    priceRisk: { en: "Hedged up to 1,200 MWh", fr: "Couvert jusqu'à 1 200 MWh" },
    volumeRisk: { en: "Shared: the flexibility is paid in the price", fr: "Partagé : la flexibilité se paie dans le prix" },
  },
];

export function ContractWidget() {
  const t = useT();
  const [side, setSide] = useState<"seller" | "buyer">("seller");
  const [vol, setVol] = useState(80);
  const [price, setPrice] = useState(110);
  const [sel, setSel] = useState("baseload");

  const rows = side === "seller" ? SELLER : BUYER;
  const q = Math.round((EXPECTED * vol) / 100);
  const vals = rows.map((r) => r.calc(q, price));
  const maxAbs = Math.max(...vals.map(Math.abs), 1);
  const cur = rows.find((r) => r.id === sel) ?? rows[0];
  const curVal = cur.calc(q, price);

  const switchSide = (s: "seller" | "buyer") => {
    setSide(s);
    setSel(s === "seller" ? "baseload" : "top");
    setVol(s === "seller" ? 80 : 60);
  };

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Same month, different contracts", fr: "Même mois, contrats différents" })}</div>
      <p className="lr-widget-desc">
        {side === "seller"
          ? t({
              en: "A wind farm expects 1,000 MWh this month. Every contract is struck at £70/MWh. Move the wind and the market price, and see what each contract pays.",
              fr: "Un parc éolien attend 1 000 MWh ce mois-ci. Tous les contrats sont signés à £70/MWh. Bouge le vent et le prix du marché, et regarde ce que paie chaque contrat.",
            })
          : t({
              en: "An industrial site has contracted 1,000 MWh at £70/MWh. Its real need moves with its production. Compare what each volume clause costs it.",
              fr: "Un site industriel a contracté 1 000 MWh à £70/MWh. Son besoin réel varie avec son activité. Compare ce que lui coûte chaque clause de volume.",
            })}
      </p>
      <div className="lr-chips">
        <button className={side === "seller" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => switchSide("seller")}>
          {t({ en: "Seller side: price and volume", fr: "Côté vendeur : prix et volume" })}
        </button>
        <button className={side === "buyer" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => switchSide("buyer")}>
          {t({ en: "Buyer side: volume clauses", fr: "Côté acheteur : clauses de volume" })}
        </button>
      </div>
      <div className="lr-controls">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{side === "seller" ? t({ en: "Wind this month", fr: "Vent ce mois-ci" }) : t({ en: "Real need", fr: "Besoin réel" })}</span>
            <strong>
              {q.toLocaleString("en-GB")} MWh ({vol}%)
            </strong>
          </span>
          <input type="range" min={40} max={140} step={5} value={vol} onChange={(e) => setVol(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Market price", fr: "Prix du marché" })}</span>
            <strong>£{price}/MWh</strong>
          </span>
          <input type="range" min={10} max={200} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
        </label>
      </div>

      <div className="lr-ct-bars" role="list">
        {rows.map((r, i) => (
          <button
            key={r.id}
            role="listitem"
            className={r.id === cur.id ? "lr-ct-row lr-ct-row-on" : "lr-ct-row"}
            onClick={() => setSel(r.id)}
          >
            <span className="lr-ct-name">{t(r.name)}</span>
            <span className="lr-ct-track">
              <span className="lr-ct-fill" style={{ width: `${(100 * Math.abs(vals[i])) / maxAbs}%` }} />
            </span>
            <strong className="lr-ct-val">{gbp(vals[i])}</strong>
          </button>
        ))}
      </div>

      <div className="lr-ct-detail">
        <div className="lr-ct-detail-head">
          <strong>{t(cur.name)}</strong>
          <span>
            {side === "seller" ? t({ en: "revenue", fr: "revenu" }) : t({ en: "cost", fr: "coût" })} {gbp(curVal)}
            {q > 0 && (
              <>
                {" "}
                · {gbp(curVal / q)}/MWh {side === "seller" ? t({ en: "produced", fr: "produit" }) : t({ en: "consumed", fr: "consommé" })}
              </>
            )}
          </span>
        </div>
        <p>{t(cur.how(q, price))}</p>
        <dl className="lr-map-facts">
          <div>
            <dt>{t({ en: "Price risk", fr: "Risque prix" })}</dt>
            <dd>{t(cur.priceRisk)}</dd>
          </div>
          <div>
            <dt>{t({ en: "Volume risk", fr: "Risque volume" })}</dt>
            <dd>{t(cur.volumeRisk)}</dd>
          </div>
        </dl>
      </div>
      <figcaption className="lr-widget-note">
        {side === "seller"
          ? t({
              en: "Try low wind with a high price: the baseload seller buys back its shortfall exactly when power is expensive. Illustrative numbers; the market price stands for the farm's capture price, so shape and reference-price gaps are left out.",
              fr: "Essaie peu de vent avec un prix élevé : le vendeur baseload rachète son manque précisément quand l'électricité est chère. Chiffres illustratifs ; le prix du marché représente le capture price du parc, les écarts de shape et de prix de référence sont laissés de côté.",
            })
          : t({
              en: "Try a 60% need: under take-or-pay the site pays for 800 MWh anyway. Real contracts often add make-up rights to recover volume paid but not taken. Illustrative numbers.",
              fr: "Essaie un besoin à 60 % : en take-or-pay, le site paie quand même 800 MWh. Les vrais contrats ajoutent souvent un droit de rattrapage (make-up) pour récupérer plus tard le volume payé mais non pris. Chiffres illustratifs.",
            })}
      </figcaption>
    </figure>
  );
}
