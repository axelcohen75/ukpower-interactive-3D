/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Fact, KeyIdea, Related, Sources, Warning } from "../components/blocks";
import { BmuIdWidget } from "../widgets/BmuIdWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";
import { SRC } from "./bmShared";

function PrimarySecondary({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["Rôle", "Compter l'énergie produite ou consommée", "Proposer la flexibilité d'actifs à NESO"],
        ["Enregistré par", "Le responsable de l'énergie (producteur, fournisseur)", "Un Virtual Lead Party (VLP), souvent un agrégateur"],
        ["Volumes mesurés", "Tout son import / export", "Seulement les écarts qu'il livre"],
        ["Peut aller au BM ?", "Oui, s'il est enregistré auprès de NESO", "Oui, c'est sa raison d'être"],
      ]
    : [
        ["Role", "Accounts for the energy produced or consumed", "Offers the flexibility of assets to NESO"],
        ["Registered by", "The party responsible for the energy (generator, supplier)", "A Virtual Lead Party (VLP), often an aggregator"],
        ["Metered volumes", "Its full import / export", "Only the deviations it delivers"],
        ["Can it take part in the BM?", "Yes, if registered with NESO", "Yes, that is its purpose"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th />
            <th>{fr ? "BMU primaire" : "Primary BMU"}</th>
            <th>{fr ? "BMU secondaire" : "Secondary BMU"}</th>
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
            Une <b>BM Unit</b> (BMU) est la plus petite brique de production ou de consommation qu'on peut{" "}
            <b>mesurer et piloter séparément</b> pour le règlement. Ce peut être une unité, une partie de site ou un
            groupe d'actifs : un grand parc offshore est souvent découpé en plusieurs BMU (-1, -2…), chacun avec son FPN et
            ses BOA.
          </>
        ) : (
          <>
            A <b>BM Unit</b> (BMU) is the smallest block of generation or demand that can be <b>metered and controlled on
            its own</b> for settlement. It can be one unit, part of a site or a group of assets: a large offshore wind farm
            is often split into several BMUs (-1, -2…), each with its own FPN and BOAs.
          </>
        )}
      </p>
      <BmuIdWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Avoir un BMU (enregistré chez <b>Elexon</b>) ne veut pas dire participer au BM : il faut aussi être enregistré
              chez <b>NESO</b> pour envoyer des bids et des offers.
            </>
          ) : (
            <>
              Having a BMU (registered with <b>Elexon</b>) doesn't mean taking part in the BM: you also need to register with{" "}
              <b>NESO</b> to submit bids and offers.
            </>
          )}
        </p>
      </KeyIdea>
      <PrimarySecondary lang={lang} />
      <Related slug="fpn">
        {fr ? "Chaque BMU envoie son propre FPN : c'est à cette maille que NESO voit le système." : "Each BMU sends its own FPN: that's the level at which NESO sees the system."}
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
          ? "Le BMU est l'unité de compte de tout le reste : FPN, paramètres, BOD et BOA sont tous déclarés par BMU. Savoir lire son nom, c'est savoir où le chercher et qui porte son imbalance."
          : "The BMU is the unit of account for everything else: FPN, parameters, BOD and BOAs are all declared per BMU. Reading its name tells you where to look it up and who carries its imbalance."}
      </p>
      <BmuIdWidget />
      <h2>{fr ? "Primaire ou secondaire" : "Primary or secondary"}</h2>
      <PrimarySecondary lang={lang} />
      <ul>
        {fr ? (
          <>
            <li>
              Les <b>mêmes actifs</b> peuvent être dans un BMU primaire (pour leur énergie) et dans un BMU secondaire (pour
              leur flexibilité). Des ajustements au règlement évitent de compter deux fois.
            </li>
            <li>
              <b>Pourquoi ça existe</b> : ouvrir le BM à des agrégateurs indépendants, sans qu'ils aient à devenir le
              fournisseur de chaque site. La BSC encadre la configuration et l'enregistrement des Secondary BM Units (Section
              K, partie 8).
            </li>
          </>
        ) : (
          <>
            <li>
              The <b>same assets</b> can sit in a primary BMU (for their energy) and a secondary BMU (for their flexibility).
              Settlement adjustments avoid double counting.
            </li>
            <li>
              <b>Why it exists</b>: to open the BM to independent aggregators without them having to become the supplier of
              every site. The BSC sets out how Secondary BM Units are configured and registered (Section K, part 8).
            </li>
          </>
        )}
      </ul>
      <h2>{fr ? "CVA ou SVA" : "CVA or SVA"}</h2>
      <p>
        {fr
          ? "Les unités raccordées au transport (T_) et les plus gros sites embedded (E_) sont réglés en CVA, avec leur propre compteur et leur propre BMU. Les petits sites sont réglés en SVA, regroupés dans les BMU de leur fournisseur (2__), un BMU de base par GSP Group, plus des BMU additionnels si le fournisseur veut isoler un portefeuille."
          : "Transmission-connected units (T_) and the larger embedded sites (E_) are settled in CVA, with their own meter and their own BMU. Small sites are settled in SVA, grouped in their supplier's BMUs (2__): one base BMU per GSP Group, plus additional BMUs if the supplier wants to isolate a portfolio."}
      </p>
      <Warning title={fr ? "♻️ Côté renouvelables" : "♻️ For renewables"}>
        <ul>
          {fr ? (
            <>
              <li>Les grands parcs éoliens ont leurs propres BMU T_ ou E_ : FPN, BOA et production sont visibles un par un sur Elexon Insights.</li>
              <li>
                Les petits sites solaires ou éoliens terrestres sont souvent en SVA, chez le fournisseur qui achète leur
                production : c'est lui qui porte l'imbalance, et l'exposition du producteur dépend des termes du PPA.
              </li>
              <li>La flexibilité de petits sites (par exemple réduire un portefeuille solaire) peut quand même atteindre le BM via le BMU secondaire d'un agrégateur.</li>
            </>
          ) : (
            <>
              <li>Large wind farms have their own T_ or E_ BMUs: FPN, BOAs and output are visible one by one on Elexon Insights.</li>
              <li>
                Small solar or onshore sites are often in SVA, with the supplier that buys their output: the supplier carries
                the imbalance, and the generator's exposure depends on the PPA terms.
              </li>
              <li>The flexibility of small sites (curtailing a solar portfolio, say) can still reach the BM through an aggregator's secondary BMU.</li>
            </>
          )}
        </ul>
      </Warning>
      <Related slug="ppa">
        {fr
          ? "Quand un petit site est dans le BMU du fournisseur, c'est le PPA qui dit qui paie l'imbalance au final."
          : "When a small site sits in its supplier's BMU, the PPA decides who ultimately pays the imbalance."}
      </Related>
      <Fact title={fr ? "Un même parc, plusieurs BMU" : "One wind farm, several BMUs"}>
        <p>
          {fr
            ? "Le découpage d'un grand site en -1, -2… n'est pas cosmétique : chaque BMU a son FPN, ses paramètres, son BOD et ses BOA. NESO peut donc curtailer une moitié de parc et laisser l'autre tourner."
            : "Splitting a large site into -1, -2… isn't cosmetic: each BMU has its own FPN, parameters, BOD and BOAs. So NESO can curtail half a wind farm and leave the other half running."}
        </p>
      </Fact>
      <Sources items={[SRC.sectionK, SRC.insights, SRC.elexonBm]} />
    </>
  );
}

