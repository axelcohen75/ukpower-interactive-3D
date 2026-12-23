/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, Related, Sources } from "../components/blocks";
import { BmChoiceWidget } from "../widgets/BmChoiceWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";
import { SRC } from "./bmShared";

function CompareTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["Quand", "Jusqu'à la Gate Closure", "Après la Gate Closure, en temps réel"],
        ["Contrepartie", "N'importe quel participant", "NESO uniquement"],
        ["Qui fixe le prix", "La rencontre offre / demande", "Chaque actif fixe son prix, NESO choisit"],
        ["Règlement", "Pay-as-clear (enchères) ou prix du trade", "Pay-as-bid : chaque BOA à son propre prix"],
        ["Critère de choix", "Le prix", "Prix, vitesse, localisation, limites techniques"],
      ]
    : [
        ["When", "Until Gate Closure", "After Gate Closure, in real time"],
        ["Counterparty", "Any participant", "NESO only"],
        ["Who sets the price", "Supply meets demand", "Each asset sets its price, NESO chooses"],
        ["Settlement", "Pay-as-clear (auctions) or the trade price", "Pay-as-bid: each BOA at its own price"],
        ["Selection", "Price", "Price, speed, location, technical limits"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th />
            <th>{fr ? "Day-ahead / intraday" : "Day-ahead / intraday"}</th>
            <th>Balancing Mechanism</th>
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
            Le système électrique n'est jamais parfaitement équilibré : une centrale tombe en panne, le vent souffle moins
            que prévu, la demande grimpe à la mi-temps d'un match, un actif ne suit pas son plan. Le <b>Balancing
            Mechanism</b> est l'outil de <b>NESO</b> pour corriger ces écarts en temps réel, une fois le marché fermé, et
            garder la fréquence autour de 50 Hz.
          </>
        ) : (
          <>
            The power system is never perfectly balanced: a plant trips, the wind blows less than forecast, demand jumps at
            half-time, an asset doesn't follow its plan. The <b>Balancing Mechanism</b> is <b>NESO</b>'s tool to fix those
            gaps in real time, once the market has closed, and keep frequency around 50 Hz.
          </>
        )}
      </p>
      <Analogy>
        <p>
          {fr
            ? "Le marché, ce sont les réservations du restaurant : tout est calé avant le service. Le BM, c'est la cuisine pendant le service : un plat manque, un client arrive en plus, et le chef (NESO) réajuste en direct avec ce qu'il a sous la main, en payant le prix que chacun demande."
            : "The market is the restaurant's bookings: everything is set before service. The BM is the kitchen during service: a dish runs out, an extra table walks in, and the chef (NESO) adjusts live with what is at hand, paying whatever price each supplier asks."}
        </p>
      </Analogy>
      <BmChoiceWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Après la Gate Closure, <b>NESO est la seule contrepartie</b>. Les actifs proposent des <b>offers</b>{" "}
              (produire plus ou consommer moins) et des <b>bids</b> (produire moins ou consommer plus). NESO choisit, et
              chaque action acceptée est payée <b>à son propre prix</b>.
            </>
          ) : (
            <>
              After Gate Closure, <b>NESO is the only counterparty</b>. Assets submit <b>offers</b> (produce more or consume
              less) and <b>bids</b> (produce less or consume more). NESO chooses, and each accepted action is paid <b>its own
              price</b>.
            </>
          )}
        </p>
      </KeyIdea>
      <CompareTable lang={lang} />
      <Related slug="bm-step-by-step">
        {fr
          ? "La vue d'ensemble en six étapes, de la FPN à la facture, avec une batterie, un éolien et une CCGT."
          : "The six-step overview, from FPN to the bill, with a battery, a wind farm and a CCGT."}
      </Related>
      <Related slug="efa-day">
        {fr ? "La Gate Closure tombe une heure avant chaque Settlement Period : c'est là que le BM prend le relais." : "Gate Closure falls one hour before each Settlement Period: that's where the BM takes over."}
      </Related>
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Le BM est né avec <b>NETA</b>, le 27 mars 2001, en même temps que la <b>Balancing and Settlement Code</b>{" "}
            (BSC), le règlement qui dit ce que les participants peuvent faire et comment ils sont réglés. <b>Elexon</b>{" "}
            administre la BSC ; <b>NESO</b> exploite le système et accepte les bids et offers.
          </>
        ) : (
          <>
            The BM was born with <b>NETA</b> on 27 March 2001, together with the <b>Balancing and Settlement Code</b> (BSC),
            the rulebook that says what participants can do and how they are settled. <b>Elexon</b> administers the BSC;{" "}
            <b>NESO</b> runs the system and accepts bids and offers.
          </>
        )}
      </p>
      <BmChoiceWidget />
      <h2>{fr ? "Pourquoi le système n'est jamais équilibré" : "Why the system is never balanced"}</h2>
      <ul>
        {fr ? (
          <>
            <li>Des centrales deviennent indisponibles sans prévenir.</li>
            <li>Le vent et le soleil s'écartent de la prévision, et peuvent varier vite (chute de vent, coucher de soleil, éclipse).</li>
            <li>La demande fait des pics difficiles à prévoir, par exemple autour d'un grand événement télévisé.</li>
            <li>Des producteurs ou fournisseurs ne suivent pas leur FPN.</li>
          </>
        ) : (
          <>
            <li>Plants become unavailable without warning.</li>
            <li>Wind and solar miss their forecast, and can swing fast (wind drop, sunset, eclipse).</li>
            <li>Demand has hard-to-forecast spikes, for example around a big TV event.</li>
            <li>Generators or suppliers don't follow their FPN.</li>
          </>
        )}
      </ul>
      <h2>{fr ? "Comment ça marche" : "How it works"}</h2>
      <ol>
        {fr ? (
          <>
            <li>
              Les actifs sont enregistrés comme <NL slug="bm-units">BM Units</NL> auprès d'Elexon. Participer au BM
              demande aussi un enregistrement auprès de NESO.
            </li>
            <li>
              Avant la Gate Closure, chaque BMU envoie son plan (<NL slug="fpn">FPN</NL>), ses{" "}
              <NL slug="bmu-parameters">limites physiques</NL> et ses prix (<NL slug="bod-ladder">BOD</NL>).
            </li>
            <li>
              Après la Gate Closure, NESO accepte des bids et des offers : ce sont les <NL slug="boas">BOA</NL>. Il n'y a
              pas de clearing ; chaque BOA est payée au prix de la paire utilisée (pay-as-bid).
            </li>
            <li>
              NESO ne choisit pas que sur le prix : vitesse, localisation et contraintes comptent. Une action moins chère
              mais impossible à livrer à temps ou au bon endroit ne sert à rien (voir{" "}
              <NL slug="constraints">contraintes</NL>).
            </li>
          </>
        ) : (
          <>
            <li>
              Assets are registered as <NL slug="bm-units">BM Units</NL> with Elexon. Taking part in the BM also requires
              registration with NESO.
            </li>
            <li>
              Before Gate Closure, each BMU sends its plan (<NL slug="fpn">FPN</NL>), its{" "}
              <NL slug="bmu-parameters">physical limits</NL> and its prices (<NL slug="bod-ladder">BOD</NL>).
            </li>
            <li>
              After Gate Closure, NESO accepts bids and offers: these are <NL slug="boas">BOAs</NL>. There is no clearing;
              each BOA is paid at the price of the pair used (pay-as-bid).
            </li>
            <li>
              NESO doesn't choose on price alone: speed, location and constraints matter. A cheaper action that can't be
              delivered in time or in the right place is useless (see <NL slug="constraints">constraints</NL>).
            </li>
          </>
        )}
      </ol>
      <CompareTable lang={lang} />
      <h2>{fr ? "Ce qui se passe financièrement" : "What happens financially"}</h2>
      <p>
        {fr ? (
          <>
            Les BOA acceptées sont <b>neutralisées</b> au règlement : suivre une instruction de NESO ne crée pas
            d'imbalance. Tout écart restant entre le compteur et les contrats est réglé au{" "}
            <NL slug="cash-out">cash-out</NL> : les positions longues le reçoivent, les courtes le paient. C'est une
            incitation à arriver équilibré à la Gate Closure, et c'est aussi la source d'une stratégie à part entière, le
            NIV chasing (traitée avec le prix d'imbalance).
          </>
        ) : (
          <>
            Accepted BOAs are <b>neutralised</b> in settlement: following a NESO instruction creates no imbalance. Any
            remaining gap between meter and contracts is settled at <NL slug="cash-out">cash-out</NL>: long positions
            receive it, short ones pay it. That is an incentive to arrive balanced at Gate Closure, and also the basis of a
            strategy of its own, NIV chasing (covered with imbalance pricing).
          </>
        )}
      </p>
      <Related slug="imbalance-pricing">
        {fr
          ? "Les prix des BOA acceptées alimentent le calcul du prix de cash-out : le BM fixe, en partie, le prix de ceux qui ne sont pas équilibrés."
          : "Accepted BOA prices feed the cash-out price calculation: the BM partly sets the price paid by those who are out of balance."}
      </Related>
      <Fact title={fr ? "Une BOA est un message, confirmé par l'actif" : "A BOA is a message, confirmed by the asset"}>
        <p>
          {fr
            ? "Dans la BSC (Section Q, 5.1), une acceptation est une communication émise par NESO selon le Grid Code, confirmée par l'actif. Une même acceptation peut couvrir plus d'une Settlement Period."
            : "In the BSC (Section Q, 5.1), an acceptance is a communication issued by NESO under the Grid Code and confirmed by the asset. One acceptance can cover more than one Settlement Period."}
        </p>
      </Fact>
      <Sources items={[SRC.elexonBm, SRC.sectionQ, SRC.insights]} />
    </>
  );
}

