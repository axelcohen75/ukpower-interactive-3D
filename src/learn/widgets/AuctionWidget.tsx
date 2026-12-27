import { useState } from "react";
import { useT } from "../prefs";

// One service (Dynamic Containment Low), one 4-hour EFA block, illustrative
// offers. NESO buys up to its requirement at no more than its maximum price;
// offers are taken cheapest first and the marginal one can be part-filled.

interface Offer {
  id: string;
  name: string;
  mw: number;
  price: number;
  mine?: boolean;
}

const OTHERS: Offer[] = [
  { id: "a", name: "A", mw: 40, price: 1.5 },
  { id: "b", name: "B", mw: 60, price: 2.5 },
  { id: "c", name: "C", mw: 30, price: 3.5 },
  { id: "d", name: "D", mw: 50, price: 5 },
  { id: "e", name: "E", mw: 40, price: 7 },
  { id: "f", name: "F", mw: 60, price: 9 },
  { id: "g", name: "G", mw: 50, price: 12 },
];

const MY_MW = 50;
const HOURS = 4;
const MAX_Y = 20;

interface Row {
  o: Offer;
  take: number;
}

/** Cheapest first, up to the requirement, never above NESO's maximum price. */
function clear(offers: Offer[], req: number, cap: number) {
  const rows: Row[] = [];
  let left = req;
  let clearing = 0;
  for (const o of offers) {
    const take = o.price <= cap ? Math.min(o.mw, left) : 0;
    if (take > 0) clearing = o.price;
    left -= take;
    rows.push({ o, take });
  }
  return { rows, clearing, left };
}

const gbp = (v: number) => `£${Math.round(v).toLocaleString("en-GB")}`;
const p2 = (v: number) => `£${v.toFixed(2)}`;

