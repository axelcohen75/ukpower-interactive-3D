/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, Related, Sources, Timeline, Warning, type SourceLink, type TimelineStep } from "../components/blocks";
import { BmWalkthroughWidget } from "../widgets/BmWalkthroughWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

// ---------- shared pieces ----------

function FlightAnalogy({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["FPN", "Le plan de vol déposé avant le départ", "Figé à la Gate Closure, une heure avant la SP"],
        ["MEL, MIL, SEL, rampes", "Les performances de l'avion", "Ce qu'il peut physiquement faire"],
        ["BOD", "Le tarif pour dévier du plan", "Prix pour monter (offer) ou descendre (bid)"],
        ["BOA", "L'instruction du contrôleur", "« Niveau 350 à 17:05, puis retour au plan »"],
        ["Metered", "La trace radar", "Ce qui s'est vraiment passé"],
        ["Settlement", "La facture", "Écart payé au cash-out"],
      ]
    : [
        ["FPN", "The flight plan filed before departure", "Frozen at Gate Closure, one hour before the SP"],
        ["MEL, MIL, SEL, ramps", "The aircraft's performance", "What it can physically do"],
        ["BOD", "The price list for leaving the plan", "Price to go up (offer) or down (bid)"],
        ["BOA", "The controller's instruction", "\"Flight level 350 by 17:05, then back to plan\""],
        ["Metered", "The radar track", "What actually happened"],
        ["Settlement", "The bill", "Gaps paid at cash-out"],
      ];
  return (
    <Analogy>
      <p>
        {fr
          ? "NESO, c'est le contrôle aérien de l'électricité. Chaque actif dépose son plan de vol, NESO le laisse voler tant que tout va bien, et donne des instructions quand il faut dévier."
          : "NESO is air traffic control for electricity. Each asset files its flight plan, NESO lets it fly while all is well, and gives instructions when someone has to deviate."}
      </p>
      <div className="lr-table-wrap">
        <table className="lr-table lr-table-dense">
          <thead>
            <tr>
              <th>BM</th>
              <th>{fr ? "Contrôle aérien" : "Air traffic control"}</th>
              <th>{fr ? "En clair" : "In plain words"}</th>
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
    </Analogy>
  );
}

function AssetsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string, string][] = fr
    ? [
        [
          "Batterie",
          "Décharger plus, ou charger moins",
          "Décharger moins, ou charger plus",
          "La valeur de l'énergie stockée, qu'elle pourra revendre plus tard, plus l'usure",
        ],
        [
          "Parc éolien",
          "Quasi impossible : le vent décide",
          "Réduire la production (curtailment)",
          "Le soutien perdu par MWh non produit (ROC, REGO, certains CfD) : bid souvent négatif",
        ],
        [
          "CCGT gaz",
          "Produire plus",
          "Produire moins",
          "Le SRMC (gaz + carbone) : offer au-dessus, bid en dessous",
        ],
      ]
    : [
        ["Battery", "Discharge more, or charge less", "Discharge less, or charge more", "The value of stored energy it can sell later, plus wear"],
        ["Wind farm", "Barely possible: the wind decides", "Produce less (curtailment)", "Support lost per MWh not produced (ROCs, REGOs, some CfDs): often a negative bid"],
        ["Gas CCGT", "Produce more", "Produce less", "SRMC (gas + carbon): offer above it, bid below it"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th>{fr ? "Actif" : "Asset"}</th>
            <th>{fr ? "Offer = physiquement…" : "Offer = physically…"}</th>
            <th>{fr ? "Bid = physiquement…" : "Bid = physically…"}</th>
            <th>{fr ? "Ce qui fixe le prix" : "What sets the price"}</th>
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
              <td>{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BatteryWarning({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <Warning title="⚠️ Le piège de la batterie">
        <p>
          Offer et bid se lisent <b>par rapport au FPN, jamais par rapport à zéro</b>. Une batterie qui prévoyait de
          charger à −30 MW peut recevoir une offer… pour charger seulement à −10 MW : elle n'injecte rien, mais elle
          « vend » 20 MW au système. À l'inverse, une batterie qui décharge peut se voir accepter un bid qui la fait
          charger.
        </p>
      </Warning>
    );
  }
  return (
    <Warning title="⚠️ The battery trap">
      <p>
        Offers and bids are read <b>against the FPN, never against zero</b>. A battery planning to charge at −30 MW can
        get an offer accepted… to charge at only −10 MW: it exports nothing, yet it "sells" 20 MW to the system. And a
        discharging battery can have a bid accepted that ends with it charging.
      </p>
    </Warning>
  );
}

function Links({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Related slug="efa-day">
        {fr
          ? "Les Settlement Periods et la frise jusqu'à la livraison : la Gate Closure, c'est la porte qui sépare le marché du BM."
          : "Settlement Periods and the timeline to delivery: Gate Closure is the door between the market and the BM."}
      </Related>
      <Related slug="setting-the-price">
        {fr
          ? "Le day-ahead est pay-as-clear (tout le monde au même prix). Le BM est pay-as-bid : chaque BOA est payée à son propre prix."
          : "Day-ahead is pay-as-clear (everyone gets the same price). The BM is pay-as-bid: each BOA is paid its own price."}
      </Related>
      <Related slug="constraints">
        {fr
          ? "Pourquoi NESO n'accepte pas toujours le moins cher : une action doit être faisable physiquement et au bon endroit du réseau."
          : "Why NESO doesn't always take the cheapest action: it has to be physically feasible and in the right place on the network."}
      </Related>
      <Related slug="cash-out">
        {fr
          ? "Tout ce que la BOA ne couvre pas finit au cash-out : c'est le prix de l'étape 6 du widget."
          : "Whatever the BOA doesn't cover ends up at cash-out: that is the price in step 6 of the widget."}
      </Related>
    </>
  );
}

// ---------- Simple ----------

function Simple({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Le marché s'arrête à la <b>Gate Closure</b>, une heure avant chaque Settlement Period. Après, il reste un seul
            acheteur et vendeur : <b>NESO</b>, qui corrige les écarts en temps réel. Le Balancing Mechanism tient en six
            étapes, toujours dans le même ordre : un plan, des limites, des prix, une instruction, une livraison, une
            facture.
          </>
        ) : (
          <>
            The market stops at <b>Gate Closure</b>, one hour before each Settlement Period. After that there is a single
            buyer and seller: <b>NESO</b>, fixing the gaps in real time. The Balancing Mechanism fits in six steps, always
            in the same order: a plan, limits, prices, an instruction, delivery, a bill.
          </>
        )}
      </p>
      <FlightAnalogy lang={lang} />
      <BmWalkthroughWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Tout se mesure par rapport au <b>FPN</b> : une offer t'emmène au-dessus, un bid en dessous. Et une BOA{" "}
              <b>livrée correctement ne crée aucune imbalance</b> : elle est payée à son prix, puis neutralisée.
            </>
          ) : (
            <>
              Everything is measured against the <b>FPN</b>: an offer takes you above it, a bid below it. And a BOA{" "}
              <b>delivered as instructed creates no imbalance</b>: it is paid at its price, then neutralised.
            </>
          )}
        </p>
      </KeyIdea>
      <h2>{fr ? "Offer et bid, actif par actif" : "Offer and bid, asset by asset"}</h2>
      <AssetsTable lang={lang} />
      <BatteryWarning lang={lang} />
      <Links lang={lang} />
    </>
  );
}

// ---------- Detailed ----------

