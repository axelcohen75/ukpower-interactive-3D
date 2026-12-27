import type { L } from "./prefs";

export interface CatalogNotion {
  slug: string;
  title: L;
  /** 3D Lab scenario this notion maps to, if any (see sim/scenarios.ts). */
  lab?: string;
}

export interface Chapter {
  id: string;
  title: L;
  blurb: L;
  notions: CatalogNotion[];
}

const n = (slug: string, en: string, fr: string, lab?: string): CatalogNotion => ({
  slug,
  title: { en, fr },
  lab,
});

// Built from the "Power" page in Notion, regrouped where a notion is needed
// earlier than the notes place it (shape, gas-power link). Only notions with
// real content in the notes are listed; empty placeholders are left out.
export const CHAPTERS: Chapter[] = [
  {
    id: "fundamentals",
    title: { en: "Power Fundamentals", fr: "Les fondamentaux" },
    blurb: {
      en: "Why electricity behaves like no other commodity, and the physics behind it.",
      fr: "Pourquoi l'électricité ne ressemble à aucune autre commodity, et la physique derrière.",
    },
    notions: [
      n("power-is-different", "What makes power different from other commodities", "Ce qui rend l'électricité unique parmi les commodities"),
      n("physics", "Physics that actually shapes the market", "La physique qui façonne le marché"),
      n("ac-vs-dc", "AC vs DC: what's actually flowing", "AC vs DC : ce qui circule vraiment"),
      n("how-big-is-a-megawatt", "How big is a megawatt?", "Un megawatt, c'est gros comment ?"),
      n("metrics-recap", "Metrics recap", "Récap des unités"),
    ],
  },
  {
    id: "system",
    title: { en: "The Electricity System", fr: "Le système électrique" },
    blurb: {
      en: "Generation, transmission, distribution, demand, and the frequency holding it all together.",
      fr: "Production, transport, distribution, demande, et la fréquence qui tient le tout.",
    },
    notions: [
      n("four-stages", "The 4 stages of the electricity system", "Les 4 étapes du système électrique"),
      n("generation", "What does 'generation' mean?", "Que veut dire « generation » ?"),
      n("comparing-generation", "How to compare generation sources", "Comparer les sources de production"),
      n("generation-fleet", "The generation fleet", "Le parc de production"),
      n("demand", "What does 'demand' mean?", "Que veut dire « demand » ?"),
      n("transmission", "What does 'transmission' mean?", "Le transport (transmission)"),
      n("distribution", "What does 'distribution' mean?", "La distribution"),
      n("frequency", "What is frequency, and why does it matter?", "La fréquence, et pourquoi elle compte"),
    ],
  },
  {
    id: "price-formation",
    title: { en: "Price Formation", fr: "Formation des prix" },
    blurb: {
      en: "Marginal cost, the merit order, and how one plant sets the price for everyone.",
      fr: "Coût marginal, merit order, et comment une seule centrale fixe le prix pour tous.",
    },
    notions: [
      n("marginal-pricing", "Marginal pricing mechanism", "Le mécanisme du prix marginal"),
      n("capex-vs-srmc", "CAPEX vs short-run marginal cost", "CAPEX vs short-run marginal cost"),
      n("generation-stack", "The generation stack & merit order", "Generation stack & merit order"),
      n("setting-the-price", "Setting the electricity price", "Comment se fixe le prix de l'électricité"),
      n("gas-power-link", "The gas ↔ power link", "Le lien gaz ↔ power"),
      n("wholesale-market", "The wholesale market", "Le marché de gros"),
    ],
  },
  {
    id: "price-shape",
    title: { en: "The shape of price", fr: "La forme du prix" },
    blurb: {
      en: "Price is a curve, not a number: why a production or consumption profile is worth more or less than a flat block.",
      fr: "Le prix est une courbe, pas un chiffre : pourquoi un profil de production ou de consommation vaut plus ou moins qu'un bloc plat.",
    },
    notions: [
      n("daily-price-shape", "Typical electricity price over a day", "Le prix typique sur une journée"),
      n("capture-price", "Capture price & cannibalisation", "Capture price & cannibalisation"),
      n("shape", "Shape value, shape cost & shape risk", "Shape value, shape cost & shape risk"),
    ],
  },
  {
    id: "gb-architecture",
    title: { en: "GB Market Architecture", fr: "Architecture du marché GB" },
    blurb: {
      en: "Who does what in GB power, and the clock every product is built on.",
      fr: "Qui fait quoi sur le marché GB, et l'horloge sur laquelle tout produit est construit.",
    },
    notions: [
      n("gb-market-evolution", "Evolution of the GB electricity market", "Évolution du marché électrique GB"),
      n("market-layout", "Layout of the market", "Organisation du marché"),
      n("whos-who", "Who's who: parties & institutions", "Qui fait quoi : acteurs & institutions"),
      n("efa-day", "Settlement periods & EFA day", "Settlement periods & EFA day"),
      n("timeline-to-delivery", "Timeline to delivery", "Chronologie jusqu'à la livraison"),
    ],
  },
  {
    id: "trading",
    title: { en: "Trading Products & Venues", fr: "Produits & lieux de trading" },
    blurb: {
      en: "OTC vs exchange, the curve, day-ahead and intraday, and the reference prices.",
      fr: "OTC vs exchange, la courbe, le day-ahead et l'intraday, et les prix de référence.",
    },
    notions: [
      n("otc-vs-exchange", "OTC vs exchange", "OTC vs exchange"),
      n("curve-market", "Curve market: forwards & futures", "Marché de la courbe : forwards & futures"),
      n("spot-da-id", "Spot market: day-ahead & intraday", "Marché spot : day-ahead & intraday"),
      n("spot-auctions", "Spot market: auction trading", "Marché spot : les enchères"),
      n("spot-continuous", "Spot market: continuous trading", "Marché spot : le trading continu"),
      n("contract-notification", "Contract notification & submission deadlines", "Notification des contrats & deadlines"),
      n("reference-prices", "Market reference prices: DA, MIP, System Price", "Prix de référence : DA, MIP, System Price"),
    ],
  },
  {
    id: "balancing",
    title: { en: "Balancing Mechanism", fr: "Balancing Mechanism" },
    blurb: {
      en: "How NESO keeps the system balanced after gate closure, unit by unit.",
      fr: "Comment NESO équilibre le système après la gate closure, unité par unité.",
    },
    notions: [
      n("bm-step-by-step", "The BM step by step (overview)", "Le BM pas à pas (vue d'ensemble)"),
      n("bm-concept", "The Balancing Mechanism: general concept", "Le Balancing Mechanism : principe"),
      n("fpn", "FPN: physical vs contractual position", "FPN : position physique vs contractuelle"),
      n("bm-units", "BM Units: primary, secondary & naming", "Les BM Units : primaires, secondaires & nommage"),
      n("bmu-parameters", "BMU physical parameters", "Paramètres physiques des BMU"),
      n("bod-ladder", "Bids, Offers & the BOD ladder", "Bids, offers & l'échelle BOD"),
      n("boas", "BOAs: instructions, spot points & delivery", "BOA : instructions, spot points & livraison"),
      n("constraints", "Technical and network constraints", "Contraintes techniques et réseau"),
      n("neso-trades", "NESO trades, PGBT, SO-to-SO & BSAD", "NESO trades, PGBT, SO-to-SO & BSAD"),
      n("system-stress", "System stress: from margin warnings to load shedding", "Tension système : des margin warnings au délestage"),
    ],
  },
  {
    id: "ancillary",
    title: { en: "Ancillary services", fr: "Les ancillary services" },
    blurb: {
      en: "What NESO buys besides energy: frequency response, reserve, voltage, stability and restoration, and the auctions it uses to buy them.",
      fr: "Ce que NESO achète en plus de l'énergie : réponse en fréquence, réserve, tension, stabilité et restauration, et les enchères qui servent à les acheter.",
    },
    notions: [
      n("ancillary-services", "Ancillary services: the big picture", "Les ancillary services : vue d'ensemble"),
      n("reverse-auction", "Reverse auctions: how NESO buys its services", "Les enchères inversées : comment NESO achète ses services"),
      n("frequency-response", "Frequency response: DC, DM, DR", "La frequency response : DC, DM, DR"),
    ],
  },
  {
    id: "imbalance",
    title: { en: "Imbalance Settlement", fr: "Imbalance Settlement" },
    blurb: {
      en: "What happens when your physical position doesn't match your contracts.",
      fr: "Ce qui se passe quand ta position physique ne colle pas à tes contrats.",
    },
    notions: [
      n("imbalance-settlement", "What imbalance settlement is", "Qu'est-ce que l'imbalance settlement"),
      n("imbalance-volume", "Imbalance volume: long / short", "Volume d'imbalance : long / short"),
      n("cash-out", "Cash-out price (System Price)", "Le prix de cash-out (System Price)"),
      n("imbalance-pricing", "How imbalance pricing works", "Comment se calcule le prix d'imbalance"),
    ],
  },
  {
    id: "contracts",
    title: { en: "Contracts, hedging & derivatives", fr: "Contrats, couverture & dérivés" },
    blurb: {
      en: "Forwards, PPAs, CfDs, take-or-pay, swaps: what each contract fixes, who carries which risk, and how to hedge across commodities.",
      fr: "Forwards, PPA, CfD, take-or-pay, swaps : ce que fixe chaque contrat, qui porte quel risque, et comment couvrir entre commodities.",
    },
    notions: [
      n("contract-types", "Every type of contract, at a glance", "Tous les types de contrats, en un coup d'œil"),
      n("cross-commodity-swap", "Cross-commodity swaps", "Les swaps cross-commodity"),
    ],
  },
  {
    id: "assets",
    title: { en: "Assets & Revenues", fr: "Actifs & revenus" },
    blurb: {
      en: "How a plant or a battery actually makes money: the revenue stack.",
      fr: "Comment une centrale ou une batterie gagne vraiment de l'argent : le revenue stack.",
    },
    notions: [
      n("revenue-stack", "The revenue stack", "Le revenue stack"),
      n("support-schemes", "Support schemes: CfD, RO & REGOs", "Mécanismes de soutien : CfD, RO & REGO"),
      n("cfd-impact", "Impact of CfDs on the market", "L'impact des CfD sur le marché"),
      n("capacity-market", "The Capacity Market", "Le Capacity Market"),
    ],
  },
  {
    id: "bess-basics",
    title: { en: "Understanding a battery", fr: "Comprendre une batterie" },
    blurb: {
      en: "Power, energy, duration, efficiency, cycling: the few numbers that decide what a battery can do.",
      fr: "Puissance, énergie, durée, rendement, cyclage : les quelques chiffres qui décident de ce qu'une batterie peut faire.",
    },
    notions: [
      n("storage", "Storage assets: batteries vs pumped hydro", "Les actifs de stockage : batteries vs pumped hydro"),
      n("bess-specs", "MW, MWh, duration, efficiency: a battery's spec sheet", "MW, MWh, durée, rendement : la fiche technique d'une batterie"),
      n("bess-soc", "State of charge, cycles and degradation", "State of charge, cycles et dégradation"),
      n("bess-fleet-gb", "The GB battery fleet in figures", "Le parc de batteries GB en chiffres"),
    ],
  },
  {
    id: "bess-revenues",
    title: { en: "How a battery makes money", fr: "Comment une batterie gagne de l'argent" },
    blurb: {
      en: "Wholesale arbitrage, the Balancing Mechanism, frequency response, reserve and the Capacity Market: one MW, several markets.",
      fr: "Arbitrage wholesale, Balancing Mechanism, frequency response, réserve et Capacity Market : un seul MW, plusieurs marchés.",
    },
    notions: [
      n("bess-revenue-stack", "A battery's revenue stack", "Le revenue stack d'une batterie"),
      n("bess-arbitrage", "Wholesale arbitrage: day-ahead and intraday", "L'arbitrage wholesale : day-ahead et intraday"),
      n("bess-bm", "Batteries in the BM: dispatch and skip rates", "Les batteries dans le BM : dispatch et skip rates"),
      n("bess-ancillary", "Frequency response and reserve: stacking services", "Frequency response et réserve : stacker les services"),
      n("bess-capacity-market", "The Capacity Market and de-rating", "Le Capacity Market et le de-rating"),
    ],
  },
  {
    id: "bess-operations",
    title: { en: "Optimising and contracting a battery", fr: "Optimiser et contracter une batterie" },
    blurb: {
      en: "Who decides what the battery does every half-hour, the contracts that share the risk, and what storage can't solve.",
      fr: "Qui décide de ce que fait la batterie chaque demi-heure, les contrats qui partagent le risque, et ce que le stockage ne résout pas.",
    },
    notions: [
      n("bess-optimiser", "The optimiser's job (route-to-market)", "Le rôle de l'optimiseur (route-to-market)"),
      n("bess-contracts", "Tolling, floors and revenue sharing", "Tolling, floors et partage de revenus"),
      n("bess-colocation", "Co-location and hybrid sites", "Co-location et sites hybrides"),
      n("bess-limits", "What batteries don't solve: long-duration storage", "Ce que les batteries ne résolvent pas : le stockage longue durée"),
    ],
  },
  {
    id: "weather",
    title: { en: "Weather & System Stress", fr: "Météo & tension du système" },
    blurb: {
      en: "The weather patterns that push the GB system to its limits, each one playable in the Lab.",
      fr: "Les situations météo qui poussent le système GB à ses limites, chacune jouable dans le Lab.",
    },
    notions: [
      n("heatwaves", "Heatwaves: thermal generation constraints", "Canicules : contraintes sur le thermique", "heatwave"),
      n("wind-droughts", "Wind droughts (Dunkelflaute)", "Sécheresses de vent (Dunkelflaute)", "windDrought"),
      n("solar-eclipses", "Solar eclipses", "Éclipses solaires", "eclipse"),
      n("cold-snaps", "Cold snaps", "Vagues de froid", "coldSnap"),
    ],
  },
  {
    id: "res-trading",
    title: { en: "Trading renewables", fr: "Le trading renouvelable" },
    blurb: {
      en: "PPAs, capture prices and the costs of trading intermittent renewables.",
      fr: "PPA, capture prices et les coûts du trading de renouvelables intermittents.",
    },
    notions: [
      n("what-res-traders-do", "What RES traders do", "Le métier de trader RES"),
      n("ppa", "PPAs (Power Purchase Agreements)", "Les PPA (Power Purchase Agreements)"),
      n("hybrid-ppa", "Hybrid PPAs", "Les PPA hybrides"),
      n("profile-cost", "Profile cost", "Profile cost"),
      n("balancing-cost", "Balancing cost", "Balancing cost"),
      // The next three may describe desk-specific methodology: review the
      // notes for anything internal before writing them up publicly.
      n("res-mtm", "RES mark-to-market", "Mark-to-market RES"),
      n("booking-structure", "Booking structure", "Booking structure"),
      n("risk-blocs", "Risk blocs & sensitivities", "Risk blocs & sensibilités"),
    ],
  },
];

