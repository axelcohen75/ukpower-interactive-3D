/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Fact, KeyIdea, NL, Related, Sources, Warning } from "../components/blocks";
import { ParamsWidget } from "../widgets/ParamsWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";
import { SRC } from "./bmShared";

function ParamsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["MEL (Maximum Export Limit)", "Export maximum à un instant donné", "NESO ne peut pas instruire au-dessus : plafonne les offers"],
        ["MIL (Maximum Import Limit)", "Import maximum", "Stockage et demande (une batterie qui charge)"],
        ["SEL (Stable Export Limit)", "Production minimum stable quand l'unité tourne", "L'unité est à 0 ou au-dessus du SEL"],
        ["SIL (Stable Import Limit)", "Même logique côté import", "Stockage et demande"],
        ["Run-up / run-down rates", "Vitesse de montée et de descente (MW/min)", "La vitesse de livraison d'une BOA"],
        ["NDZ, NTO, NTB", "Préavis pour quitter zéro, livrer une offer, livrer un bid", "Si l'unité peut répondre à temps"],
        ["MZT / MNZT", "Temps minimum à l'arrêt / en marche", "Décisions de démarrage et d'arrêt"],
        ["MDO / MDB", "Énergie maximum livrable en offer / en bid", "La durée des actifs limités (batteries)"],
      ]
    : [
        ["MEL (Maximum Export Limit)", "Maximum export at a given time", "NESO can't instruct above it: caps offers"],
        ["MIL (Maximum Import Limit)", "Maximum import", "Storage and demand (a charging battery)"],
        ["SEL (Stable Export Limit)", "Minimum stable output when running", "The unit is at 0 or above SEL"],
        ["SIL (Stable Import Limit)", "Same logic on the import side", "Storage and demand"],
        ["Run-up / run-down rates", "Speed up and down (MW/min)", "How fast a BOA can be delivered"],
        ["NDZ, NTO, NTB", "Notice to leave zero, to deliver offers, to deliver bids", "Whether the unit can respond in time"],
        ["MZT / MNZT", "Minimum time off / on", "Start and stop decisions"],
        ["MDO / MDB", "Maximum energy deliverable as offer / as bid", "The duration of limited assets (batteries)"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th>{fr ? "Paramètre" : "Parameter"}</th>
            <th>{fr ? "Sens" : "Meaning"}</th>
            <th>{fr ? "Ce qu'il contraint" : "What it constrains"}</th>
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

function Simple({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Le BOD dit <b>à quel prix</b> un BMU accepte de bouger ; les paramètres physiques disent <b>ce qu'il peut
            faire</b>. Chaque BMU déclare à NESO ses limites (MEL, MIL, SEL, rampes, préavis), et NESO s'en sert pour savoir
            quelles actions sont faisables.
          </>
        ) : (
          <>
            BOD says <b>at what price</b> a BMU will move; physical parameters say <b>what it can do</b>. Each BMU declares
            its limits to NESO (MEL, MIL, SEL, ramps, notice times), and NESO uses them to know which actions are feasible.
          </>
        )}
      </p>
      <ParamsWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Ces limites doivent refléter la <b>capacité réelle</b>, pas une préférence commerciale. Et contrairement au
              FPN, <b>MEL et MIL peuvent être redéclarés à tout moment</b>, même après la Gate Closure.
            </>
          ) : (
            <>
              These limits must reflect <b>real capability</b>, not commercial preference. And unlike the FPN, <b>MEL and MIL
              can be redeclared at any time</b>, even after Gate Closure.
            </>
          )}
        </p>
      </KeyIdea>
      <ParamsTable lang={lang} />
      <Related slug="fpn">
        {fr
          ? "Le FPN dit ce que l'unité prévoit, le MEL ce qu'elle pourrait faire : l'écart entre les deux est la marge à la hausse de NESO."
          : "The FPN says what the unit plans, MEL what it could do: the gap between them is NESO's upward room."}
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
          ? "Dans la BSC, ces paramètres forment le « Dynamic Data Set » (Section Q 2.1) : rampes de montée et de descente, NDZ, NTO, NTB, MZT, MNZT, SEL, SIL et, depuis la modification GC0166, Maximum Delivery Offer et Maximum Delivery Bid. MEL et MIL sont traités à part (Section Q 2.2). Tous peuvent être changés à tout moment en le notifiant à NESO."
          : "In the BSC these parameters form the \"Dynamic Data Set\" (Section Q 2.1): run-up and run-down rates, NDZ, NTO, NTB, MZT, MNZT, SEL, SIL and, since modification GC0166, Maximum Delivery Offer and Maximum Delivery Bid. MEL and MIL are handled separately (Section Q 2.2). All of them can be changed at any time by notifying NESO."}
      </p>
      <ParamsWidget />
      <ParamsTable lang={lang} />
      <h2>{fr ? "MEL vs FPN" : "MEL vs FPN"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              <b>FPN</b> = ce que l'unité <b>prévoit</b> d'exporter. <b>MEL</b> = le maximum qu'elle <b>pourrait</b>{" "}
              exporter. L'écart est la marge que NESO peut utiliser via des offers.
            </li>
            <li>
              <b>Différence de calendrier</b> : le FPN est figé à la Gate Closure, MEL et MIL peuvent être redéclarés à
              tout moment.
            </li>
          </>
        ) : (
          <>
            <li>
              <b>FPN</b> = what the unit <b>plans</b> to export. <b>MEL</b> = the most it <b>could</b> export. The gap is the
              room NESO can use through offers.
            </li>
            <li>
              <b>Timing difference</b>: the FPN is frozen at Gate Closure; MEL and MIL can be redeclared at any time.
            </li>
          </>
        )}
      </ul>
      <h2>{fr ? "Le lien avec REMIT" : "The link with REMIT"}</h2>
      <p>
        {fr
          ? "Une baisse de capacité imprévue (panne de turbine, restriction réseau) est potentiellement une information privilégiée : elle doit être publiée rapidement, avant de trader dessus, et rester cohérente avec le MEL déclaré. Exemple : un défaut de câble limite un parc de 300 à 150 MW pendant trois jours. Le MEL est redéclaré à 150 MW, un message REMIT est publié, et seulement ensuite le desk peut ajuster sa position forward ou intraday."
          : "An unplanned loss of capability (turbine fault, grid restriction) is potentially inside information: it must be published promptly, before trading on it, and stay consistent with the declared MEL. Example: a cable fault limits a wind farm from 300 to 150 MW for three days. MEL is redeclared at 150 MW, a REMIT message is published, and only then can the desk adjust its forward or intraday position."}
      </p>
      <Warning title={fr ? "♻️ Côté renouvelables" : "♻️ For renewables"}>
        <ul>
          {fr ? (
            <>
              <li>Pour l'éolien et le solaire, le MEL reflète la capacité disponible (turbines ou onduleurs en service, restrictions d'export) ; le FPN reflète la prévision météo.</li>
              <li>Le SEL est souvent bas ou nul : ils peuvent descendre jusqu'à zéro, ce qui les rend faciles à curtailer par des bids.</li>
              <li>Ils ne peuvent pas livrer d'offer au-delà de ce que permet la météo, même si le MEL est plus haut.</li>
            </>
          ) : (
            <>
              <li>For wind and solar, MEL reflects available capacity (turbines or inverters in service, export restrictions); the FPN reflects the weather forecast.</li>
              <li>SEL is often low or zero: they can go all the way down to zero, which makes them easy to curtail through bids.</li>
              <li>They can't deliver offers beyond what the weather allows, even if MEL is higher.</li>
            </>
          )}
        </ul>
      </Warning>
      <h2>{fr ? "Le cas des batteries : GC0166" : "Batteries: GC0166"}</h2>
      <p>
        {fr ? (
          <>
            MEL, MIL et les rampes décrivent une <b>puissance</b>. Pour une batterie, la vraie limite est une{" "}
            <b>quantité d'énergie</b> : combien de temps elle peut tenir. La modification de Grid Code <b>GC0166</b>{" "}
            ajoute pour ces « Limited Duration Assets » trois paramètres : Maximum Delivery Offer (MDO), Maximum Delivery
            Bid (MDB) et Future State of Energy (FSoE). Selon NESO, Ofgem l'a approuvée le 22 octobre 2025, avec une
            échéance de mise en œuvre opérationnelle au 5 novembre 2026. L'objectif affiché : mieux utiliser ces actifs, un
            sujet lié aux <NL slug="boas">skip rates</NL>.
          </>
        ) : (
          <>
            MEL, MIL and ramps describe <b>power</b>. For a battery the real limit is an <b>amount of energy</b>: how long it
            can hold. Grid Code modification <b>GC0166</b> adds three parameters for these "Limited Duration Assets": Maximum
            Delivery Offer (MDO), Maximum Delivery Bid (MDB) and Future State of Energy (FSoE). According to NESO, Ofgem
            approved it on 22 October 2025, with an operational implementation deadline of 5 November 2026. The stated aim:
            make better use of these assets, a topic linked to <NL slug="boas">skip rates</NL>.
          </>
        )}
      </p>
      <Related slug="constraints">
        {fr
          ? "Les paramètres décident si une action est faisable pour l'unité ; les contraintes réseau, si elle l'est pour le système."
          : "Parameters decide whether an action is feasible for the unit; network constraints, whether it is feasible for the system."}
      </Related>
      <Fact title={fr ? "Tout est redéclarable, rien n'est caché" : "Everything can be redeclared, nothing is hidden"}>
        <p>
          {fr
            ? "Quand un MEL ou un MIL change après la Gate Closure, NESO doit transmettre la nouvelle valeur au BMRA au plus tard cinq minutes après l'avoir reçue (BSC, Section Q 6.1). Une redéclaration se voit donc presque en direct sur Elexon Insights."
            : "When a MEL or MIL changes after Gate Closure, NESO must pass the new value to the BMRA no later than five minutes after receiving it (BSC, Section Q 6.1). So a redeclaration shows up almost live on Elexon Insights."}
        </p>
      </Fact>
      <Sources items={[SRC.sectionQ, SRC.skip, SRC.insights]} />
    </>
  );
}

