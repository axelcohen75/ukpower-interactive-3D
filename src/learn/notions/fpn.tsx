/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Fact, KeyIdea, NL, Related, Sources, Warning } from "../components/blocks";
import { FpnWidget } from "../widgets/FpnWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";
import { SRC } from "./bmShared";

function PositionsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["Question", "Que va faire mon actif ?", "Qu'ai-je vendu ou acheté ?"],
        ["Envoyé à", "NESO", "Elexon (ECVN / MVRN)"],
        ["Unité", "Profil en MW", "MWh par SP"],
        ["Figé à", "Gate Closure (H-1)", "Submission Deadline (début de la SP)"],
        ["Sert à", "Vue système de NESO, base des volumes BOA", "Calcul de l'imbalance"],
      ]
    : [
        ["Question", "What will my asset do?", "What have I sold or bought?"],
        ["Sent to", "NESO", "Elexon (ECVN / MVRN)"],
        ["Unit", "MW profile", "MWh per SP"],
        ["Frozen at", "Gate Closure (H-1)", "Submission Deadline (start of the SP)"],
        ["Used for", "NESO's system view, baseline for BOA volumes", "Imbalance calculation"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th />
            <th>{fr ? "Position physique (FPN)" : "Physical position (FPN)"}</th>
            <th>{fr ? "Position contractuelle" : "Contractual position"}</th>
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
            Chaque BMU tient <b>deux positions</b> par Settlement Period. La <b>position contractuelle</b> : ce qu'il a
            vendu ou acheté, notifié à Elexon. La <b>position physique</b> : ce qu'il compte produire ou consommer,
            envoyée à NESO sous forme de <b>Physical Notification</b> (PN), figée à la Gate Closure en <b>FPN</b>.
          </>
        ) : (
          <>
            Each BMU holds <b>two positions</b> per Settlement Period. The <b>contractual position</b>: what it has sold or
            bought, notified to Elexon. The <b>physical position</b>: what it plans to produce or consume, sent to NESO as a{" "}
            <b>Physical Notification</b> (PN), frozen at Gate Closure as the <b>FPN</b>.
          </>
        )}
      </p>
      <FpnWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Le FPN est la <b>référence de NESO</b> : tout bid ou offer se mesure par rapport à lui. Mais ton{" "}
              <b>imbalance</b> compare le compteur à tes <b>contrats</b>, pas au FPN.
            </>
          ) : (
            <>
              The FPN is <b>NESO's baseline</b>: every bid or offer is measured from it. But your <b>imbalance</b> compares
              the meter with your <b>contracts</b>, not with the FPN.
            </>
          )}
        </p>
      </KeyIdea>
      <PositionsTable lang={lang} />
      <Related slug="contract-notification">
        {fr
          ? "Comment les contrats sont notifiés à Elexon (ECVN, MVRN) jusqu'à la Submission Deadline : c'est l'autre moitié du tableau."
          : "How contracts are notified to Elexon (ECVN, MVRN) up to the Submission Deadline: the other half of the table."}
      </Related>
      <Related slug="bm-step-by-step">
        {fr ? "Le FPN est l'étape 1 de la vue d'ensemble : tout le reste se construit dessus." : "The FPN is step 1 of the overview: everything else is built on it."}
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
          ? "Le FPN est un objet simple en apparence, mais il porte trois rôles : l'information de NESO, la base des volumes BM, et une obligation de sincérité. Le confondre avec la position contractuelle est l'erreur la plus courante en arrivant sur un desk power."
          : "The FPN looks simple, but it carries three roles: NESO's information, the baseline for BM volumes, and a duty to be accurate. Confusing it with the contractual position is the most common mistake when starting on a power desk."}
      </p>
      <h2>{fr ? "Du PN au FPN" : "From PN to FPN"}</h2>
      <ul>
        {fr ? (
          <>
            <li>Le PN est le profil de MW attendu du BMU, envoyé à NESO et mis à jour aussi souvent que nécessaire avant la Gate Closure.</li>
            <li>
              À la Gate Closure (une heure avant la SP), le PN en vigueur <b>devient le FPN</b> (BSC, Section Q 3.2.2) et
              ne bouge plus.
            </li>
            <li>
              Le FPN est fait de <b>niveaux en MW à des instants précis</b> (spot points, à la minute près), avec au moins
              un point au début et un à la fin de la SP. Ce n'est pas un volume : 100 MW constants sur SP35 = 50 MWh.
            </li>
            <li>Après la Gate Closure, l'actif doit suivre son FPN et ne s'en écarter que sur instruction de NESO (BOA).</li>
          </>
        ) : (
          <>
            <li>The PN is the BMU's expected MW profile, sent to NESO and updated as often as needed before Gate Closure.</li>
            <li>
              At Gate Closure (one hour before the SP), the prevailing PN <b>becomes the FPN</b> (BSC, Section Q 3.2.2) and
              can no longer change.
            </li>
            <li>
              The FPN is made of <b>MW levels at specific times</b> (spot points, to the minute), with at least one point at
              the start and one at the end of the SP. It is not a volume: 100 MW flat over SP35 = 50 MWh.
            </li>
            <li>After Gate Closure the asset must follow its FPN and deviate only on NESO's instruction (BOA).</li>
          </>
        )}
      </ul>
      <FpnWidget />
      <h2>{fr ? "Deux positions, deux destinataires" : "Two positions, two recipients"}</h2>
      <PositionsTable lang={lang} />
      <h2>{fr ? "À quoi il sert" : "What it is used for"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              <b>Par NESO</b> : comparé à sa prévision de demande pour anticiper un système long ou short et préparer ses
              actions.
            </li>
            <li>
              <b>Au règlement</b> : la base des volumes BM. Un bid t'emmène sous le FPN, une offer au-dessus (voir{" "}
              <NL slug="boas">BOA</NL>).
            </li>
            <li>
              <b>Pas pour l'imbalance</b> : elle compare le mesuré aux contrats, corrigés des volumes BM (voir{" "}
              <NL slug="imbalance-volume">volume d'imbalance</NL>).
            </li>
          </>
        ) : (
          <>
            <li>
              <b>By NESO</b>: compared with its demand forecast to anticipate a long or short system and plan its actions.
            </li>
            <li>
              <b>In settlement</b>: the baseline for BM volumes. A bid takes you below the FPN, an offer above it (see{" "}
              <NL slug="boas">BOAs</NL>).
            </li>
            <li>
              <b>Not for imbalance</b>: that compares metered volumes with contracts, adjusted for BM volumes (see{" "}
              <NL slug="imbalance-volume">imbalance volume</NL>).
            </li>
          </>
        )}
      </ul>
      <Warning title={fr ? "♻️ Côté renouvelables" : "♻️ For renewables"}>
        <p>
          {fr
            ? "Pour un éolien, le FPN doit coller à la meilleure prévision. Un FPN gonflé fausse la vue de NESO ; un FPN sous-estimé réduit le volume d'un éventuel curtailment, donc la compensation, puisque le volume BM se mesure depuis le FPN."
            : "For a wind farm the FPN should match the best forecast. An inflated FPN misleads NESO; an understated one shrinks the volume of any curtailment, and so the compensation, since BM volume is measured from the FPN."}
        </p>
      </Warning>
      <Related slug="bmu-parameters">
        {fr
          ? "Le FPN dit ce que l'actif prévoit ; le MEL dit le maximum qu'il pourrait faire. L'écart entre les deux est la marge à la hausse de NESO."
          : "The FPN says what the asset plans; MEL says the most it could do. The gap between them is NESO's upward room."}
      </Related>
      <Fact title={fr ? "Le FPN est public un quart d'heure après" : "The FPN goes public a quarter of an hour later"}>
        <p>
          {fr
            ? "La BSC impose à NESO d'envoyer le FPN de chaque BMU au BMRA au plus tard 15 minutes après la Gate Closure. Sur Elexon Insights, tu peux comparer le FPN d'un parc éolien à sa production réelle, SP par SP."
            : "The BSC requires NESO to send each BMU's FPN to the BMRA no later than 15 minutes after Gate Closure. On Elexon Insights you can compare a wind farm's FPN with its actual output, SP by SP."}
        </p>
      </Fact>
      <Sources items={[SRC.sectionQ, SRC.insights, SRC.elexonBm]} />
    </>
  );
}