export const bmConcept: NotionContent = {
  slug: "bm-concept",
  minutes: 8,
  lede: {
    en: "Once the market closes, NESO becomes the only buyer and seller: it fixes real-time gaps by accepting bids and offers, each paid at its own price.",
    fr: "Une fois le marché fermé, NESO devient le seul acheteur et vendeur : il corrige les écarts en temps réel en acceptant des bids et des offers, chacun payé à son propre prix.",
  },
  prereqs: ["efa-day"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"The BM is just another auction.\"", fr: "« Le BM, c'est une enchère comme une autre. »" },
      truth: {
        en: "There is no clearing price: NESO picks actions one by one and pays each at its own price.",
        fr: "Il n'y a pas de prix de clearing : NESO choisit les actions une par une et paie chacune à son propre prix.",
      },
    },
    {
      myth: { en: "\"NESO always takes the cheapest action.\"", fr: "« NESO prend toujours l'action la moins chère. »" },
      truth: {
        en: "A cheap action that is too slow or in the wrong place doesn't solve the problem. Speed, location and limits count.",
        fr: "Une action bon marché mais trop lente ou au mauvais endroit ne règle rien. Vitesse, localisation et limites comptent.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "The system is short. Does NESO accept bids or offers?", fr: "Le système est short. NESO accepte des bids ou des offers ?" },
      a: {
        en: "Offers: it needs more generation or less demand.",
        fr: "Des offers : il lui faut plus de production ou moins de consommation.",
      },
    },
    {
      q: {
        en: "Why does following a BOA not leave you with an imbalance?",
        fr: "Pourquoi suivre une BOA ne te laisse-t-il pas d'imbalance ?",
      },
      a: {
        en: "Accepted BOA volume is taken out of the imbalance calculation: it is paid at its price instead.",
        fr: "Le volume des BOA acceptées sort du calcul de l'imbalance : il est payé à son prix à la place.",
      },
    },
  ],
};