export const bmuParameters: NotionContent = {
  slug: "bmu-parameters",
  minutes: 8,
  lede: {
    en: "Bid-offer data say at what price a unit will move; physical parameters say what it can actually do, how fast, and with how much notice.",
    fr: "Les bid-offer data disent à quel prix une unité accepte de bouger ; les paramètres physiques disent ce qu'elle peut vraiment faire, à quelle vitesse et avec quel préavis.",
  },
  prereqs: ["fpn", "bm-units"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"MEL is frozen at Gate Closure, like the FPN.\"", fr: "« Le MEL est figé à la Gate Closure, comme le FPN. »" },
      truth: {
        en: "MEL and MIL can be redeclared at any time. The FPN can't.",
        fr: "MEL et MIL se redéclarent à tout moment. Le FPN, non.",
      },
    },
    {
      myth: { en: "\"A wind farm with MEL 200 and FPN 150 can offer 50 MW.\"", fr: "« Un éolien avec MEL 200 et FPN 150 peut offrir 50 MW. »" },
      truth: {
        en: "Only if the wind blows more than forecast. Upward room is capped by the weather, not just by MEL.",
        fr: "Seulement si le vent souffle plus que prévu. La marge à la hausse est plafonnée par la météo, pas seulement par le MEL.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "A CCGT has SEL 300 MW. Can NESO instruct it to 150 MW?", fr: "Une CCGT a un SEL de 300 MW. NESO peut-il l'instruire à 150 MW ?" },
      a: {
        en: "No: it runs at 0 or at least 300 MW. Below SEL means shutting down.",
        fr: "Non : elle tourne à 0 ou à au moins 300 MW. Sous le SEL, c'est l'arrêt.",
      },
    },
    {
      q: { en: "Why did batteries need new parameters (MDO, MDB)?", fr: "Pourquoi les batteries avaient-elles besoin de nouveaux paramètres (MDO, MDB) ?" },
      a: {
        en: "MEL, MIL and ramps describe power, not stored energy: NESO couldn't see how long a battery could hold an instruction.",
        fr: "MEL, MIL et rampes décrivent une puissance, pas l'énergie stockée : NESO ne voyait pas combien de temps une batterie pouvait tenir une instruction.",
      },
    },
  ],
};
