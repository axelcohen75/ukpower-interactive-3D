/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, type SourceLink } from "../components/blocks";
import { ShockWidget } from "../widgets/ShockWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "Power 101, ch. 1: Why Electricity Is Different", url: "https://power101.morgandowney.com/chapters/why-electricity-is-different" },
  { label: "Power 101, ch. 2: A Brief History of Electric Power (incl. California)", url: "https://power101.morgandowney.com/chapters/history-of-electric-power" },
  { label: "Power 101, ch. 3: The Grid", url: "https://power101.morgandowney.com/chapters/the-grid" },
  { label: "Power 101, ch. 11: When the Price Goes Negative", url: "https://power101.morgandowney.com/chapters/negative-prices" },
  { label: "Wikipedia: 2000–2001 California electricity crisis", url: "https://en.wikipedia.org/wiki/2000%E2%80%932001_California_electricity_crisis" },
  { label: "Wikipedia: Synchronous grid of Continental Europe", url: "https://en.wikipedia.org/wiki/Synchronous_grid_of_Continental_Europe" },
  { label: "Wikipedia: Wide area synchronous grid", url: "https://en.wikipedia.org/wiki/Wide_area_synchronous_grid" },
  { label: "Wikipedia: National Grid (Great Britain)", url: "https://en.wikipedia.org/wiki/National_Grid_(Great_Britain)" },
  { label: "Wikipedia: Electricity in Great Britain (negative price hours)", url: "https://en.wikipedia.org/wiki/Electricity_sector_in_the_United_Kingdom" },
];

function GridsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string][] = fr
    ? [
        ["Europe continentale", "Le 2e plus grand réseau synchrone du monde : environ 1 250 GW installés (fin 2025), plus de 400 millions de clients dans 32 pays. Les pays baltes l'ont rejoint le 9 février 2025."],
        ["Grande-Bretagne", "Son propre réseau synchrone à 50 Hz, non synchronisé avec le continent. Les interconnexions sont en courant continu (HVDC), sauf la liaison AC de 40 MW vers l'île de Man."],
        ["Chine du Nord", "Le plus grand réseau synchrone du monde, environ 1 700 GW."],
        ["Amérique du Nord", "Quatre réseaux synchrones séparés (Est, Ouest, ERCOT au Texas, Québec), à 60 Hz."],
      ]
    : [
        ["Continental Europe", "The world's 2nd-largest synchronous grid: about 1,250 GW installed (end of 2025), over 400 million customers in 32 countries. The Baltic states joined it on 9 February 2025."],
        ["Great Britain", "Its own synchronous area at 50 Hz, not synchronised with the continent. Interconnectors are direct current (HVDC), except a 40 MW AC link to the Isle of Man."],
        ["Northern China", "The world's largest synchronous grid, about 1,700 GW."],
        ["North America", "Four separate synchronous areas (Eastern, Western, ERCOT in Texas, Quebec), at 60 Hz."],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table lr-table-dense">
        <thead>
          <tr>
            <th>{fr ? "Réseau synchrone" : "Synchronous area"}</th>
            <th>{fr ? "Ce qu'il faut retenir" : "What to remember"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td>
                <b>{r[0]}</b>
              </td>
              <td>{r[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Real({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <RealWorld title="Californie, 2000–2001 : un marché sans tampon, mal conçu">
        <p>
          La Californie oblige ses utilities à acheter presque tout au jour le jour, avec très peu de contrats à terme, et
          plafonne le prix de détail à 6,7 cents/kWh alors qu'elles paient jusqu'à 11 à 50 cents sur le marché. Quand
          sécheresse, hausse du gaz et manque de capacité resserrent le système, les prix de gros augmentent de 800 %
          entre avril et décembre 2000.
        </p>
        <p>
          Des traders, dont Enron, retirent de la capacité pour faire monter les prix (la FERC parlera d'« economic
          withholding »). Des coupures tournantes frappent jusqu'à 1,5 million de clients les 19 et 20 mars 2001, et PG&E
          fait faillite en avril 2001.
        </p>
        <p>
          La leçon : sans stock pour amortir, le design du marché (couverture à terme autorisée ou non, plafonds appliqués
          partout ou non) décide si le système tient ou se fait exploiter sous tension.
        </p>
      </RealWorld>
    );
  }
  return (
    <RealWorld title="California, 2000–2001: a market with no buffer, badly designed">
      <p>
        California forced its utilities to buy almost everything spot, with very little forward contracting, and capped
        the retail price at 6.7 cents/kWh while they paid 11 to 50 cents in the market. When drought, rising gas prices and
        too little capacity tightened the system, wholesale prices rose 800% between April and December 2000.
      </p>
      <p>
        Traders, Enron among them, withheld capacity to push prices up (FERC later called it "economic withholding").
        Rolling blackouts hit up to 1.5 million customers on 19–20 March 2001, and PG&E filed for bankruptcy in April 2001.
      </p>
      <p>
        The lesson: with no stock to absorb a shock, market design (forward hedging allowed or not, caps applied
        everywhere or not) decides whether the system holds or gets gamed under stress.
      </p>
    </RealWorld>
  );
}

function Facts({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Fact title={fr ? "Les grands réseaux synchrones du monde" : "The world's big synchronous grids"}>
        <GridsTable lang={lang} />
      </Fact>
      <Fact title={fr ? "Les prix négatifs deviennent courants en GB" : "Negative prices are becoming common in GB"}>
        <p>
          {fr
            ? "Selon Wikipédia (Electricity in Great Britain), la GB a connu 29 heures à prix négatif en 2022, 107 en 2023 et au moins 149 en 2024. En Allemagne, où le solaire pèse plus, on en compte 459 en 2024. Plus il y a de production qui ne peut pas (ou ne veut pas) s'arrêter, plus ces heures se multiplient."
            : "According to Wikipedia (Electricity in Great Britain), GB had 29 hours of negative prices in 2022, 107 in 2023 and at least 149 in 2024. Germany, with more solar, had 459 in 2024. The more output that can't (or won't) switch off, the more of these hours there are."}
        </p>
      </Fact>
    </>
  );
}

function Simple({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>
          Un baril de pétrole peut dormir dans une cuve pendant des mois. Un MWh, lui, n'existe que l'instant où il est
          produit, et seulement sur le réseau où il est produit.
        </p>
        <Analogy>
          <p>
            Compare une boulangerie et un concert. Le pain se cuit la nuit et se vend le matin : le stock lisse tout. Un
            concert n'existe que pendant qu'il est joué, dans la salle où il est joué. Impossible de garder les places
            vides de ce soir pour les vendre la semaine prochaine, ou de les envoyer dans une autre ville.
          </p>
          <p>L'électricité, c'est le concert.</p>
        </Analogy>
        <h2>Contrainte 1 : aucun tampon</h2>
        <p>
          Le pétrole a des cuves, le gaz des cavernes. Quand l'offre manque, on puise dans le stock et le prix bouge peu.
          L'électricité n'a rien entre la production et la consommation : à chaque instant, l'offre doit égaler la
          demande. Si elle manque, il faut démarrer une centrale plus chère, ou couper des clients.
        </p>
        <h2>Contrainte 2 : une géographie captive</h2>
        <p>
          L'électricité ne circule que dans son <b>réseau synchrone</b>, où tous les générateurs tournent au même rythme.
          La GB forme le sien : un MWh produit en France n'y entre que par un câble spécial, en quantité limitée.
        </p>
        <ShockWidget />
        <KeyIdea>
          Les pics de prix, les prix négatifs, les prix qui diffèrent entre deux endroits voisins : ce ne sont pas des
          anomalies, c'est la conséquence normale d'un produit qu'on ne peut ni stocker ni déplacer librement.
        </KeyIdea>
        <Real lang={lang} />
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <p>
        A barrel of oil can sit in a tank for months. A MWh only exists the instant it's produced, and only on the grid
        it's produced on.
      </p>
      <Analogy>
        <p>
          Compare a bakery and a concert. Bread is baked at night and sold in the morning: stock smooths everything out. A
          concert only exists while it's being played, in the hall where it's played. You can't keep tonight's empty seats
          to sell next week, or ship them to another city.
        </p>
        <p>Power is the concert.</p>
      </Analogy>
      <h2>Constraint 1: no buffer</h2>
      <p>
        Oil has tanks, gas has caverns. When supply falls short, you draw on stock and the price barely moves. Power has
        nothing between production and consumption: at every instant, supply must equal demand. If it falls short, a more
        expensive plant has to start, or customers get cut off.
      </p>
      <h2>Constraint 2: captive geography</h2>
      <p>
        Power only flows within its <b>synchronous grid</b>, where every generator turns in lockstep. GB is its own: a MWh
        produced in France only gets in through a special cable, in limited amounts.
      </p>
      <ShockWidget />
      <KeyIdea>
        Price spikes, negative prices, prices that differ between neighbouring places: these aren't anomalies, they're the
        normal consequence of a product you can neither store nor move freely.
      </KeyIdea>
      <Real lang={lang} />
      <Facts lang={lang} />
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>
          L'électricité a deux contraintes structurelles qu'aucune autre commodity n'a : elle ne se stocke pas, et elle ne
          sort pas du réseau synchrone où elle a été produite. Presque tout ce qui paraît « excentrique » sur les marchés
          power découle de ces deux faits.
        </p>

        <h2>Contrainte 1 : aucun tampon</h2>
        <p>
          Le pétrole a des cuves, le gaz des cavernes et des réservoirs. Ce stock absorbe un mauvais prix pendant un temps
          sans que rien ne casse. Il donne aussi un sens physique à la courbe forward : si le prix à terme est trop haut
          par rapport au spot, on achète maintenant, on stocke et on revend plus tard (cash-and-carry). Le stock relie le
          présent et le futur.
        </p>
        <p>
          L'électricité n'a rien de tout ça. Un MWh de janvier ne peut pas être produit en octobre et gardé. Le prix forward
          d'un mois donné n'est donc pas un prix de stockage mais une <b>estimation</b> : ce que coûtera la dernière
          centrale nécessaire, un jour que personne n'a encore vu. C'est pour ça que la courbe power GB a une forme dictée
          par les saisons (Winter plus cher que Summer) plutôt que par un coût de stockage (voir{" "}
          <NL slug="curve-market">Marché de la courbe</NL>). Comme l'écrit Power 101 : rien n'absorbe le choc, alors c'est
          le prix qui bouge.
        </p>
        <p>À la place du stock, le système dispose de substituts :</p>
        <ul>
          <li>des centrales rapides à démarrer (les peakers), payées pour être prêtes ;</li>
          <li>de la demande qu'on peut décaler ou réduire contre rémunération ;</li>
          <li>
            en dernier recours, le <b>délestage</b> : couper volontairement certains clients pour sauver le reste (voir{" "}
            <NL slug="system-stress">Tension système</NL>).
          </li>
        </ul>
        <Related slug="storage">
          Le stockage existe (batteries, pompage-turbinage), mais il reste petit face au flux du système et se vide en
          quelques heures. Il ne joue donc pas le rôle d'un stock de pétrole : il déplace de l'énergie de quelques heures,
          il ne lisse pas une saison.
        </Related>
        <ShockWidget />
        <p>
          Chaque déséquilibre, même d'une seconde, se voit immédiatement dans la <b>fréquence</b> du réseau : c'est le
          « bilan comptable » instantané du système.
        </p>
        <Related slug="frequency">
          La fréquence est la mesure physique de « offre = demande ». Quand l'offre manque, elle baisse ; quand l'offre est
          en trop, elle monte. C'est elle que NESO surveille seconde par seconde.
        </Related>

        <h2>Contrainte 2 : une géographie captive</h2>
        <p>
          L'électricité ne circule qu'au sein d'un <b>réseau synchrone</b> : une zone où tous les générateurs tournent en
          cadence, à la même fréquence. L'Amérique du Nord en compte quatre ; un générateur dans l'un est commercialement
          inaccessible à un client dans un autre. La GB forme son propre réseau synchrone à 50 Hz, distinct de celui de
          l'Europe continentale, même si les deux tournent aussi à 50 Hz.
        </p>
        <p>
          Pour passer d'une zone à l'autre, il faut des liaisons en <b>courant continu</b> (HVDC) : on convertit l'AC en
          DC, qui n'a pas de fréquence à faire correspondre, puis de nouveau en AC à l'arrivée. Toutes les interconnexions
          GB vers l'étranger sont ainsi en HVDC, à une exception près : une liaison AC de 40 MW vers l'île de Man. Leur
          capacité reste faible face à la taille du système.
        </p>
        <p>
          Même à l'intérieur d'une zone, le réseau a des limites physiques. Quand une ligne est pleine, le MWh d'un côté ne
          vaut plus celui de l'autre côté : deux postes voisins peuvent avoir des valeurs différentes. La GB a un prix de
          gros national unique, et ces différences se règlent après coup, dans le Balancing Mechanism.
        </p>
        <Related slug="constraints">
          Quand le réseau GB est saturé entre deux zones, NESO paie des centrales pour baisser d'un côté et monter de
          l'autre. C'est le coût caché d'un prix national unique.
        </Related>

        <h2>Ce qui découle des deux</h2>
        <ul>
          <li>
            <b>Prix négatifs</b> : quand de la production qui ne peut pas (ou ne veut pas) s'arrêter dépasse la demande, des
            producteurs paient pour continuer à injecter.
          </li>
          <li>
            <b>Pics de prix</b> de plusieurs milliers par MWh, qui retombent en une heure : les derniers GW disponibles
            sont les plus rares (c'est la forme en « crosse de hockey » du widget).
          </li>
          <li>
            <b>Pas de prix mondial</b>, contrairement au pétrole, et contrairement au gaz qui converge vers un prix global
            via le GNL.
          </li>
        </ul>
        <p>
          Chaque design de marché (prix nodal ou zonal, marché « energy-only » ou rémunération de la capacité) est une
          tentative de résoudre le même problème : organiser, par contrat et à l'avance, qu'il y ait exactement la bonne
          quantité d'électricité, au bon instant, au bon endroit.
        </p>
        <Related slug="capacity-market">
          La GB a choisi de rémunérer la capacité en plus de l'énergie : c'est la réponse au problème des pics trop rares
          pour financer les centrales de pointe.
        </Related>
        <Real lang={lang} />
        <Facts lang={lang} />
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <p>
        Power has two structural constraints no other commodity has: it can't be stored, and it can't leave the synchronous
        grid it was generated on. Almost every "eccentric" feature of power markets traces back to these two facts.
      </p>

      <h2>Constraint 1: no buffer</h2>
      <p>
        Oil has tankage, gas has caverns and reservoirs. That stock absorbs a bad price for a while without anything
        breaking. It also gives the forward curve a physical meaning: if the forward price is too high versus spot, you buy
        now, store, and sell later (cash-and-carry). Storage ties the present to the future.
      </p>
      <p>
        Power has none of that. A MWh in January can't be made in October and held. So the forward price for a given month
        isn't a storage price but an <b>estimate</b>: what the last generator needed will cost, on a day nobody has seen
        yet. That's why the GB power curve is shaped by seasons (Winter dearer than Summer) rather than by a cost of
        carry (see <NL slug="curve-market">Curve market</NL>). As Power 101 puts it: nothing absorbs the shock, so the price
        moves instead.
      </p>
      <p>In place of stock, the system has substitutes:</p>
      <ul>
        <li>fast-starting plants (peakers), paid to be ready;</li>
        <li>demand that can be shifted or reduced for payment;</li>
        <li>
          as a last resort, <b>load shedding</b>: deliberately cutting some customers to save the rest (see{" "}
          <NL slug="system-stress">System stress</NL>).
        </li>
      </ul>
      <Related slug="storage">
        Storage exists (batteries, pumped hydro), but it's small next to the system's flow and empties within hours. It
        doesn't play the role of an oil stock: it shifts energy by a few hours, it doesn't smooth a season.
      </Related>
      <ShockWidget />
      <p>
        Every imbalance, even for a second, shows up immediately in the grid's <b>frequency</b>: it's the system's
        real-time balance sheet.
      </p>
      <Related slug="frequency">
        Frequency is the physical readout of "supply = demand". When supply falls short it drops; when there's too much, it
        rises. It's what NESO watches second by second.
      </Related>

      <h2>Constraint 2: captive geography</h2>
      <p>
        Power only flows within a <b>synchronous area</b>: a zone where every generator turns in lockstep, at the same
        frequency. North America has four; a generator in one is commercially unavailable to a customer in another. GB is
        its own synchronous area at 50 Hz, separate from Continental Europe's, even though both also run at 50 Hz.
      </p>
      <p>
        Crossing between areas takes <b>direct current</b> (HVDC) links: AC is converted to DC, which has no frequency to
        match, then back to AC at the other end. Every GB interconnector abroad is HVDC, with one exception: a 40 MW AC link
        to the Isle of Man. Their capacity stays small relative to the system.
      </p>
      <p>
        Even within an area, the network has physical limits. When a line is full, a MWh on one side is no longer worth the
        same as on the other: two neighbouring substations can have different values. GB has a single national wholesale
        price, and those differences are settled after the fact, in the Balancing Mechanism.
      </p>
      <Related slug="constraints">
        When the GB network is congested between two areas, NESO pays plants to turn down on one side and up on the other.
        It's the hidden cost of a single national price.
      </Related>

      <h2>What follows from both</h2>
      <ul>
        <li>
          <b>Negative prices</b>: when output that can't (or won't) switch off exceeds demand, generators pay to keep
          injecting.
        </li>
        <li>
          <b>Price spikes</b> of thousands per MWh that revert within an hour: the last few available GW are the scarcest
          (the "hockey stick" shape in the widget).
        </li>
        <li>
          <b>No world price</b>, unlike oil, and unlike gas, which is converging towards one through LNG.
        </li>
      </ul>
      <p>
        Every market design (nodal or zonal pricing, energy-only or capacity-paying) is an attempt to solve the same
        problem: arranging, by contract and in advance, for exactly the right amount of power to exist at exactly the right
        instant, in exactly the right place.
      </p>
      <Related slug="capacity-market">
        GB chose to pay for capacity on top of energy: it's the answer to price spikes being too rare to fund peaking plant.
      </Related>
      <Real lang={lang} />
      <Facts lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const powerIsDifferent: NotionContent = {
  slug: "power-is-different",
  minutes: 11,
  lede: {
    en: "Power can't be stored, and it can't leave the synchronous grid it was made on. So supply must match demand at every instant, in every place, and almost every odd feature of power markets follows from that.",
    fr: "L'électricité ne se stocke pas et ne sort pas du réseau synchrone où elle a été produite. L'offre doit donc égaler la demande à chaque instant et à chaque endroit, et presque toutes les bizarreries des marchés power en découlent.",
  },
  prereqs: [],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“With batteries, power can be stored now.”", fr: "« Avec les batteries, l'électricité se stocke maintenant. »" },
      truth: {
        en: "Batteries shift energy by a few hours, but they're tiny next to the system's flow. The grid is still balanced instant by instant.",
        fr: "Les batteries déplacent de l'énergie de quelques heures, mais elles sont minuscules face au flux du système. Le réseau reste équilibré instant par instant.",
      },
    },
    {
      myth: { en: "“A negative price means the market is broken.”", fr: "« Un prix négatif, c'est que le marché est cassé. »" },
      truth: {
        en: "It's structural: output that can't (or won't) stop pays to keep running rather than shut down.",
        fr: "C'est structurel : une production qui ne peut pas (ou ne veut pas) s'arrêter paie pour continuer plutôt que de s'arrêter.",
      },
    },
    {
      myth: { en: "“Interconnectors make GB part of the European grid.”", fr: "« Les interconnexions font de la GB une partie du réseau européen. »" },
      truth: {
        en: "GB is its own synchronous area. Its links abroad are DC cables of limited capacity, which is why GB and continental prices can diverge.",
        fr: "La GB est son propre réseau synchrone. Ses liaisons avec l'étranger sont des câbles DC de capacité limitée, c'est pour ça que les prix GB et continentaux peuvent diverger.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "Why can't a power forward be priced by cash-and-carry, like oil?",
        fr: "Pourquoi un forward power ne se price-t-il pas par cash-and-carry, comme le pétrole ?",
      },
      a: {
        en: "Because you can't buy power now and store it until delivery. The forward is an estimate of the marginal cost on the delivery day, not spot plus a cost of storage.",
        fr: "Parce qu'on ne peut pas acheter l'électricité maintenant et la stocker jusqu'à la livraison. Le forward est une estimation du coût marginal le jour de livraison, pas le spot plus un coût de stockage.",
      },
    },
    {
      q: {
        en: "GB and France both run at 50 Hz. Why aren't they simply connected in AC?",
        fr: "La GB et la France tournent toutes les deux à 50 Hz. Pourquoi ne pas les relier simplement en AC ?",
      },
      a: {
        en: "They're separate synchronous areas: same nominal frequency, but not turning in lockstep. HVDC links let power cross without having to synchronise the two systems (and work over long subsea cables).",
        fr: "Ce sont deux réseaux synchrones distincts : même fréquence nominale, mais pas en cadence. Les liaisons HVDC laissent passer l'électricité sans devoir synchroniser les deux systèmes (et fonctionnent sur de longs câbles sous-marins).",
      },
    },
    {
      q: {
        en: "At 3am, wind surges, demand is low and nuclear can't ramp down. What can happen to the price?",
        fr: "À 3h du matin, le vent forcit, la demande est basse et le nucléaire ne peut pas baisser. Que peut-il arriver au prix ?",
      },
      a: {
        en: "It can go negative: there's no tank to put the surplus in, so generators pay to keep running.",
        fr: "Il peut devenir négatif : il n'y a pas de cuve où mettre le surplus, donc des producteurs paient pour continuer à tourner.",
      },
    },
  ],
};