const TIMELINE: Record<Lang, TimelineStep[]> = {
  fr: [
    { when: "Jusqu'à 16:00", what: "PN et BOD librement modifiés", detail: "Le plan (PN) et l'échelle de prix (BOD) de SP35 peuvent changer autant que voulu." },
    {
      when: "16:00",
      what: "Gate Closure de SP35",
      detail: "Le dernier PN devient le FPN, le BOD est figé. MEL et MIL restent redéclarables.",
      key: true,
    },
    { when: "≈16:15", what: "Publication", detail: "NESO envoie le FPN de chaque BMU au BMRA au plus tard 15 minutes après la Gate Closure (BSC, Section Q)." },
    { when: "16:00 → 17:30", what: "BOA possibles", detail: "NESO envoie ses instructions : spot points, trajectoire, retour au FPN." },
    { when: "17:00", what: "Submission Deadline", detail: "Dernière notification des contrats de SP35 à Elexon." },
    { when: "17:00 → 17:30", what: "Livraison", detail: "Le compteur enregistre ce que l'actif fait vraiment." },
    { when: "Après", what: "Règlement Elexon", detail: "BOA payées au prix des paires, écart restant au cash-out." },
  ],
  en: [
    { when: "Until 16:00", what: "PN and BOD freely updated", detail: "SP35's plan (PN) and price ladder (BOD) can change as often as needed." },
    { when: "16:00", what: "Gate Closure for SP35", detail: "The latest PN becomes the FPN, the BOD is frozen. MEL and MIL can still be redeclared.", key: true },
    { when: "≈16:15", what: "Publication", detail: "NESO sends each BMU's FPN to the BMRA no later than 15 minutes after Gate Closure (BSC, Section Q)." },
    { when: "16:00 → 17:30", what: "BOAs possible", detail: "NESO sends its instructions: spot points, trajectory, return to the FPN." },
    { when: "17:00", what: "Submission Deadline", detail: "Last notification of SP35 contracts to Elexon." },
    { when: "17:00 → 17:30", what: "Delivery", detail: "The meter records what the asset really does." },
    { when: "After", what: "Elexon settlement", detail: "BOAs paid at the pairs' prices, any remaining gap at cash-out." },
  ],
};

function PositionsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["Question", "Que va faire mon actif ?", "Qu'ai-je vendu ou acheté ?"],
        ["Envoyé à", "NESO", "Elexon (ECVN / MVRN)"],
        ["Unité", "Profil en MW (spot points)", "MWh par SP"],
        ["Figé à", "Gate Closure (H-1)", "Submission Deadline (début de la SP)"],
        ["Sert à", "Vue système de NESO, base des volumes BOA", "Calcul de l'imbalance"],
      ]
    : [
        ["Question", "What will my asset do?", "What have I sold or bought?"],
        ["Sent to", "NESO", "Elexon (ECVN / MVRN)"],
        ["Unit", "MW profile (spot points)", "MWh per SP"],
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

function ParamsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["MEL", "Export maximum à un instant donné", "Plafond des offers"],
        ["MIL", "Import maximum", "Batteries et demande (charger = importer)"],
        ["SEL / SIL", "Niveau minimum stable en export / import", "L'actif est à 0 ou au-delà de ce seuil"],
        ["Rampes", "Vitesse de montée et de descente (MW/min)", "La vitesse à laquelle une BOA peut être livrée"],
        ["NDZ, NTO, NTB", "Préavis pour quitter zéro, livrer une offer, livrer un bid", "Si l'actif peut répondre à temps"],
        ["MZT / MNZT", "Temps minimum à l'arrêt / en marche", "Décisions de démarrage et d'arrêt"],
      ]
    : [
        ["MEL", "Maximum export at a given time", "Caps offers"],
        ["MIL", "Maximum import", "Batteries and demand (charging = importing)"],
        ["SEL / SIL", "Minimum stable export / import level", "The asset sits at 0 or beyond this level"],
        ["Ramp rates", "Speed up and down (MW/min)", "How fast a BOA can be delivered"],
        ["NDZ, NTO, NTB", "Notice to leave zero, to deliver an offer, to deliver a bid", "Whether the asset can respond in time"],
        ["MZT / MNZT", "Minimum time off / on", "Start and stop decisions"],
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

const SOURCES: SourceLink[] = [
  {
    label: "Elexon, BSC Section Q: Balancing Mechanism Activities (BOD pairs, FPN publication)",
    url: "https://bscdocs.elexon.co.uk/bsc/bsc-section-q-balancing-mechanism-activities",
  },
  { label: "Elexon, The Balancing Mechanism", url: "https://www.elexon.co.uk/bsc/about/balancing-mechanism/" },
  { label: "Elexon Insights (BMRS): FPN, BOD and BOAs per BMU", url: "https://bmrs.elexon.co.uk/" },
  { label: "NESO, Skip rates (incl. GC0166: MDO, MDB, FSoE)", url: "https://www.neso.energy/industry-information/balancing-services/skip-rates" },
  { label: "NESO, Skip rates data portal", url: "https://www.neso.energy/data-portal/skip-rates" },
  { label: "NESO, Battery storage", url: "https://www.neso.energy/industry-information/balancing-services/battery-storage" },
];

function Detailed({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Le Balancing Mechanism existe depuis 2001, avec la BSC. Le principe tient en une phrase : après la Gate
            Closure, NESO est le seul à pouvoir déplacer un actif, et il le fait en achetant des écarts au FPN, au prix que
            l'actif a lui-même fixé. Voici le déroulé complet pour une SP, puis chaque étape en détail.
          </>
        ) : (
          <>
            The Balancing Mechanism has existed since 2001, alongside the BSC. The idea fits in one sentence: after Gate
            Closure, only NESO can move an asset, and it does so by buying deviations from the FPN, at the price the
            asset set itself. Here is the full sequence for one SP, then each step in detail.
          </>
        )}
      </p>
      <h2>{fr ? "La chronologie de SP35 (17:00 à 17:30)" : "The timeline for SP35 (17:00 to 17:30)"}</h2>
      <Timeline steps={TIMELINE[lang]} />
      <FlightAnalogy lang={lang} />
      <BmWalkthroughWidget />

      <h2>{fr ? "1. Le FPN : deux positions, deux destinataires" : "1. The FPN: two positions, two recipients"}</h2>
      <p>
        {fr ? (
          <>
            Chaque BMU tient <b>deux positions</b> par SP. Le FPN dit à NESO ce que l'actif va faire ; les contrats disent
            à Elexon ce qui a été vendu. Elles n'ont pas à coïncider, mais l'écart a un prix : ton imbalance compare le
            compteur aux contrats, pas au FPN.
          </>
        ) : (
          <>
            Each BMU holds <b>two positions</b> per SP. The FPN tells NESO what the asset will do; contracts tell Elexon
            what was sold. They don't have to match, but the gap has a price: your imbalance compares the meter with your
            contracts, not with the FPN.
          </>
        )}
      </p>
      <PositionsTable lang={lang} />

      <h2>{fr ? "2. Les paramètres physiques" : "2. Physical parameters"}</h2>
      <p>
        {fr
          ? "Le BOD dit à quel prix un actif accepte de bouger ; les paramètres disent ce qu'il peut faire. Ils doivent refléter la capacité réelle, pas une préférence commerciale. Une baisse de capacité imprévue se redéclare à NESO et, si elle est price-sensitive, se publie sous REMIT."
          : "BOD says at what price an asset will move; parameters say what it can do. They must reflect real capability, not commercial preference. An unplanned loss of capability is redeclared to NESO and, if price-sensitive, published under REMIT."}
      </p>
      <ParamsTable lang={lang} />

      <h2>{fr ? "3. Le BOD : les règles de l'échelle" : "3. BOD: the rules of the ladder"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              Jusqu'à <b>5 paires positives</b> (numérotées +1 à +5, au-dessus du FPN) et <b>5 négatives</b> (−1 à −5, en
              dessous), par BMU et par SP.
            </li>
            <li>
              Dans chaque paire, <b>l'offer ne peut pas être inférieure au bid</b>. L'écart est la marge de l'actif si
              NESO accepte une action puis l'annule.
            </li>
            <li>
              Dans une paire positive, l'offer est l'action principale et le bid l'annule ; dans une paire négative,
              c'est l'inverse.
            </li>
            <li>Comme le FPN, le BOD est figé à la Gate Closure.</li>
          </>
        ) : (
          <>
            <li>
              Up to <b>5 positive pairs</b> (numbered +1 to +5, above the FPN) and <b>5 negative ones</b> (−1 to −5,
              below), per BMU and per SP.
            </li>
            <li>
              Within each pair, <b>the offer price can't be below the bid price</b>. The spread is the asset's margin if
              NESO accepts an action and then undoes it.
            </li>
            <li>In a positive pair the offer is the main action and the bid undoes it; in a negative pair it's the reverse.</li>
            <li>Like the FPN, BOD is frozen at Gate Closure.</li>
          </>
        )}
      </ul>
      <AssetsTable lang={lang} />

      <h2>{fr ? "4. La BOA : une trajectoire, pas un volume" : "4. The BOA: a trajectory, not a volume"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              Une BOA est une suite de <b>spot points</b> (MW + heure). Entre deux points, l'actif suit une rampe, dans la
              limite de ses taux de rampe.
            </li>
            <li>
              La courbe instruite est la <b>BOAL</b>. Sans BOA, BOAL = FPN. Une nouvelle BOA <b>remplace</b> la
              trajectoire précédente à partir de son début : les BOA ne s'additionnent pas.
            </li>
            <li>Une BOA peut démarrer en milieu de SP et en couvrir plusieurs : son volume est réparti entre elles.</li>
            <li>
              Le <b>SO flag</b> signale une action potentiellement prise pour une raison système (contrainte réseau,
              tension) plutôt que pour l'équilibre énergétique national. Voir <NL slug="constraints">contraintes</NL>.
            </li>
          </>
        ) : (
          <>
            <li>A BOA is a series of <b>spot points</b> (MW + time). Between two points the asset ramps, within its ramp rates.</li>
            <li>
              The instructed curve is the <b>BOAL</b>. With no BOA, BOAL = FPN. A new BOA <b>replaces</b> the previous
              trajectory from its start: BOAs don't add up.
            </li>
            <li>A BOA can start mid-SP and cover several SPs: its volume is split between them.</li>
            <li>
              The <b>SO flag</b> marks an action potentially taken for system reasons (network constraint, voltage) rather
              than national energy balance. See <NL slug="constraints">constraints</NL>.
            </li>
          </>
        )}
      </ul>

      <h2>{fr ? "5 et 6. Livraison et règlement" : "5 and 6. Delivery and settlement"}</h2>
      <div className="lr-formula">
        {fr ? "Imbalance = Mesuré − Contrats − Volume BOA accepté" : "Imbalance = Metered − Contracts − Accepted BOA volume"}
      </div>
      <p>
        {fr ? (
          <>
            Livrée correctement, la BOA est payée au prix de la paire et ne laisse aucune imbalance. Sinon, l'écart part au{" "}
            <NL slug="cash-out">cash-out</NL>, et des ajustements de non-livraison peuvent réduire le paiement BM.
            Exemple : vendu 50 MWh, offer acceptée de +5 MWh, mesuré 53 MWh, donc 53 − 50 − 5 = <b>−2 MWh short</b>. Une
            offer acceptée peut quand même te laisser short.
          </>
        ) : (
          <>
            Delivered as instructed, the BOA is paid at the pair's price and leaves no imbalance. Otherwise the gap goes to{" "}
            <NL slug="cash-out">cash-out</NL>, and non-delivery adjustments can cut the BM payment. Example: sold 50 MWh,
            +5 MWh offer accepted, 53 MWh metered, so 53 − 50 − 5 = <b>−2 MWh short</b>. An accepted offer can still leave
            you short.
          </>
        )}
      </p>

      <h2>{fr ? "Pourquoi la batterie est un cas à part" : "Why the battery is a special case"}</h2>
      <p>
        {fr ? (
          <>
            Une CCGT peut tenir une offer des heures tant qu'il y a du gaz. Une batterie, non : elle a une{" "}
            <b>durée limitée</b>. Or les paramètres historiques du BM (MEL, MIL, rampes) décrivent une puissance, pas une
            quantité d'énergie. NESO ne voyait donc pas directement combien de temps une batterie pouvait tenir une
            instruction.
          </>
        ) : (
          <>
            A CCGT can hold an offer for hours as long as there is gas. A battery can't: it has a <b>limited duration</b>.
            Yet the BM's historical parameters (MEL, MIL, ramps) describe power, not an amount of energy. So NESO couldn't
            directly see how long a battery could hold an instruction.
          </>
        )}
      </p>
      <ul>
        {fr ? (
          <>
            <li>
              <b>GC0166</b> ajoute trois paramètres pour les « Limited Duration Assets » : <b>Maximum Delivery Offer</b>{" "}
              (MDO), <b>Maximum Delivery Bid</b> (MDB) et <b>Future State of Energy</b> (FSoE). Ofgem l'a approuvée le 22
              octobre 2025, avec une échéance de mise en œuvre opérationnelle au 5 novembre 2026, selon NESO.
            </li>
            <li>
              <b>Skip rates</b> : NESO définit un « skip » comme une décision de dispatch non économique, par exemple une
              BOA plus chère qu'une alternative disponible. NESO publie désormais des données de skip rates, avec une
              méthodologie développée avec LCP Delta.
            </li>
            <li>
              Pour l'opérateur, la logique de prix change : le bid d'une batterie n'économise pas de combustible, il{" "}
              <b>remplit le stock</b>. Il se compare donc au prix auquel cette énergie pourra être revendue plus tard.
            </li>
          </>
        ) : (
          <>
            <li>
              <b>GC0166</b> adds three parameters for "Limited Duration Assets": <b>Maximum Delivery Offer</b> (MDO),{" "}
              <b>Maximum Delivery Bid</b> (MDB) and <b>Future State of Energy</b> (FSoE). Ofgem approved it on 22 October
              2025, with an operational implementation deadline of 5 November 2026, according to NESO.
            </li>
            <li>
              <b>Skip rates</b>: NESO defines a "skip" as a non-economic dispatch decision, for example a BOA more expensive
              than an available alternative. NESO now publishes skip rate data, using a methodology developed with LCP
              Delta.
            </li>
            <li>
              For the operator the price logic changes: a battery's bid saves no fuel, it <b>refills the store</b>. So it
              is compared with the price at which that energy can be sold later.
            </li>
          </>
        )}
      </ul>
      <BatteryWarning lang={lang} />

      <h2>{fr ? "Et pour l'éolien et la CCGT" : "And for wind and the CCGT"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              <b>Éolien</b> : presque toujours des bids (curtailment), souvent pour des contraintes (SO flag), par exemple
              du vent écossais la nuit. Le paiement de curtailment se calcule depuis le FPN : un FPN sous-estimé réduit le
              volume accepté, donc la compensation.
            </li>
            <li>
              <b>CCGT</b> : offers au-dessus du SRMC, bids en dessous (elle économise du gaz). Le SEL et les délais de
              préavis comptent autant que le prix : une CCGT à l'arrêt ne répond pas à une BOA de dix minutes.
            </li>
          </>
        ) : (
          <>
            <li>
              <b>Wind</b>: almost always bids (curtailment), often for constraints (SO flag), for example Scottish wind at
              night. The curtailment payment is measured from the FPN: an understated FPN means a smaller accepted volume,
              so less compensation.
            </li>
            <li>
              <b>CCGT</b>: offers above SRMC, bids below it (it saves gas). SEL and notice times matter as much as price: a
              CCGT that is off won't answer a ten-minute BOA.
            </li>
          </>
        )}
      </ul>

      <Fact title={fr ? "Tout est public, BMU par BMU" : "It's all public, BMU by BMU"}>
        <p>
          {fr
            ? "La BSC impose à NESO d'envoyer le FPN de chaque BMU au BMRA au plus tard 15 minutes après la Gate Closure. FPN, BOD et BOA sont consultables sur Elexon Insights : tu peux y suivre une vraie batterie ou un vrai parc éolien, SP par SP."
            : "The BSC requires NESO to send each BMU's FPN to the BMRA no later than 15 minutes after Gate Closure. FPN, BOD and BOAs can be browsed on Elexon Insights: you can follow a real battery or wind farm, SP by SP."}
        </p>
      </Fact>
      <Fact title={fr ? "Pourquoi « bid » veut dire baisser" : "Why \"bid\" means going down"}>
        <p>
          {fr
            ? "Les mots sont ceux du participant face à NESO. Avec une offer, il vend de l'énergie en plus. Avec un bid, il rachète l'énergie qu'il avait prévu de produire. D'où le paradoxe : un bid positif, c'est l'actif qui paie NESO ; un bid négatif, c'est NESO qui paie l'actif."
            : "The words are the participant's, facing NESO. With an offer it sells extra energy. With a bid it buys back energy it had planned to produce. Hence the paradox: a positive bid means the asset pays NESO; a negative bid means NESO pays the asset."}
        </p>
      </Fact>

      <Links lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const bmStepByStep: NotionContent = {
  slug: "bm-step-by-step",
  minutes: 15,
  lede: {
    en: "After Gate Closure, NESO moves assets away from their FPN by accepting their bids and offers. Every step, from the plan to the bill, is measured against that FPN.",
    fr: "Après la Gate Closure, NESO déplace les actifs par rapport à leur FPN en acceptant leurs bids et leurs offers. Chaque étape, du plan à la facture, se mesure par rapport à ce FPN.",
  },
  prereqs: ["efa-day", "setting-the-price"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"An offer means exporting power.\"", fr: "« Une offer, c'est injecter de l'électricité. »" },
      truth: {
        en: "An offer means moving above the FPN. A charging battery that charges less is delivering an offer without exporting anything.",
        fr: "Une offer, c'est aller au-dessus du FPN. Une batterie qui charge moins livre une offer sans rien injecter.",
      },
    },
    {
      myth: { en: "\"NESO accepts the cheapest bids and offers, like an auction.\"", fr: "« NESO prend les bids et offers les moins chers, comme une enchère. »" },
      truth: {
        en: "There is no clearing. NESO picks actions on price, speed, location and technical limits, and each BOA is paid at its own price.",
        fr: "Il n'y a pas de clearing. NESO choisit sur le prix, la vitesse, la localisation et les limites techniques, et chaque BOA est payée à son propre prix.",
      },
    },
    {
      myth: { en: "\"Being instructed by NESO creates an imbalance.\"", fr: "« Suivre une instruction de NESO crée une imbalance. »" },
      truth: {
        en: "Accepted BOA volume is taken out of the imbalance calculation. Only failing to follow the BOAL leaves a gap at cash-out.",
        fr: "Le volume des BOA acceptées sort du calcul de l'imbalance. Seul le fait de ne pas suivre la BOAL laisse un écart au cash-out.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "A battery's FPN is −30 MW (charging). NESO accepts a BOA to −10 MW. Bid or offer, and who pays?",
        fr: "Le FPN d'une batterie est −30 MW (elle charge). NESO accepte une BOA à −10 MW. Bid ou offer, et qui paie ?",
      },
      a: {
        en: "An offer: −10 MW is above the FPN. NESO pays the battery its offer price on 20 MW, even though it never exports.",
        fr: "Une offer : −10 MW est au-dessus du FPN. NESO paie à la batterie son prix d'offer sur 20 MW, alors qu'elle n'injecte jamais rien.",
      },
    },
    {
      q: {
        en: "Why does a wind farm's bid tend to be negative, while a CCGT's is positive?",
        fr: "Pourquoi le bid d'un éolien est-il souvent négatif, alors que celui d'une CCGT est positif ?",
      },
      a: {
        en: "The CCGT saves fuel when it produces less, so it can pay NESO. The wind farm saves nothing and loses its support per MWh, so it asks to be paid.",
        fr: "La CCGT économise du combustible en produisant moins, elle peut donc payer NESO. L'éolien n'économise rien et perd son soutien par MWh, il demande donc à être payé.",
      },
    },
    {
      q: {
        en: "Sold 50 MWh, offer accepted for +5 MWh, metered 53 MWh. What is the imbalance?",
        fr: "Vendu 50 MWh, offer acceptée de +5 MWh, mesuré 53 MWh. Quelle est l'imbalance ?",
      },
      a: {
        en: "53 − 50 − 5 = −2 MWh: short 2 MWh, settled at cash-out.",
        fr: "53 − 50 − 5 = −2 MWh : short de 2 MWh, réglé au cash-out.",
      },
    },
  ],
};