export const fpn: NotionContent = {
  slug: "fpn",
  minutes: 7,
  lede: {
    en: "Every BMU holds two positions: what it sold (to Elexon) and what it will physically do (the FPN, to NESO). The FPN is NESO's baseline; your contracts decide your imbalance.",
    fr: "Chaque BMU tient deux positions : ce qu'il a vendu (à Elexon) et ce qu'il va physiquement faire (le FPN, à NESO). Le FPN est la référence de NESO ; tes contrats décident de ton imbalance.",
  },
  prereqs: ["bm-concept", "efa-day"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"Imbalance = metered − FPN.\"", fr: "« Imbalance = mesuré − FPN. »" },
      truth: {
        en: "Imbalance = metered − contracts (− accepted BM volume). The FPN is the baseline for BM volumes, not for imbalance.",
        fr: "Imbalance = mesuré − contrats (− volume BM accepté). Le FPN sert de base aux volumes BM, pas à l'imbalance.",
      },
    },
    {
      myth: { en: "\"The FPN is a MWh volume.\"", fr: "« Le FPN est un volume en MWh. »" },
      truth: {
        en: "It is a MW profile at spot times. The MWh come from integrating it over the SP.",
        fr: "C'est un profil en MW à des instants précis. Les MWh viennent de son intégration sur la SP.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "A wind farm sold 40 MWh, its FPN is 100 MW flat over the SP and it produces 50 MWh. Imbalance?",
        fr: "Un parc a vendu 40 MWh, son FPN est 100 MW plat sur la SP et il produit 50 MWh. Imbalance ?",
      },
      a: {
        en: "+10 MWh long: 50 − 40. It followed its FPN perfectly, but it under-sold.",
        fr: "+10 MWh long : 50 − 40. Il a parfaitement suivi son FPN, mais il a sous-vendu.",
      },
    },
    {
      q: { en: "When does the PN stop changing?", fr: "À quel moment le PN ne peut-il plus changer ?" },
      a: {
        en: "At Gate Closure, one hour before the SP: the prevailing PN becomes the FPN.",
        fr: "À la Gate Closure, une heure avant la SP : le PN en vigueur devient le FPN.",
      },
    },
  ],
};
