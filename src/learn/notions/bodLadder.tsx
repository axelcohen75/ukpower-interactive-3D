/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Fact, KeyIdea, Related, Sources, Warning } from "../components/blocks";
import { BodWidget } from "../widgets/BodWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";
import { SRC } from "./bmShared";

function OfferBidTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["Pour un producteur", "Produire plus que le FPN", "Produire moins que le FPN"],
        ["Pour la demande / le stockage", "Consommer moins", "Consommer plus"],
        ["Sens commercial", "L'unité vend de l'énergie à NESO", "L'unité rachète de l'énergie à NESO"],
        ["Si accepté", "L'unité reçoit volume × offer", "L'unité paie volume × bid ; elle est payée si le bid est négatif"],
      ]
    : [
        ["For a generator", "Produce more than the FPN", "Produce less than the FPN"],
        ["For demand / storage", "Consume less", "Consume more"],
        ["Commercial meaning", "The unit sells energy to NESO", "The unit buys back energy from NESO"],
        ["If accepted", "The unit receives volume × offer", "The unit pays volume × bid; it is paid if the bid is negative"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th />
            <th>Offer</th>
            <th>Bid</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td>
                <b>{r[0]}</b>
              </td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Ladder({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows = [
    { n: "+2", mw: fr ? "+100 → +200 MW" : "+100 → +200 MW", offer: "£110", bid: "£95", main: "offer" },
    { n: "+1", mw: "0 → +100 MW", offer: "£95", bid: "£85", main: "offer" },
    { n: "FPN", mw: "600 MW", offer: "", bid: "", main: "" },
    { n: "−1", mw: "0 → −300 MW", offer: "£80", bid: "£70", main: "bid" },
    { n: "−2", mw: "−300 → −600 MW", offer: "£120", bid: "£30", main: "bid" },
  ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table lr-table-dense lr-num-table">
        <thead>
          <tr>
            <th>{fr ? "Paire" : "Pair"}</th>
            <th>{fr ? "MW vs FPN" : "MW vs FPN"}</th>
            <th>Offer</th>
            <th>Bid</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.n} className={r.n === "FPN" ? "lr-row-on" : ""}>
              <td>{r.n}</td>
              <td>{r.mw}</td>
              <td>{r.main === "offer" ? <b>{r.offer}</b> : r.offer}</td>
              <td>{r.main === "bid" ? <b>{r.bid}</b> : r.bid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Simple({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Avant la Gate Closure, chaque BMU envoie une <b>échelle de paires bid/offer</b> : des tranches de MW au-dessus
            et en dessous de son FPN, chacune avec un <b>prix d'offer</b> et un <b>prix de bid</b> en £/MWh. NESO pioche
            ensuite dedans pour équilibrer le système.
          </>
        ) : (
          <>
            Before Gate Closure each BMU sends a <b>ladder of bid-offer pairs</b>: MW ranges above and below its FPN, each
            with an <b>offer price</b> and a <b>bid price</b> in £/MWh. NESO then picks from them to balance the system.
          </>
        )}
      </p>
      <OfferBidTable lang={lang} />
      <BodWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Les mots sont <b>ceux du participant</b> : une offer vend de l'énergie en plus à NESO, un bid rachète de
              l'énergie que l'unité avait prévu de produire. D'où le prix : <b>offer ≥ coût de produire plus</b>,{" "}
              <b>bid ≤ ce que l'unité économise en produisant moins</b>.
            </>
          ) : (
            <>
              The words are <b>the participant's</b>: an offer sells extra energy to NESO, a bid buys back energy the unit had
              planned to produce. Hence the pricing: <b>offer ≥ cost of producing more</b>, <b>bid ≤ what the unit saves by
              producing less</b>.
            </>
          )}
        </p>
      </KeyIdea>
      <Related slug="bm-step-by-step">
        {fr
          ? "À l'étape 3 de la vue d'ensemble, les paires sont dessinées autour du FPN de la batterie, de l'éolien et de la CCGT."
          : "In step 3 of the overview, the pairs are drawn around the FPN of the battery, the wind farm and the CCGT."}
      </Related>
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr
          ? "Le BOD (Bid-Offer Data) est la liste de prix d'un BMU pour une SP. C'est lui qui transforme une capacité physique en action achetable par NESO, et c'est là que se joue la stratégie commerciale d'un actif flexible."
          : "BOD (Bid-Offer Data) is a BMU's price list for one SP. It turns physical capability into an action NESO can buy, and it is where a flexible asset's commercial strategy plays out."}
      </p>
      <OfferBidTable lang={lang} />
      <h2>{fr ? "L'échelle : des paires autour du FPN" : "The ladder: pairs around the FPN"}</h2>
      <p>{fr ? "Exemple d'une CCGT à 600 MW (illustratif) :" : "Example of a CCGT at 600 MW (illustrative):"}</p>
      <Ladder lang={lang} />
      <ul>
        {fr ? (
          <>
            <li>
              Jusqu'à <b>5 paires positives</b> (numérotées +1 à +5, au-dessus du FPN) et <b>5 négatives</b> (−1 à −5), par
              BMU et par SP (BSC, Section Q 4.1.5).
            </li>
            <li>
              Dans chaque paire, <b>l'offer ne peut pas être inférieure au bid</b> (Section Q 4.1.4). Dans une paire
              positive, l'offer est l'action principale et le bid l'annule ; dans une paire négative, l'inverse.
            </li>
            <li>
              <b>Pourquoi deux prix</b> : le spread est la marge de l'unité si une action est acceptée puis annulée. Paire
              +1 à £95 / £85 : NESO accepte l'offer (paie £95), puis l'annule par le bid (l'unité rend £85). L'unité garde
              £10/MWh.
            </li>
            <li>Le BOD peut changer jusqu'à la Gate Closure, puis il est figé pour la SP, comme le FPN.</li>
            <li>Les volumes restent plafonnés par les paramètres physiques (MEL, SEL) : une paire ne peut pas offrir plus que l'unité ne peut faire.</li>
          </>
        ) : (
          <>
            <li>
              Up to <b>5 positive pairs</b> (numbered +1 to +5, above the FPN) and <b>5 negative ones</b> (−1 to −5), per BMU
              and per SP (BSC, Section Q 4.1.5).
            </li>
            <li>
              Within each pair, <b>the offer can't be below the bid</b> (Section Q 4.1.4). In a positive pair the offer is the
              main action and the bid undoes it; in a negative pair, the reverse.
            </li>
            <li>
              <b>Why two prices</b>: the spread is the unit's margin if an action is accepted then undone. Pair +1 at £95 /
              £85: NESO accepts the offer (pays £95), then undoes it through the bid (the unit pays back £85). The unit keeps
              £10/MWh.
            </li>
            <li>BOD can change until Gate Closure, then it is frozen for the SP, like the FPN.</li>
            <li>Volumes stay capped by physical parameters (MEL, SEL): a pair can't offer more than the unit can do.</li>
          </>
        )}
      </ul>
      <BodWidget />
      <h2>{fr ? "Comment chaque actif fixe son prix" : "How each asset prices"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              <b>CCGT</b> : offer au-dessus du SRMC (gaz + carbone + usure), bid en dessous. Avec un SRMC à £78, un bid à
              £70 coûte £70 mais économise £78 de combustible : +£8/MWh.
            </li>
            <li>
              <b>Batterie</b> : pas de combustible. Son bid laisse plus d'énergie en stock (elle décharge moins ou charge
              plus), donc il se compare au prix auquel elle pourra revendre cette énergie, moins les pertes. Son offer vide
              le stock : elle doit valoir plus que la revente future.
            </li>
          </>
        ) : (
          <>
            <li>
              <b>CCGT</b>: offer above SRMC (gas + carbon + wear), bid below. With SRMC at £78, a bid at £70 costs £70 but
              saves £78 of fuel: +£8/MWh.
            </li>
            <li>
              <b>Battery</b>: no fuel. Its bid leaves more energy in store (it discharges less or charges more), so it is
              compared with the price at which it can resell that energy, minus losses. Its offer empties the store: it must
              be worth more than the future resale.
            </li>
          </>
        )}
      </ul>
      <Warning title={fr ? "♻️ Côté renouvelables" : "♻️ For renewables"}>
        <ul>
          {fr ? (
            <>
              <li>Un éolien n'économise aucun combustible en produisant moins : son bid part de £0/MWh.</li>
              <li>
                Il perd aussi le soutien lié à chaque MWh (ROC, REGO, certains CfD) : il demande donc à être payé pour
                réduire, et son bid devient <b>négatif</b>. Exemple (parc sous RO, illustratif) : environ £65/MWh de ROC et
                REGO perdus, donc un bid vers −£65/MWh ; 5 MWh curtailés rapportent £325 au parc.
              </li>
              <li>Les offers servent peu : impossible de dépasser la météo, donc les paires positives sont absentes ou très chères.</li>
            </>
          ) : (
            <>
              <li>A wind farm saves no fuel by producing less: its bid starts around £0/MWh.</li>
              <li>
                It also loses the support tied to each MWh (ROCs, REGOs, some CfDs), so it asks to be paid to curtail: its bid
                turns <b>negative</b>. Example (RO wind farm, illustrative): about £65/MWh of ROCs and REGOs lost, so a bid
                near −£65/MWh; 5 MWh curtailed pays the farm £325.
              </li>
              <li>Offers are of little use: it can't beat the weather, so positive pairs are absent or very expensive.</li>
            </>
          )}
        </ul>
      </Warning>
      <Related slug="support-schemes">
        {fr
          ? "Le niveau du bid négatif d'un éolien dépend directement de son régime de soutien (RO, CfD) : c'est ce qu'il perd par MWh non produit."
          : "How negative a wind farm's bid is depends directly on its support scheme (RO, CfD): that's what it loses per MWh not produced."}
      </Related>
      <Related slug="capex-vs-srmc">
        {fr ? "Pour une centrale thermique, le SRMC est le plancher naturel de l'offer et le plafond du bid." : "For a thermal plant, SRMC is the natural floor for the offer and the ceiling for the bid."}
      </Related>
      <Fact title={fr ? "Un bid positif, c'est l'actif qui paie" : "A positive bid means the asset pays"}>
        <p>
          {fr
            ? "Quand NESO accepte un bid positif, c'est l'actif qui paie NESO : il rachète l'énergie qu'il ne produit pas, et y gagne s'il économise plus qu'il ne paie. Un bid négatif inverse le sens : NESO paie l'actif pour qu'il produise moins."
            : "When NESO accepts a positive bid, the asset pays NESO: it buys back the energy it no longer produces, and gains if it saves more than it pays. A negative bid flips the direction: NESO pays the asset to produce less."}
        </p>
      </Fact>
      <Sources items={[SRC.sectionQ, SRC.insights, SRC.elexonBm]} />
    </>
  );
}

