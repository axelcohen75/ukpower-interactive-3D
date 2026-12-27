/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, Timeline, Warning, type SourceLink, type TimelineStep } from "../components/blocks";
import { AuctionWidget } from "../widgets/AuctionWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "NESO, Enduring Auction Capability (EAC)", url: "https://www.neso.energy/industry-information/balancing-services/enduring-auction-capability-eac" },
  { label: "NESO, EAC Market Design Explainer, Oct. 2025 (PDF)", url: "https://www.neso.energy/document/277671/download" },
  { label: "NESO, EAC Market Design Explainer: Locational Procurement, Nov. 2026 (PDF)", url: "https://www.neso.energy/document/390516/download" },
  { label: "NESO, Enduring Auction Capability platform: a new and improved platform for procuring frequency response services, Nov. 2023", url: "https://www.neso.energy/news/enduring-auction-capability-platform-new-and-improved-platform-procuring-frequency-response-services" },
  { label: "NESO, National Grid ESO debuts Dynamic Containment frequency response service, Sept. 2020", url: "https://neso.energy/news/national-grid-eso-debuts-dynamic-containment-frequency-response-service" },
  { label: "Modo Energy, Enduring Auction Capability: the change to frequency response auctions, Nov. 2023", url: "https://modoenergy.com/research/enduring-auction-capability-changes-to-frequency-response-bidding-procurement" },
];

type Cell = [string, string];