export function AuctionWidget() {
  const t = useT();
  const [req, setReq] = useState(200);
  const [cap, setCap] = useState(15);
  const [mine, setMine] = useState(4);
  const [rule, setRule] = useState<"clear" | "bid">("clear");

  const offers: Offer[] = [...OTHERS, { id: "me", name: t({ en: "You", fr: "Toi" }), mw: MY_MW, price: mine, mine: true }].sort(
    (x, y) => x.price - y.price || (x.mine ? 1 : 0) - (y.mine ? 1 : 0),
  );

  const { rows, clearing, left } = clear(offers, req, cap);
  const bought = req - left;
  const short = left;
  const me = rows.find((r) => r.o.mine)!;
  const myPrice = rule === "clear" ? clearing : mine;
  const myRevenue = me.take * myPrice * HOURS;
  const costClear = bought * clearing * HOURS;
  const costBid = rows.reduce((s, r) => s + r.take * r.o.price, 0) * HOURS;

  // chart
  const totalMW = offers.reduce((s, o) => s + o.mw, 0);
  const W = 620;
  const H = 240;
  const PL = 40;
  const PR = 14;
  const PT = 12;
  const PB = 30;
  const xs = (mw: number) => PL + (mw / totalMW) * (W - PL - PR);
  const ys = (p: number) => PT + (1 - Math.min(p, MAX_Y) / MAX_Y) * (H - PT - PB);
  const starts = rows.map((_, i) => rows.slice(0, i).reduce((sum, r) => sum + r.o.mw, 0));

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Bid your battery into a reverse auction", fr: "Place ta batterie dans une enchère inversée" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "NESO wants Dynamic Containment Low for one 4-hour EFA block. Seven providers have already bid. Set NESO's requirement and its maximum price, then choose the price of your 50 MW battery.",
          fr: "NESO veut de la Dynamic Containment Low pour un bloc EFA de 4 heures. Sept fournisseurs ont déjà fait leur offre. Règle le besoin de NESO et son prix maximum, puis choisis le prix de ta batterie de 50 MW.",
        })}
      </p>
      <div className="lr-chips">
        <button className={rule === "clear" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setRule("clear")}>
          {t({ en: "Pay-as-clear (NESO's rule)", fr: "Pay-as-clear (la règle NESO)" })}
        </button>
        <button className={rule === "bid" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setRule("bid")}>
          {t({ en: "Pay-as-bid (for comparison)", fr: "Pay-as-bid (pour comparer)" })}
        </button>
      </div>
      <div className="lr-controls lr-controls-3">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "NESO requirement", fr: "Besoin de NESO" })}</span>
            <strong>{req} MW</strong>
          </span>
          <input type="range" min={80} max={340} step={10} value={req} onChange={(e) => setReq(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "NESO maximum price", fr: "Prix max de NESO" })}</span>
            <strong>£{cap}/MW/h</strong>
          </span>
          <input type="range" min={2} max={20} step={1} value={cap} onChange={(e) => setCap(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Your offer price", fr: "Ton prix d'offre" })}</span>
            <strong>{p2(mine)}/MW/h</strong>
          </span>
          <input type="range" min={0} max={16} step={0.5} value={mine} onChange={(e) => setMine(Number(e.target.value))} />
        </label>
      </div>

      <div className="lr-chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="lr-chart" role="img" aria-label={t({ en: "Supply stack of offers", fr: "Empilement des offres" })}>
          {[0, 5, 10, 15, 20].map((p) => (
            <g key={p}>
              <line x1={PL} x2={W - PR} y1={ys(p)} y2={ys(p)} className="lr-grid" />
              <text x={PL - 6} y={ys(p) + 4} className="lr-axis" textAnchor="end">
                £{p}
              </text>
            </g>
          ))}
          {rows.map((r, i) => {
            const xa = xs(starts[i]);
            const xb = xs(starts[i] + r.o.mw);
            const xt = xs(starts[i] + r.take);
            return (
              <g key={r.o.id}>
                <rect x={xa} y={ys(r.o.price)} width={xb - xa - 1} height={ys(0) - ys(r.o.price)} className={r.o.mine ? "lr-au-bar lr-au-mine lr-au-faded" : "lr-au-bar lr-au-faded"} />
                {r.take > 0 && (
                  <rect x={xa} y={ys(r.o.price)} width={Math.max(xt - xa - 1, 1)} height={ys(0) - ys(r.o.price)} className={r.o.mine ? "lr-au-bar lr-au-mine" : "lr-au-bar"} />
                )}
              </g>
            );
          })}
          <line x1={PL} x2={W - PR} y1={ys(cap)} y2={ys(cap)} className="lr-au-cap" />
          <text x={W - PR} y={ys(cap) - 5} className="lr-axis" textAnchor="end">
            {t({ en: "NESO max price", fr: "prix max NESO" })}
          </text>
          <line x1={xs(Math.min(req, totalMW))} x2={xs(Math.min(req, totalMW))} y1={PT} y2={ys(0)} className="lr-au-req" />
          <text x={xs(Math.min(req, totalMW)) + 4} y={PT + 10} className="lr-axis" textAnchor={req > totalMW * 0.75 ? "end" : "start"}>
            {t({ en: "requirement", fr: "besoin" })} {req} MW
          </text>
          {bought > 0 && rule === "clear" && <line x1={PL} x2={xs(bought)} y1={ys(clearing)} y2={ys(clearing)} className="lr-au-clear" />}
          {rows.map((r, i) => (
            <text key={r.o.id} x={(xs(starts[i]) + xs(starts[i] + r.o.mw)) / 2} y={ys(r.o.price) - 5} className="lr-bar-label lr-au-label" textAnchor="middle">
              {r.o.name}
            </text>
          ))}
          {[0, 100, 200, 300].map((mw) => (
            <text key={mw} x={xs(mw)} y={H - 10} className="lr-axis" textAnchor={mw === 0 ? "start" : "middle"}>
              {mw} MW
            </text>
          ))}
        </svg>
      </div>

      <div className="lr-au-stats">
        <div>
          <span>{t({ en: "Clearing price", fr: "Prix de clearing" })}</span>
          <strong>{bought > 0 ? `${p2(clearing)}/MW/h` : "-"}</strong>
        </div>
        <div>
          <span>{t({ en: "Your battery", fr: "Ta batterie" })}</span>
          <strong>
            {me.take === MY_MW
              ? t({ en: "accepted, 50 MW", fr: "retenue, 50 MW" })
              : me.take > 0
                ? t({ en: `part-filled, ${me.take} MW`, fr: `retenue en partie, ${me.take} MW` })
                : t({ en: "rejected", fr: "rejetée" })}
          </strong>
        </div>
        <div>
          <span>{t({ en: "Your revenue for the block", fr: "Ton revenu sur le bloc" })}</span>
          <strong>{gbp(myRevenue)}</strong>
        </div>
        <div>
          <span>{t({ en: "NESO's bill", fr: "Facture de NESO" })}</span>
          <strong>{gbp(rule === "clear" ? costClear : costBid)}</strong>
        </div>
      </div>
      <p className="lr-au-explain">
        {short > 0
          ? t({
              en: `Not enough offers at or below NESO's maximum price: ${short} MW of the requirement stay unfilled. NESO would have to find them elsewhere, often at a higher cost in the BM.`,
              fr: `Pas assez d'offres sous le prix max de NESO : ${short} MW du besoin restent non couverts. NESO devra les trouver ailleurs, souvent plus cher dans le BM.`,
            })
          : rule === "clear"
            ? t({
                en: `Every accepted MW is paid ${p2(clearing)}/MW/h, the price of the last offer needed. ${me.take > 0 ? `You asked ${p2(mine)} and receive ${p2(clearing)}: the gap is your margin.` : "Lower your price below the clearing price to get in."}`,
                fr: `Chaque MW retenu est payé ${p2(clearing)}/MW/h, le prix de la dernière offre nécessaire. ${me.take > 0 ? `Tu demandais ${p2(mine)} et tu touches ${p2(clearing)} : l'écart est ta marge.` : "Baisse ton prix sous le prix de clearing pour être retenu."}`,
              })
            : t({
                en: `Each accepted offer is paid its own price. NESO's bill drops from ${gbp(costClear)} to ${gbp(costBid)} for the same offers, but in a real pay-as-bid market everyone would raise their bids to guess the clearing price.`,
                fr: `Chaque offre retenue est payée à son propre prix. La facture de NESO passe de ${gbp(costClear)} à ${gbp(costBid)} pour les mêmes offres, mais dans un vrai marché pay-as-bid, chacun monterait son prix pour deviner le clearing.`,
              })}
      </p>
      <figcaption className="lr-widget-note">
        {t({
          en: "Revenue = MW accepted × price × 4 hours. Illustrative offers; the real auction clears three response services and three reserve products together, with baskets and substitutions (see below).",
          fr: "Revenu = MW retenus × prix × 4 heures. Offres illustratives ; la vraie enchère traite ensemble trois services de réponse et trois de réserve, avec des paniers et des substitutions (voir plus bas).",
        })}
      </figcaption>
    </figure>
  );
}