export const bmUnits: NotionContent = {
  slug: "bm-units",
  minutes: 6,
  lede: {
    en: "A BMU is the smallest block that can be metered and controlled on its own. Its prefix tells you how it is connected, how it is settled and who carries its imbalance.",
    fr: "Un BMU est la plus petite brique mesurable et pilotable séparément. Son préfixe dit comment il est raccordé, comment il est réglé et qui porte son imbalance.",
  },
  prereqs: ["bm-concept"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"Every BMU is in the BM.\"", fr: "« Tout BMU participe au BM. »" },
      truth: {
        en: "A BMU is a settlement unit (Elexon). Submitting bids and offers also requires registration with NESO.",
        fr: "Un BMU est une unité de règlement (Elexon). Envoyer des bids et des offers demande aussi un enregistrement chez NESO.",
      },
    },
    {
      myth: { en: "\"A small solar farm settles its own imbalance.\"", fr: "« Un petit parc solaire règle sa propre imbalance. »" },
      truth: {
        en: "In SVA it usually sits in its supplier's 2__ BMU: the supplier carries the imbalance, and the PPA passes it on (or not).",
        fr: "En SVA, il est en général dans le BMU 2__ de son fournisseur : c'est le fournisseur qui porte l'imbalance, et le PPA la répercute (ou non).",
      },
    },
  ],
  quiz: [
    {
      q: { en: "What does the prefix V__ tell you?", fr: "Que t'apprend le préfixe V__ ?" },
      a: {
        en: "A secondary BMU of a Virtual Lead Party: it carries flexibility, not the site's whole energy.",
        fr: "Un BMU secondaire d'un Virtual Lead Party : il porte de la flexibilité, pas toute l'énergie du site.",
      },
    },
    {
      q: { en: "Why split a big offshore wind farm into several BMUs?", fr: "Pourquoi découper un grand parc offshore en plusieurs BMU ?" },
      a: {
        en: "Each part can be metered, notified and instructed separately: NESO can curtail one part only.",
        fr: "Chaque partie est mesurée, notifiée et instruite séparément : NESO peut n'en curtailer qu'une partie.",
      },
    },
  ],
};