function Table({ lang, head, rows }: { lang: Lang; head: Cell[]; rows: Cell[][] }) {
  const i = lang === "fr" ? 1 : 0;
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h[0]}>{h[i]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0][0]}>
              {r.map((c, k) => (
                <td key={k}>{k === 0 ? <b>{c[i]}</b> : c[i]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const VERSUS: Cell[][] = [
  [["Who is alone", "Qui est seul"], ["The seller (one painting)", "Le vendeur (un tableau)"], ["The buyer (NESO)", "L'acheteur (NESO)"]],
  [["Who competes", "Qui est en concurrence"], ["Buyers", "Les acheteurs"], ["Sellers (batteries, plants, demand response)", "Les vendeurs (batteries, centrales, effacement)"]],
  [["Price moves", "Le prix va"], ["Up", "Vers le haut"], ["Down", "Vers le bas"]],
  [["Who wins", "Qui gagne"], ["The highest bids", "Les offres les plus hautes"], ["The cheapest offers, up to the need", "Les offres les moins chères, jusqu'au besoin"]],
  [["In power", "En électricité"], ["Rare", "Rare"], ["NESO's services, Capacity Market, CfD rounds", "Services de NESO, Capacity Market, allocations CfD"]],
];

const LIMITS: Cell[][] = [
  [["Response (DC, DM, DR)", "Réponse (DC, DM, DR)"], ["-£20", "-£20"], ["£999.99", "£999.99"], ["Six 4-hour EFA blocks", "Six blocs EFA de 4 heures"]],
  [["Balancing Reserve", "Balancing Reserve"], ["£0", "£0"], ["£10,000", "£10 000"], ["48 half-hours", "48 demi-heures"]],
  [["Quick and Slow Reserve", "Quick et Slow Reserve"], ["£0", "£0"], ["£999.99", "£999.99"], ["48 half-hours", "48 demi-heures"]],
];

const STEPS: Record<Lang, TimelineStep[]> = {
  fr: [
    { when: "D-15, 08:00", what: "Le guichet ouvre", detail: "Les fournisseurs peuvent déposer leurs offres jusqu'à quinze jours avant la livraison." },
    {
      when: "Jusqu'à D-1 14:00",
      what: "Les vendeurs déposent leurs sell orders",
      detail: "Pour chaque unité : un service, une fenêtre, des MW et un prix en £/MW/h. Les offres sont rangées dans des paniers (baskets) qui peuvent contenir des alternatives : « soit 50 MW de DC Low, soit 50 MW de réserve ».",
    },
    {
      when: "Jusqu'à D-1 14:00",
      what: "NESO dépose ses buy orders",
      detail: "Pour chaque service et chaque fenêtre : combien de MW il veut, et jusqu'à quel prix. C'est sa courbe de demande.",
    },
    { when: "D-1, 14:00", what: "Gate closure", detail: "Plus aucune offre ne peut être modifiée.", key: true },
    {
      when: "D-1, 14:00 à 14:30",
      what: "Clearing",
      detail: "L'algorithme choisit la combinaison d'offres qui maximise le surplus total, et fixe un prix unique par service et par fenêtre (pay-as-clear).",
    },
    {
      when: "D-1, avant 14:30 / 15:00",
      what: "Résultats publiés",
      detail: "Sur la plateforme avant 14:30, sur le data portal avant 15:00. Les gagnants ajustent ensuite leurs positions sur les enchères demi-horaires et l'intraday.",
    },
    {
      when: "Jour D",
      what: "Livraison et paiement",
      detail: "Le MW est tenu prêt sur sa fenêtre. Paiement = MW × prix de clearing × heures, réduit si la performance mesurée est insuffisante.",
      key: true,
    },
  ],
  en: [
    { when: "D-15, 08:00", what: "Gate opens", detail: "Providers can submit offers up to fifteen days before delivery." },
    {
      when: "Until D-1 14:00",
      what: "Sellers submit sell orders",
      detail: "Per unit: a service, a window, MW and a price in £/MW/h. Offers sit in baskets that can hold alternatives: \"either 50 MW of DC Low, or 50 MW of reserve\".",
    },
    { when: "Until D-1 14:00", what: "NESO submits buy orders", detail: "For each service and window: how many MW it wants, and up to what price. That's its demand curve." },
    { when: "D-1, 14:00", what: "Gate closure", detail: "No order can be changed any more.", key: true },
    {
      when: "D-1, 14:00 to 14:30",
      what: "Clearing",
      detail: "The algorithm picks the combination of orders that maximises total surplus, and sets one price per service and window (pay-as-clear).",
    },
    {
      when: "D-1, by 14:30 / 15:00",
      what: "Results published",
      detail: "On the platform by 14:30, on the data portal by 15:00. Winners then adjust their positions in the half-hourly auctions and intraday.",
    },
    {
      when: "Day D",
      what: "Delivery and payment",
      detail: "The MW is held ready over its window. Payment = MW × clearing price × hours, reduced if measured performance falls short.",
      key: true,
    },
  ],
};

function Body({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr
          ? "Dans une vente aux enchères classique, un vendeur seul met un tableau en vente et les acheteurs font monter le prix. Pour les ancillary services, c'est l'inverse : il n'y a qu'un acheteur, NESO, et ce sont les vendeurs qui se battent pour lui vendre leurs MW, en faisant baisser le prix. On parle d'enchère inversée (reverse auction). Toute l'économie de la frequency response et de la réserve tient dans ses règles."
          : "In a classic auction, a single seller puts a painting up and buyers push the price up. For ancillary services it's the reverse: there is only one buyer, NESO, and sellers fight to sell it their MW, pushing the price down. That's a reverse auction. The whole economics of frequency response and reserve sits in its rules."}
      </p>
      <Analogy>
        <p>
          {fr
            ? "Pense à une mairie qui veut faire refaire une route. Elle publie son besoin et un budget maximum, les entreprises remettent un prix, et la mairie retient les moins chères. La seule différence avec NESO : ici, toutes les entreprises retenues sont payées au même prix, celui de la dernière retenue."
            : "Think of a town hall that wants a road resurfaced. It publishes its need and a maximum budget, firms submit a price, and the town picks the cheapest. The one difference with NESO: here, every firm selected is paid the same price, the price of the last one selected."}
        </p>
      </Analogy>
      <Table lang={lang} head={[["", ""], ["Classic auction", "Enchère classique"], ["Reverse auction", "Enchère inversée"]]} rows={VERSUS} />

      <h2>{fr ? "Le déroulé d'une journée d'enchère" : "How an auction day runs"}</h2>
      <p>
        {fr ? (
          <>
            Depuis novembre 2023, NESO achète sa réponse en fréquence sur une plateforme unique, l'Enduring Auction Capability
            (EAC), qui a ensuite accueilli la réserve. Les trois services de réponse (DC, DM, DR) et les trois de réserve
            (Balancing, Quick, Slow Reserve) sont achetés <b>ensemble</b>, dans une seule enchère pay-as-clear, chaque jour pour
            le lendemain.
          </>
        ) : (
          <>
            Since November 2023, NESO has bought its frequency response on a single platform, the Enduring Auction Capability
            (EAC), which later took on reserve too. The three response services (DC, DM, DR) and the three reserve products
            (Balancing, Quick, Slow Reserve) are bought <b>together</b>, in one pay-as-clear auction, every day for the next day.
          </>
        )}
      </p>
      <Timeline steps={STEPS[lang]} />

      <h2>{fr ? "À toi de jouer" : "Your turn"}</h2>
      <AuctionWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              En <b>pay-as-clear</b>, tout le monde touche le prix de la dernière offre nécessaire. Ton prix d'offre ne décide
              donc pas de ce que tu touches, seulement de <b>si tu es retenu</b>. La meilleure stratégie est d'offrir ton vrai
              coût : en dessous, tu risques d'être retenu à perte ; au-dessus, tu risques d'être rejeté alors que tu aurais gagné
              de l'argent.
            </>
          ) : (
            <>
              Under <b>pay-as-clear</b>, everyone is paid the price of the last offer needed. Your offer price doesn't decide
              what you get paid, only <b>whether you're selected</b>. The best strategy is to offer your true cost: below it,
              you risk being selected at a loss; above it, you risk being rejected when you would have made money.
            </>
          )}
        </p>
      </KeyIdea>
      <Related slug="setting-the-price">
        {fr
          ? "C'est exactement la logique du prix marginal du day-ahead : le dernier MW appelé fixe le prix pour tous."
          : "It's exactly the marginal pricing logic of day-ahead: the last MW called sets the price for all."}
      </Related>

      <h2>{fr ? "Ce que coûte vraiment une offre" : "What an offer really costs"}</h2>
      <p>
        {fr
          ? "Une batterie ne consomme presque rien pour rester prête. Son vrai coût est un coût d'opportunité : pendant les 4 heures où ses MW sont réservés pour la DC, elle ne peut pas les vendre ailleurs. Elle compare donc trois choses :"
          : "A battery spends almost nothing to stay ready. Its real cost is an opportunity cost: during the 4 hours its MW are held for DC, it can't sell them elsewhere. So it weighs three things:"}
      </p>
      <ul>
        <li>
          {fr
            ? "Ce que ces MW rapporteraient en arbitrage day-ahead ou intraday, ou dans le BM, sur la même fenêtre. Un bloc de fin d'après-midi (EFA 5, 15:00 à 19:00), où les spreads sont larges, coûte plus cher à immobiliser qu'un bloc de nuit."
            : "What those MW would earn in day-ahead or intraday arbitrage, or in the BM, over the same window. A late-afternoon block (EFA 5, 15:00 to 19:00), when spreads are wide, costs more to lock up than a night block."}
        </li>
        <li>
          {fr
            ? "L'énergie à garder en stock (le state of charge) pour pouvoir tenir le service toute sa durée."
            : "The energy it must keep stored (state of charge) to hold the service for its full duration."}
        </li>
        <li>{fr ? "L'usure : chaque cycle de charge et de décharge consomme un peu de la durée de vie des cellules." : "Wear: every charge and discharge cycle uses up a little of the cells' life."}</li>
      </ul>
      <p>
        {fr
          ? "C'est pour ça que les prix de la frequency response suivent de près ceux du wholesale : quand les spreads s'écartent, les batteries demandent plus pour rester en service."
          : "That's why frequency response prices track wholesale prices closely: when spreads widen, batteries ask more to stay in a service."}
      </p>

      <h2>{fr ? "Co-optimisation : l'algorithme choisit à ta place" : "Co-optimisation: the algorithm picks for you"}</h2>
      <p>
        {fr
          ? "Avant l'EAC, chaque fournisseur devait deviner sur quel service se placer, avec le risque que tout le monde se rue sur le même et en délaisse un autre. Aujourd'hui, une unité peut proposer des alternatives, et l'algorithme l'affecte là où elle crée le plus de valeur pour le système. NESO donne cet exemple, pour le bloc 11:00 à 15:00 :"
          : "Before the EAC, each provider had to guess which service to bid into, with the risk that everyone piled into one and left another short. Now a unit can offer alternatives, and the algorithm assigns it where it creates the most value for the system. NESO gives this example, for the 11:00 to 15:00 block:"}
      </p>
      <ul>
        <li>
          {fr
            ? "Une unité offre soit 100 MW de DC Low à £2/MW/h, soit 100 MW de réserve positive (Quick Reserve) à £11.9/MW/h."
            : "A unit offers either 100 MW of DC Low at £2/MW/h, or 100 MW of positive Quick Reserve at £11.9/MW/h."}
        </li>
        <li>
          {fr
            ? "NESO veut 200 MW de DC Low jusqu'à £10/MW/h, et 200 MW de Quick Reserve jusqu'à £20/MW/h. Deux autres fournisseurs offrent chacun 100 MW à £1, l'un en DC, l'autre en réserve."
            : "NESO wants 200 MW of DC Low up to £10/MW/h, and 200 MW of Quick Reserve up to £20/MW/h. Two other providers each offer 100 MW at £1, one in DC, one in reserve."}
        </li>
        <li>
          {fr
            ? "Placée en DC, l'unité ajoute (10 − 2) × 100 MW × 4 h = £3 200 de surplus. Placée en réserve, (20 − 11.9) × 100 × 4 = £3 240. L'algorithme la met donc en réserve, qui clear à £11.9/MW/h."
            : "Placed in DC, the unit adds (10 − 2) × 100 MW × 4 h = £3,200 of surplus. Placed in reserve, (20 − 11.9) × 100 × 4 = £3,240. So the algorithm puts it in reserve, which clears at £11.9/MW/h."}
        </li>
      </ul>
      <p>
        {fr
          ? "Deux autres règles changent la donne. Le splitting : une même unité peut livrer DC, DM et DR en même temps, en découpant sa puissance. L'overholding : l'algorithme peut acheter un peu plus que le besoin de NESO si cela donne une solution globalement moins chère."
          : "Two more rules change the game. Splitting: one unit can deliver DC, DM and DR at the same time, by dividing its power. Overholding: the algorithm may buy slightly more than NESO's need if that gives a cheaper overall solution."}
      </p>

      <h2>{fr ? "Prix planchers, plafonds et prix négatifs" : "Price floors, caps and negative prices"}</h2>
      <Table
        lang={lang}
        head={[
          ["Service", "Service"],
          ["Floor (£/MW/h)", "Plancher (£/MW/h)"],
          ["Cap (£/MW/h)", "Plafond (£/MW/h)"],
          ["Windows", "Fenêtres"],
        ]}
        rows={LIMITS}
      />
      <p>
        {fr
          ? "Seuls les services de réponse acceptent des prix négatifs : un fournisseur peut payer NESO pour fournir le service. Cela arrive quand être dans le service lui rapporte ailleurs. Par exemple, la Dynamic Regulation High fait absorber de l'électricité, donc charger une batterie, quand la fréquence monte : une batterie qui voulait de toute façon se charger peut y trouver son compte même à prix négatif."
          : "Only response services accept negative prices: a provider can pay NESO to provide the service. That happens when being in the service pays off elsewhere. For example, Dynamic Regulation High makes the unit absorb power, so charge a battery, when frequency rises: a battery that wanted to charge anyway may find it worthwhile even at a negative price."}
      </p>
      <Warning title={fr ? "Gagner l'enchère ne suffit pas" : "Winning the auction isn't enough"}>
        <p>
          {fr
            ? "Le paiement dépend de la performance mesurée : une unité qui ne suit pas la courbe de réponse demandée voit son paiement réduit. Avec les prix négatifs, NESO a d'ailleurs revu ses pénalités pour qu'une sous-performance coûte toujours quelque chose, même quand le prix de clearing est proche de zéro."
            : "Payment depends on measured performance: a unit that doesn't follow the required response curve has its payment cut. With negative prices, NESO also revised its penalties so that underperformance always costs something, even when the clearing price is near zero."}
        </p>
      </Warning>

      <RealWorld title={fr ? "De 2 batteries à 109 unités" : "From 2 batteries to 109 units"}>
        <p>
          {fr
            ? "Au premier tour de la Dynamic Containment, en septembre 2020, NESO n'a retenu que deux batteries, pour 90 MW. Trois ans plus tard, la première enchère sur l'EAC, le 2 novembre 2023, réunissait 23 participants et 109 unités, pour un prix de clearing moyen de £2.46/MW/h. Entre les deux, des GW de batteries sont arrivés : c'est le principe même d'une enchère inversée, plus il y a de vendeurs, plus le prix baisse."
            : "In the first Dynamic Containment round, in September 2020, NESO accepted just two batteries, for 90 MW. Three years later, the first EAC auction, on 2 November 2023, drew 23 participants and 109 units, for an average clearing price of £2.46/MW/h. In between, GW of batteries arrived: that's the very principle of a reverse auction, the more sellers, the lower the price."}
        </p>
      </RealWorld>
      <Related slug="frequency-response">
        {fr
          ? "Ce que livrent concrètement DC, DM et DR une fois l'enchère gagnée."
          : "What DC, DM and DR actually deliver once the auction is won."}
      </Related>
      <Related slug="capacity-market">
        {fr
          ? "Le Capacity Market est une autre enchère où un acheteur public met en concurrence des vendeurs, sur des contrats de plusieurs années."
          : "The Capacity Market is another auction where a public buyer makes sellers compete, on multi-year contracts."}
      </Related>
      <Fact title={fr ? "Un algorithme belge fait le clearing" : "A Belgian algorithm does the clearing"}>
        <p>
          {fr
            ? "NESO a choisi N-SIDE, une société belge spécialisée dans les algorithmes de marché, pour développer l'algorithme de clearing de l'EAC. Sa fonction objectif : trouver la sélection d'offres qui maximise le surplus total, puis les prix qui minimisent le coût total d'achat."
            : "NESO chose N-SIDE, a Belgian company specialised in market algorithms, to build the EAC clearing algorithm. Its objective: find the selection of orders that maximises total surplus, then the prices that minimise total procurement cost."}
        </p>
      </Fact>
      <Fact title={fr ? "Bientôt, des prix différents selon la région" : "Soon, different prices by region"}>
        <p>
          {fr
            ? "En novembre 2026, NESO a publié un explainer sur l'achat localisé : en plus du besoin national, l'enchère peut intégrer des besoins locaux par zone et, pour la réserve, des limites de transfert entre zones. Un MW de réserve n'a pas la même valeur derrière une ligne congestionnée."
            : "In November 2026, NESO published an explainer on locational procurement: on top of the national need, the auction can include local needs by zone and, for reserve, transfer limits between zones. A MW of reserve isn't worth the same behind a congested line."}
        </p>
      </Fact>
      <p className="lr-small">
        {fr ? (
          <>
            Pour la suite : <NL slug="ancillary-services">vue d'ensemble des ancillary services</NL>.
          </>
        ) : (
          <>
            See also: <NL slug="ancillary-services">ancillary services, the big picture</NL>.
          </>
        )}
      </p>
      <Sources items={SOURCES} />
    </>
  );
}

export const reverseAuction: NotionContent = {
  slug: "reverse-auction",
  minutes: 12,
  lede: {
    en: "One buyer, many sellers: NESO publishes its need, providers compete downwards, and every MW selected is paid the price of the last one needed.",
    fr: "Un seul acheteur, beaucoup de vendeurs : NESO publie son besoin, les fournisseurs se battent vers le bas, et chaque MW retenu est payé au prix du dernier nécessaire.",
  },
  prereqs: ["ancillary-services", "setting-the-price"],
  Body,
  pitfalls: [
    {
      myth: { en: "In a reverse auction, you're paid the price you bid.", fr: "Dans une enchère inversée, on est payé au prix qu'on a offert." },
      truth: {
        en: "Not in NESO's auction: it's pay-as-clear, so every accepted MW gets the clearing price. Your bid only decides whether you're in.",
        fr: "Pas dans l'enchère de NESO : elle est pay-as-clear, chaque MW retenu touche le prix de clearing. Ton offre décide seulement si tu es retenu.",
      },
    },
    {
      myth: { en: "A battery's offer price is close to zero because it burns no fuel.", fr: "Le prix d'offre d'une batterie est proche de zéro puisqu'elle ne brûle pas de combustible." },
      truth: {
        en: "Its cost is the opportunity cost of the MW it locks up: the arbitrage or BM revenue it gives up over the same window, plus wear.",
        fr: "Son coût est le coût d'opportunité des MW immobilisés : les revenus d'arbitrage ou de BM auxquels elle renonce sur la même fenêtre, plus l'usure.",
      },
    },
    {
      myth: { en: "Each service has its own separate auction.", fr: "Chaque service a sa propre enchère séparée." },
      truth: {
        en: "Response and reserve are cleared together in one auction, so the algorithm can move a unit to wherever it adds most value.",
        fr: "Réponse et réserve sont clearées ensemble dans une seule enchère, pour que l'algorithme puisse placer une unité là où elle apporte le plus.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "When does the daily response and reserve auction close, and for what?", fr: "Quand ferme l'enchère quotidienne de réponse et de réserve, et pour quand ?" },
      a: { en: "At 14:00 the day before delivery (D-1), for the next day.", fr: "À 14:00 la veille de la livraison (D-1), pour le lendemain." },
    },
    {
      q: {
        en: "NESO needs 50 MW at up to £100/MW/h. A offers 20 MW at £40, B 30 MW at £80. Clearing price, and A's margin per MW/h?",
        fr: "NESO veut 50 MW jusqu'à £100/MW/h. A offre 20 MW à £40, B 30 MW à £80. Prix de clearing, et marge de A par MW/h ?",
      },
      a: { en: "Clears at £80 (B is the last needed). A earns £80 for an offer at £40: a £40/MW/h margin.", fr: "Clear à £80 (B est le dernier nécessaire). A touche £80 pour une offre à £40 : une marge de £40/MW/h." },
    },
    {
      q: { en: "Why would a provider accept a negative price?", fr: "Pourquoi un fournisseur accepterait-il un prix négatif ?" },
      a: {
        en: "Because being in the service pays off elsewhere, for example a battery that wanted to charge anyway and gets to do it through Dynamic Regulation High.",
        fr: "Parce que le service lui rapporte ailleurs, par exemple une batterie qui voulait se charger de toute façon et le fait via la Dynamic Regulation High.",
      },
    },
  ],
};