/**
 * The big parts the home page shows. Chapters stay the unit of the notes, but
 * readers see five parts, ordered like the life of a MWh: what it is, what
 * sets its price, how it is traded and balanced, who earns from it, and what
 * happens when the system gets tight.
 */
export interface Part {
  id: string;
  roman: string;
  title: L;
  tagline: L;
  /** Two or three sentences for the home page: what the part covers and why it comes here. */
  intro: L;
  /** The questions a reader can answer after the part. */
  questions: L[];
  chapters: string[];
}

export const PARTS: Part[] = [
  {
    id: "product",
    roman: "I",
    title: { en: "A product like no other", fr: "Un produit pas comme les autres" },
    tagline: {
      en: "No storage, no escape from the grid, a frequency to hold: the physics every price comes from.",
      fr: "Pas de stock, pas d'échappatoire au réseau, une fréquence à tenir : la physique d'où viennent tous les prix.",
    },
    intro: {
      en: "Before talking prices, you need the constraints that make power strange: it can't be stored, it can't leave its grid, and supply must match demand every second. This part goes from the physics to the four stages of the system and the frequency that holds it together.",
      fr: "Avant de parler prix, il faut les contraintes qui rendent l'électricité étrange : elle ne se stocke pas, elle ne sort pas de son réseau, et l'offre doit égaler la demande à chaque seconde. Cette partie va de la physique aux quatre étapes du système et à la fréquence qui le tient.",
    },
    questions: [
      { en: "Why do power prices spike and go negative when oil prices don't?", fr: "Pourquoi le prix de l'électricité explose ou devient négatif, alors que celui du pétrole non ?" },
      { en: "How big is a megawatt, and what's the difference with a megawatt-hour?", fr: "Un megawatt, c'est gros comment, et quelle différence avec un megawattheure ?" },
      { en: "What happens on the grid when a large plant trips?", fr: "Que se passe-t-il sur le réseau quand une grosse centrale décroche ?" },
    ],
    chapters: ["fundamentals", "system"],
  },
  {
    id: "price",
    roman: "II",
    title: { en: "Who sets the price", fr: "Qui fixe le prix" },
    tagline: {
      en: "The merit order, the marginal plant, and why a price that changes every half-hour gives every profile its own value.",
      fr: "Le merit order, la centrale marginale, et pourquoi un prix qui change chaque demi-heure donne à chaque profil sa propre valeur.",
    },
    intro: {
      en: "Every hour, plants line up from cheapest to most expensive, and the last one needed sets the price for all, very often a gas plant. Because that price changes through the day, a MWh at noon and a MWh at 6pm are not the same product: that's the shape, central to everything that follows.",
      fr: "Chaque heure, les centrales se rangent de la moins chère à la plus chère, et la dernière appelée fixe le prix pour toutes, très souvent une centrale gaz. Comme ce prix change au fil de la journée, un MWh à midi et un MWh à 18h ne sont pas le même produit : c'est le shape, central pour toute la suite.",
    },
    questions: [
      { en: "Why does gas set the GB price in most hours?", fr: "Pourquoi le gaz fixe-t-il le prix GB la plupart du temps ?" },
      { en: "Why are a nuclear plant and a gas peaker paid the same price?", fr: "Pourquoi une centrale nucléaire et une turbine de pointe touchent-elles le même prix ?" },
      { en: "Why does a solar farm earn less per MWh than the baseload price?", fr: "Pourquoi un parc solaire gagne-t-il moins par MWh que le prix baseload ?" },
    ],
    chapters: ["price-formation", "price-shape"],
  },
  {
    id: "journey",
    roman: "III",
    title: { en: "The journey of a MWh", fr: "Le parcours d'un MWh" },
    tagline: {
      en: "From the forward curve to cash-out: every place you can trade, and who takes over when the market closes.",
      fr: "De la courbe forward au cash-out : tous les endroits où l'on trade, et qui prend le relais quand le marché ferme.",
    },
    intro: {
      en: "A MWh can be sold years ahead, re-sold the day before, adjusted an hour before, moved by NESO in real time and settled by Elexon afterwards. This part follows it through each step, in order: the market clock, the products, the Balancing Mechanism and the ancillary services NESO buys alongside it, then imbalance.",
      fr: "Un MWh peut être vendu des années à l'avance, revendu la veille, ajusté une heure avant, déplacé par NESO en temps réel puis réglé par Elexon après coup. Cette partie le suit à chaque étape, dans l'ordre : l'horloge du marché, les produits, le Balancing Mechanism et les ancillary services que NESO achète à côté, puis l'imbalance.",
    },
    questions: [
      { en: "What's the difference between a forward, a day-ahead auction and continuous intraday?", fr: "Quelle différence entre un forward, une enchère day-ahead et l'intraday continu ?" },
      { en: "Why does NESO become the only buyer and seller one hour before delivery?", fr: "Pourquoi NESO devient-il le seul acheteur et vendeur une heure avant la livraison ?" },
      { en: "How does NESO buy frequency response, and why do batteries win most of it?", fr: "Comment NESO achète-t-il la frequency response, et pourquoi les batteries en remportent-elles l'essentiel ?" },
      { en: "Who pays when an asset doesn't deliver what it sold?", fr: "Qui paie quand un actif ne livre pas ce qu'il a vendu ?" },
    ],
    chapters: ["gb-architecture", "trading", "balancing", "ancillary", "imbalance"],
  },
  {
    id: "money",
    roman: "IV",
    title: { en: "Selling, hedging, valuing an asset", fr: "Vendre, couvrir, valoriser un actif" },
    tagline: {
      en: "Contracts and derivatives, revenue stacks, support schemes, and the day-to-day of trading wind and solar.",
      fr: "Contrats et dérivés, revenue stacks, mécanismes de soutien, et le quotidien du trading éolien et solaire.",
    },
    intro: {
      en: "An asset earns money through contracts: forwards, PPAs, CfDs, capacity agreements, balancing services, and hedges them with derivatives. This part starts with that toolbox, then stacks the revenues of a plant or a battery, and ends with how a renewables desk sells and hedges output it can't predict.",
      fr: "Un actif gagne de l'argent à travers des contrats (forwards, PPA, CfD, contrats de capacité, services d'équilibrage) et se couvre avec des dérivés. Cette partie commence par cette boîte à outils, empile ensuite les revenus d'une centrale ou d'une batterie, et finit par la façon dont un desk renouvelable vend et couvre une production qu'il ne connaît pas à l'avance.",
    },
    questions: [
      { en: "What's the difference between a pay-as-produced PPA, a baseload PPA and a CfD?", fr: "Quelle différence entre un PPA pay-as-produced, un PPA baseload et un CfD ?" },
      { en: "What does a take-or-pay clause commit you to?", fr: "À quoi t'engage une clause take-or-pay ?" },
      { en: "Why does a wind farm's forecast error turn into a cost?", fr: "Pourquoi l'erreur de prévision d'un parc éolien se transforme-t-elle en coût ?" },
    ],
    chapters: ["contracts", "assets", "res-trading"],
  },
  {
    id: "batteries",
    roman: "V",
    title: { en: "Batteries", fr: "Les batteries" },
    tagline: {
      en: "The asset that lives off volatility: what a battery is, the markets it plays in, and who runs it.",
      fr: "L'actif qui vit de la volatilité : ce qu'est une batterie, les marchés où elle joue, et qui la pilote.",
    },
    intro: {
      en: "A battery produces nothing: it moves energy in time and sells speed. That makes it the asset that touches every market seen so far, from day-ahead spreads to the BM, frequency response and the Capacity Market. This part starts with the spec sheet, then stacks its revenues, and ends with how it is optimised and contracted.",
      fr: "Une batterie ne produit rien : elle déplace de l'énergie dans le temps et vend de la vitesse. C'est donc l'actif qui touche tous les marchés vus jusqu'ici, des spreads day-ahead au BM, à la frequency response et au Capacity Market. Cette partie commence par la fiche technique, empile ensuite ses revenus, et finit par la façon dont elle est optimisée et contractée.",
    },
    questions: [
      { en: "Why is a 50 MW / 100 MWh battery called a two-hour battery?", fr: "Pourquoi une batterie de 50 MW / 100 MWh est-elle appelée une batterie de deux heures ?" },
      { en: "Where does a GB battery's revenue come from, and why has the mix changed so fast?", fr: "D'où viennent les revenus d'une batterie GB, et pourquoi le mix a-t-il changé si vite ?" },
      { en: "What does an optimiser do, and how is the risk shared with the owner?", fr: "Que fait un optimiseur, et comment le risque est-il partagé avec le propriétaire ?" },
    ],
    chapters: ["bess-basics", "bess-revenues", "bess-operations"],
  },
  {
    id: "stress",
    roman: "VI",
    title: { en: "When the system gets tight", fr: "Quand le système se tend" },
    tagline: {
      en: "Cold snaps, wind droughts, heatwaves, eclipses: each one playable in the 3D Lab.",
      fr: "Vagues de froid, Dunkelflaute, canicules, éclipses : chacune jouable dans le Lab 3D.",
    },
    intro: {
      en: "Some weather patterns push the GB system to its limits: a still, cold week in January, a heatwave that cuts thermal output, a solar eclipse at midday. Each scenario is explained, then playable in the 3D Lab.",
      fr: "Certaines situations météo poussent le système GB à ses limites : une semaine froide et sans vent en janvier, une canicule qui réduit le thermique, une éclipse solaire en pleine journée. Chaque scénario est expliqué, puis jouable dans le Lab 3D.",
    },
    questions: [
      { en: "Why is a cold, windless week the worst case for GB?", fr: "Pourquoi une semaine froide et sans vent est-elle le pire scénario pour la GB ?" },
      { en: "How can a heatwave reduce the output of thermal plants?", fr: "Comment une canicule peut-elle réduire la production des centrales thermiques ?" },
      { en: "What does an eclipse do to the solar curve and to prices?", fr: "Que fait une éclipse à la courbe solaire et aux prix ?" },
    ],
    chapters: ["weather"],
  },
];

export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id);
export const partOfChapter = (chapterId: string) => PARTS.find((p) => p.chapters.includes(chapterId));

export function findNotion(slug: string) {
  for (let ci = 0; ci < CHAPTERS.length; ci++) {
    const chapter = CHAPTERS[ci];
    const notion = chapter.notions.find((x) => x.slug === slug);
    if (notion) return { chapter, chapterNumber: ci + 1, notion, part: partOfChapter(chapter.id) };
  }
  return null;
}