export const bodLadder: NotionContent = {
  slug: "bod-ladder",
  minutes: 9,
  lede: {
    en: "Bid-Offer Data set the price at which a BMU will move away from its FPN: a ladder of up to five pairs above and five below, each with an offer and a bid.",
    fr: "Les Bid-Offer Data fixent le prix auquel un BMU accepte de s'écarter de son FPN : une échelle de cinq paires au plus au-dessus et cinq en dessous, chacune avec une offer et un bid.",
  },
  prereqs: ["fpn", "bmu-parameters"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"A bid is the price the asset gets paid.\"", fr: "« Le bid, c'est le prix que l'actif touche. »" },
      truth: {
        en: "A positive bid is what the asset pays NESO. It only receives money when the bid is negative.",
        fr: "Un bid positif, c'est ce que l'actif paie à NESO. Il ne touche de l'argent que si le bid est négatif.",
      },
    },
    {
      myth: { en: "\"Offer and bid of a pair can be anything.\"", fr: "« L'offer et le bid d'une paire peuvent être n'importe quoi. »" },
      truth: {
        en: "The BSC requires offer ≥ bid in every pair, so an action accepted then undone never loses the unit money.",
        fr: "La BSC impose offer ≥ bid dans chaque paire : une action acceptée puis annulée ne fait jamais perdre d'argent à l'unité.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "A CCGT has SRMC £80. Its pair −1 bids £70. NESO accepts 50 MWh of it. Gain or loss?",
        fr: "Une CCGT a un SRMC de £80. Sa paire −1 bide à £70. NESO en accepte 50 MWh. Gain ou perte ?",
      },
      a: {
        en: "Gain: it pays 50 × £70 = £3,500 but saves 50 × £80 = £4,000 of fuel, so +£500.",
        fr: "Gain : elle paie 50 × £70 = £3 500 mais économise 50 × £80 = £4 000 de combustible, soit +£500.",
      },
    },
    {
      q: { en: "Why are a wind farm's positive pairs often missing?", fr: "Pourquoi les paires positives d'un éolien sont-elles souvent absentes ?" },
      a: {
        en: "It can't produce more than the wind gives: there is nothing credible to offer upwards.",
        fr: "Il ne peut pas produire plus que le vent : il n'a rien de crédible à offrir à la hausse.",
      },
    },
  ],
};
