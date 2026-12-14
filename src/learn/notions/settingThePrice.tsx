/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, type SourceLink } from "../components/blocks";
import { SrmcWidget } from "../widgets/SrmcWidget";
import { MeritOrderWidget } from "../widgets/MeritOrderWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

function UnitsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = [
    [fr ? "Éolien" : "Wind", "20 MW", "£1/MWh"],
    [fr ? "Nucléaire" : "Nuclear", "50 MW", "£2/MWh"],
    [fr ? "Turbines gaz" : "Gas turbines", "25 MW", "£4/MWh"],
    [fr ? "Peaker gaz" : "Gas peaking plant", "5 MW", "£6/MWh"],
  ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th>{fr ? "Moyen de production" : "Generation type"}</th>
            <th>{fr ? "Capacité" : "Capacity"}</th>
            <th>SRMC</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Facts in this table were checked against public sources (RTE Bilan électrique
// 2024; Wikipedia pages on GB electricity, Ratcliffe-on-Soar, German nuclear
// power and the Iberian exception). "Usually sets the price" is the typical
// pattern, not a statistic.
function EuropeMeritOrders({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string, string][] = fr
    ? [
        ["Grande-Bretagne", "Éolien, nucléaire, solaire, interconnexions", "Le gaz (CCGT), la plupart des heures", "En 2024, l'éolien a fait ~30 % de la production, le gaz un peu plus de 25 %. Dernière centrale charbon (Ratcliffe-on-Soar) fermée le 30 septembre 2024."],
        ["France", "Nucléaire (~67 % de la production en 2024), hydraulique", "Souvent le nucléaire ou l'hydraulique ; aux heures tendues, le prix vient des voisins via le couplage", "En 2022, la corrosion sous contrainte fait tomber le nucléaire à 279 TWh : prix spot moyen de 276 €/MWh sur l'année."],
        ["Allemagne", "Solaire, éolien, lignite", "Le gaz ou le charbon quand le renouvelable manque ; le renouvelable quand il y a du vent ou du soleil", "Les trois derniers réacteurs nucléaires ont fermé en avril 2023."],
        ["Espagne / Portugal", "Solaire, éolien, hydraulique, nucléaire", "Le gaz le soir ; des prix très bas à midi les mois ensoleillés", "« Exception ibérique » : plafond sur le prix du gaz utilisé pour produire de l'électricité, à partir du 15 juin 2022."],
        ["Pays nordiques", "Hydraulique, nucléaire, éolien", "L'hydraulique, à sa « water value »", "Un barrage peut produire presque gratuitement, mais l'eau utilisée aujourd'hui ne sera plus là demain : il se price sur ce coût d'opportunité."],
      ]
    : [
        ["Great Britain", "Wind, nuclear, solar, interconnectors", "Gas (CCGT), in most hours", "In 2024 wind made ~30% of generation, gas just over 25%. Last coal plant (Ratcliffe-on-Soar) closed on 30 September 2024."],
        ["France", "Nuclear (~67% of output in 2024), hydro", "Often nuclear or hydro; in tight hours the price is imported from neighbours through market coupling", "In 2022, stress-corrosion outages cut nuclear to 279 TWh: the average spot price that year was €276/MWh."],
        ["Germany", "Solar, wind, lignite", "Gas or coal when renewables are short; renewables when it's windy or sunny", "The last three nuclear reactors closed in April 2023."],
        ["Spain / Portugal", "Solar, wind, hydro, nuclear", "Gas in the evening; very low prices at midday in sunny months", "The \"Iberian exception\": a cap on the gas price used for power generation, from 15 June 2022."],
        ["Nordics", "Hydro, nuclear, wind", "Hydro, at its \"water value\"", "A dam can generate almost for free, but water used today is gone tomorrow: it prices off that opportunity cost."],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table lr-table-dense">
        <thead>
          <tr>
            <th>{fr ? "Marché" : "Market"}</th>
            <th>{fr ? "Bas du stack" : "Bottom of the stack"}</th>
            <th>{fr ? "Qui fixe le prix, en général" : "Usually sets the price"}</th>
            <th>{fr ? "Repère réel" : "Real-world marker"}</th>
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

function Facts({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Fact title={fr ? "Le merit order typique en GB, en France et ailleurs en Europe" : "Typical merit orders in GB, France and the rest of Europe"}>
        <p>
          {fr
            ? "Même logique partout, mais pas le même stack. Ce qui se trouve en bas du stack, et surtout ce qui se trouve à la marge, explique la plupart des écarts de prix entre pays."
            : "Same logic everywhere, but not the same stack. What sits at the bottom, and above all what sits at the margin, explains most price differences between countries."}
        </p>
        <EuropeMeritOrders lang={lang} />
        <p className="lr-source">
          {fr ? "Sources : RTE, Bilan électrique 2024 ; Wikipédia (électricité en GB, Ratcliffe-on-Soar, nucléaire en Allemagne, exception ibérique)." : "Sources: RTE, Bilan électrique 2024; Wikipedia (electricity in GB, Ratcliffe-on-Soar, nuclear power in Germany, Iberian exception)."}
        </p>
      </Fact>
      <Fact title={fr ? "Pourquoi ne pas payer chaque centrale à son propre coût ?" : "Why not pay each plant its own cost?"}>
        <p>
          {fr
            ? "C'est le « pay-as-bid », et l'idée revient à chaque crise. Le problème : si tu sais que tu seras payé à ton offre, tu n'offres plus ton coût, tu offres le prix auquel tu penses que le marché va clear. Les offres remontent toutes vers le prix marginal, et l'économie promise disparaît en grande partie. En prime, ça récompense ceux qui devinent le mieux le prix plutôt que ceux qui produisent le moins cher."
            : "That's \"pay-as-bid\", and the idea comes back in every crisis. The catch: if you know you'll be paid your bid, you stop bidding your cost and bid what you think the market will clear at. Bids drift up towards the marginal price, and most of the promised saving disappears. It also rewards whoever guesses the price best rather than whoever produces cheapest."}
        </p>
      </Fact>
    </>
  );
}

function Real({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <RealWorld title="France, 2022 : quand le bas du stack disparaît">
        <p>
          En 2022, des problèmes de corrosion sous contrainte mettent à l'arrêt une partie du parc nucléaire français :
          la production tombe à <b>279 TWh</b>, un niveau que RTE qualifie d'historiquement faible (contre 361,7 TWh en
          2024). Au même moment, le gaz est en pleine crise.
        </p>
        <p>
          C'est exactement le widget ci-dessus avec le vent à zéro : le bas du stack rétrécit, des centrales plus chères
          deviennent marginales bien plus souvent, et ce sont elles qui fixent le prix pour tout le monde. Résultat : un
          prix spot moyen de <b>276 €/MWh</b> sur l'année.
        </p>
        <p className="lr-source">Source : RTE, Bilan électrique 2024.</p>
      </RealWorld>
    );
  }
  return (
    <RealWorld title="France, 2022: when the bottom of the stack disappears">
      <p>
        In 2022, stress-corrosion issues took part of the French nuclear fleet offline: output fell to <b>279 TWh</b>,
        which RTE calls historically low (against 361.7 TWh in 2024). At the same time, gas was in full crisis.
      </p>
      <p>
        That's the widget above with the wind at zero: the bottom of the stack shrinks, more expensive plants become
        marginal far more often, and they set the price for everyone. Result: an average spot price of <b>€276/MWh</b>{" "}
        for the year.
      </p>
      <p className="lr-source">Source: RTE, Bilan électrique 2024.</p>
    </RealWorld>
  );
}

function Simple({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>
          L'électricité ne se stocke pas : à chaque instant, le système doit choisir quelles centrales tournent. Il le
          fait d'une façon très simple, <b>la moins chère d'abord</b>.
        </p>
        <Analogy>
          <p>
            Imagine que tu dois acheter exactement 50 kg de pommes, tout de suite. Les vendeurs font la queue, du moins
            cher au plus cher. Tu achètes au moins cher, puis au suivant, jusqu'à avoir tes 50 kg.
          </p>
          <p>
            Le vendeur qui te fournit le <b>dernier kilo</b> est celui dont le prix compte. Paie-le moins, il s'en va et il
            te manque des pommes. Paie-le plus, et un vendeur moins cher viendra le concurrencer. Son prix devient donc{" "}
            <b>le</b> prix, et tous les vendeurs le touchent.
          </p>
        </Analogy>
        <h2>Un mini système électrique</h2>
        <p>
          Prenons une petite ville (pic à 90 MW) alimentée par quatre types de centrales. Pour le prix, ce qui compte est
          leur <b>short-run marginal cost</b> (SRMC) : ce que coûte la production d'un MWh de plus.
        </p>
        <UnitsTable lang={lang} />
        <p>
          À 14:00, la ville a besoin de 50 MW. L'éolien est le moins cher, il tourne en premier : 20 MW. Le nucléaire
          couvre les 30 MW restants. Le gaz n'est pas appelé. La dernière centrale appelée est le nucléaire, donc le prix
          est de <b>£2/MWh</b>. Et l'éolien touche aussi £2, alors qu'il aurait accepté £1.
        </p>
        <MeritOrderWidget />
        <KeyIdea>
          Le prix n'est pas une moyenne des coûts. C'est le coût de la <b>dernière</b> centrale nécessaire, la centrale
          marginale. Quand la demande monte ou que le vent tombe, une centrale plus chère devient marginale et le prix
          saute d'une marche.
        </KeyIdea>
        <Real lang={lang} />
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <p>
        Electricity can't be stored, so at every moment the system has to choose which power plants run. It does it in a
        very simple way: <b>cheapest first</b>.
      </p>
      <Analogy>
        <p>
          Imagine you must buy exactly 50 kg of apples, right now. Sellers line up from cheapest to most expensive. You
          buy from the cheapest first, then the next one, until you have your 50 kg.
        </p>
        <p>
          The seller who sells you the <b>last kilo</b> is the one whose price matters. Pay them any less and they walk
          away, leaving you short. Pay them more and someone cheaper would undercut them. So their price becomes{" "}
          <b>the</b> price, and every seller gets it.
        </p>
      </Analogy>
      <h2>A tiny power system</h2>
      <p>
        Take a small town (peaking at 90 MW) supplied by four kinds of plant. What matters for the price is their{" "}
        <b>short-run marginal cost</b> (SRMC): what it costs to produce one more MWh.
      </p>
      <UnitsTable lang={lang} />
      <p>
        At 14:00 the town needs 50 MW. Wind is cheapest, so it runs first: 20 MW. Nuclear covers the remaining 30 MW. Gas
        isn't needed. The last unit called is nuclear, so the price is <b>£2/MWh</b>. And wind gets £2 too, even though it
        would have accepted £1.
      </p>
      <MeritOrderWidget />
      <KeyIdea>
        The price isn't an average of costs. It's the cost of the <b>last</b> plant needed, the marginal plant. When
        demand rises or the wind drops, a more expensive plant becomes marginal and the price jumps up a step.
      </KeyIdea>
      <Real lang={lang} />
      <Facts lang={lang} />
    </>
  );
}

const SOURCES: SourceLink[] = [
  { label: "RTE, Bilan électrique 2024 (synthèse)", url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2024/synthese" },
  { label: "HMRC, Excise Notice CCL16: a guide to carbon price floor (CPS rates)", url: "https://www.gov.uk/government/publications/excise-notice-ccl16-a-guide-to-carbon-price-floor/excise-notice-ccl16-a-guide-to-carbon-price-floor" },
  { label: "Wikipedia: Merit order (incl. Sensfuß, Ragwitz & Genoese, Energy Policy, 2008)", url: "https://en.wikipedia.org/wiki/Merit_order" },
  { label: "Wikipedia: New Electricity Trading Arrangements (NETA)", url: "https://en.wikipedia.org/wiki/New_Electricity_Trading_Arrangements" },
  { label: "Wikipedia: Electricity market (pay-as-clear vs pay-as-bid, GB Capacity Market)", url: "https://en.wikipedia.org/wiki/Electricity_market" },
  { label: "Wikipedia: Electricity in Great Britain", url: "https://en.wikipedia.org/wiki/Electricity_sector_in_the_United_Kingdom" },
  { label: "Power 101, ch. 8: Merit Order and Marginal Cost", url: "https://power101.morgandowney.com/chapters/merit-order" },
  { label: "Power 101, ch. 12: Scarcity and the Missing Money", url: "https://power101.morgandowney.com/chapters/scarcity-and-the-missing-money" },
  { label: "Power 101, ch. 23: The Spark Spread", url: "https://power101.morgandowney.com/chapters/the-spark-spread" },
  { label: "EPEX SPOT", url: "https://www.epexspot.com" },
  { label: "Nord Pool (N2EX)", url: "https://www.nordpoolgroup.com" },
];

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <h2>Le cadre</h2>
        <p>
          On construit un petit système électrique imaginaire avec quatre unités de production, qui alimentent une ville
          via un réseau de transport. La ville a un <b>pic de demande de 90 MW</b> et un profil journalier classique :
          basse la nuit, en hausse le matin, au plus haut en début de soirée, en baisse ensuite.
        </p>
        <UnitsTable lang={lang} />
        <p>
          À 14:00, la demande est de <b>50 MW</b> (soit 50 MWh à fournir entre 14h et 15h). Journée venteuse : l'éolien
          tourne à pleine capacité, <b>20 MW</b>. Les <b>30 MW</b> restants viennent du nucléaire, et le gaz n'est pas
          appelé.
        </p>

        <h2>Le test du « MWh de plus »</h2>
        <p>
          Le prix se définit par une question : <i>combien coûterait un MWh supplémentaire, maintenant ?</i> Pour le
          produire, il faudrait demander au nucléaire de monter d'1 MW pendant une heure, ce qui coûte <b>£2</b>. Le prix
          à 14:00 est donc de <b>£2/MWh</b>, et c'est <b>le nucléaire qui fixe le prix</b> : c'est lui qui absorbe la
          dernière variation de demande. En économie, c'est la définition même du coût marginal du système.
        </p>
        <p>
          Sur la journée, la centrale marginale change : l'éolien la nuit (£1), le nucléaire en journée (£2), les turbines
          gaz au pic du soir (£4), le peaker un soir sans vent (£6). Si même le peaker ne suffit pas, aucun prix ne clear
          dans ce modèle : c'est là qu'interviennent le scarcity pricing et le{" "}
          <NL slug="bm-concept">Balancing Mechanism</NL>.
        </p>
        <MeritOrderWidget />

        <h2>Dans la vraie vie, le prix sort d'une enchère</h2>
        <p>
          La GB n'a plus de pool central depuis <b>NETA, le 27 mars 2001</b> : l'électricité se vend en bilatéral (OTC) ou
          sur des exchanges. Le prix « de référence » de la veille sort des <b>enchères day-ahead</b> d'EPEX SPOT et de
          Nord Pool (N2EX), et chacune applique exactement la logique du widget :
        </p>
        <ul>
          <li>
            L'exchange empile tous les <b>ordres de vente</b>, du moins cher au plus cher : c'est la courbe d'offre, le
            merit order.
          </li>
          <li>
            Il empile tous les <b>ordres d'achat</b>, du plus offrant au moins offrant : c'est la courbe de demande. Elle
            n'est pas parfaitement verticale, car certains acheteurs (industriels, stockage) ne veulent acheter qu'en
            dessous d'un certain prix.
          </li>
          <li>
            Le <b>clearing price</b> est à l'intersection des deux courbes. Tous les ordres exécutés sont payés à ce prix :
            c'est le <b>pay-as-clear</b>.
          </li>
        </ul>
        <p>
          Comme EPEX et N2EX ont chacun leur carnet d'ordres, il n'y a pas <i>un</i> prix day-ahead GB mais plusieurs. Si
          deux enchères divergent trop, les traders achètent sur la moins chère et vendent sur l'autre, ce qui rapproche
          les prix.
        </p>
        <p>
          Les offres des producteurs ne sont pas non plus exactement leur SRMC. Une centrale qui doit démarrer paie un coût
          de démarrage et doit tourner un minimum d'heures : elle préfère vendre un <b>bloc</b> de plusieurs heures
          (ordres « block »). Une batterie ou un barrage n'ont presque pas de coût de production, mais l'énergie vendue
          maintenant ne pourra plus être vendue plus tard : ils offrent à leur <b>coût d'opportunité</b>.
        </p>

        <h2>D'où viennent les marches : le SRMC d'une centrale gaz</h2>
        <p>
          Le SRMC est défini dans <NL slug="capex-vs-srmc">CAPEX vs short-run marginal cost</NL> ; ici, on le calcule.
          En GB, la centrale marginale est le plus souvent une CCGT au gaz. Même en 2024, quand l'éolien a fourni environ
          30 % de la production et le gaz un peu plus de 25 %, le gaz restait la technologie qui « ferme » le stack la
          plupart des heures. Son SRMC se calcule ainsi :
        </p>
        <p className="lr-formula">
          SRMC = prix du gaz ÷ rendement + prix du carbone × 0,184 ÷ rendement + O&M variable
        </p>
        <ul>
          <li>
            Le <b>prix du gaz</b> (NBP) est coté en pence par therm. 1 therm = 29,3071 kWh, donc 90 p/therm ≈ £30,7 par MWh
            de gaz.
          </li>
          <li>
            Le <b>rendement</b> dit combien de MWh de gaz il faut pour un MWh d'électricité : environ 50 à 58 % pour une
            CCGT, 35 à 40 % pour un peaker (OCGT). À 53 %, il faut 1,89 MWh de gaz par MWh produit.
          </li>
          <li>
            Le <b>carbone</b> : brûler un MWh de gaz émet environ 0,184 tCO₂. Les producteurs GB paient le prix du{" "}
            <b>UK ETS</b> plus le <b>Carbon Price Support</b>, une taxe de £18/tCO₂ (le taux officiel pour le gaz est de
            £3,31 par MWh de gaz brûlé, ce qui revient au même).
          </li>
        </ul>
        <p>
          L'écart entre le prix de l'électricité et ce SRMC s'appelle le <b>clean spark spread</b> (« clean » car il
          inclut le carbone). Positif, la centrale gagne de l'argent à tourner ; négatif, elle reste à l'arrêt.
        </p>
        <SrmcWidget />
        <p>
          Conséquence directe : comme le gaz est le plus souvent marginal, <b>le prix de l'électricité GB suit le prix du
          gaz</b>. Quand le NBP double, le SRMC des CCGT bondit, et avec lui le prix payé à <i>toutes</i> les centrales,
          y compris l'éolien et le nucléaire.
        </p>

        <h2>Pourquoi tout le monde touche le même prix</h2>
        <p>
          Dans un marché concurrentiel, une centrale qui demanderait plus que le prix marginal se ferait concurrencer
          par une autre ayant de la capacité libre, et personne ne produit en dessous de son coût. Le seul prix stable est
          celui de la centrale marginale, payé à <b>toutes</b> les centrales appelées (voir{" "}
          <NL slug="marginal-pricing">Le mécanisme du prix marginal</NL>).
        </p>
        <p>
          À noter : le pay-as-clear n'est pas universel. En GB, le <b>Balancing Mechanism</b> fonctionne en{" "}
          <b>pay-as-bid</b> : chaque action acceptée par NESO est payée à son propre prix, pas à un prix commun.
        </p>
        <Related slug="bod-ladder">
          Après la gate closure, NESO n'utilise plus un prix unique : il remonte une échelle de bids et offers, chacun payé
          à son prix. Même logique du moins cher d'abord, autre règle de paiement.
        </Related>

        <h2>Inframarginal rent, « missing money » et Capacity Market</h2>
        <p>
          Quand le gaz fixe le prix à £4, le nucléaire gagne £2 par MWh au-dessus de son coût de fonctionnement. Cette marge
          est l'<b>inframarginal rent</b> : c'est elle qui rembourse le CAPEX des centrales à faible SRMC.
        </p>
        <p>
          Le problème se pose pour la centrale la plus chère. Un peaker n'est marginal que quelques heures par an, et quand
          il l'est, le prix égale son propre coût : sa rente est presque nulle. Il ne peut couvrir ses coûts fixes que
          grâce à quelques heures de prix très élevés en période de pénurie. Si ces pics sont plafonnés ou trop rares,
          personne ne finance les centrales dont le système a besoin pour les pires heures de l'année : c'est le problème
          du <b>« missing money »</b>.
        </p>
        <Related slug="capacity-market">
          C'est la réponse de la GB à ce missing money : payer des capacités pour <i>être disponibles</i>, en plus de ce
          qu'elles gagnent sur le marché de l'énergie. Le mécanisme (enchères, de-rating) est détaillé sur sa page.
        </Related>

        <h2>Le « merit order effect »</h2>
        <p>
          Les renouvelables ont un coût marginal quasi nul : elles se placent en bas du stack et poussent toute la courbe
          d'offre vers la droite. À demande égale, l'intersection se fait plus bas, sur une centrale moins chère. C'est ce
          que tu vois dans le widget en montant le vent.
        </p>
        <p>
          L'effet a été mesuré. Sensfuß, Ragwitz et Genoese (<i>Energy Policy</i>, 2008) ont estimé qu'en Allemagne, les
          renouvelables faisaient baisser le prix de la bourse d'environ <b>10 % en moyenne</b>, et jusqu'à{" "}
          <b>40 % en début d'après-midi</b>, quand le solaire produit le plus.
        </p>
        <p>
          Le revers de la médaille : plus il y a d'éolien et de solaire, plus ils produisent tous en même temps, et plus ils
          font baisser le prix précisément aux heures où ils vendent. C'est la <b>cannibalisation</b>.
        </p>
        <Related slug="capture-price">
          Le merit order effect vu du côté du producteur renouvelable : le prix qu'il capte vraiment baisse à mesure que
          la flotte grandit.
        </Related>
        <Real lang={lang} />

        <h2>Les simplifications assumées</h2>
        <ul>
          <li>Une vraie centrale nucléaire ne passe pas instantanément de 0 à 100 %.</li>
          <li>La production éolienne dépend de la météo.</li>
          <li>Le stockage, les interconnexions et la demande flexible ne sont pas modélisés.</li>
          <li>
            Le modèle ignore le réseau : en vrai, une{" "}
            <NL slug="constraints">contrainte de transport</NL> peut obliger NESO à rappeler une centrale plus chère à un
            endroit précis, ce qui se règle dans le Balancing Mechanism.
          </li>
        </ul>
        <Facts lang={lang} />
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <h2>The setup</h2>
      <p>
        We build a small imaginary electricity system with four generation units supplying a town through a transmission
        system. The town has a <b>peak demand of 90 MW</b> and a typical daily profile: low overnight, rising in the
        morning, peaking in the early evening, falling again at night.
      </p>
      <UnitsTable lang={lang} />
      <p>
        At 14:00, demand is <b>50 MW</b> (i.e. 50 MWh needed between 2 and 3pm). It's a windy day, so wind runs at full
        capacity: <b>20 MW</b>. The remaining <b>30 MW</b> comes from nuclear, and gas isn't needed.
      </p>

      <h2>The one-extra-MWh test</h2>
      <p>
        The price is defined by one question: <i>what would one more MWh cost, right now?</i> Producing it would mean
        asking nuclear to ramp up by 1 MW for an hour, which costs <b>£2</b>. So the price at 14:00 is <b>£2/MWh</b>, and{" "}
        <b>nuclear sets the price</b>: it's the unit absorbing the last change in demand. In economic terms, that's the
        very definition of the system's marginal cost.
      </p>
      <p>
        Across the day, the marginal plant changes: wind overnight (£1), nuclear during the day (£2), gas turbines at the
        evening peak (£4), the peaker on a still evening (£6). If even the peaker isn't enough, no price clears in this
        model: that's where scarcity pricing and the <NL slug="bm-concept">Balancing Mechanism</NL> come in.
      </p>
      <MeritOrderWidget />

      <h2>In real life, the price comes out of an auction</h2>
      <p>
        GB has had no central pool since <b>NETA, on 27 March 2001</b>: power is sold bilaterally (OTC) or on exchanges.
        The day-before "reference" price comes out of the <b>day-ahead auctions</b> run by EPEX SPOT and Nord Pool (N2EX),
        and each one applies exactly the logic of the widget:
      </p>
      <ul>
        <li>
          The exchange stacks every <b>sell order</b> from cheapest to most expensive: that's the supply curve, the merit
          order.
        </li>
        <li>
          It stacks every <b>buy order</b> from highest to lowest bid: that's the demand curve. It isn't perfectly vertical,
          because some buyers (industrials, storage) only want to buy below a certain price.
        </li>
        <li>
          The <b>clearing price</b> sits where the two curves cross. Every executed order is paid that price: that's{" "}
          <b>pay-as-clear</b>.
        </li>
      </ul>
      <p>
        Since EPEX and N2EX each have their own order book, there isn't <i>one</i> GB day-ahead price but several. When two
        auctions drift too far apart, traders buy on the cheaper one and sell on the other, which pulls prices back
        together.
      </p>
      <p>
        Generators' offers aren't exactly their SRMC either. A plant that has to start up pays a start-up cost and must run
        for a minimum number of hours, so it prefers to sell a <b>block</b> of several hours ("block orders"). A battery
        or a dam has almost no production cost, but energy sold now can't be sold later, so they offer at their{" "}
        <b>opportunity cost</b>.
      </p>

      <h2>Where the steps come from: a gas plant's SRMC</h2>
      <p>
        SRMC is defined in <NL slug="capex-vs-srmc">CAPEX vs short-run marginal cost</NL>; here we compute it. In GB,
        the marginal plant is most often a gas CCGT. Even in 2024, when wind supplied about 30% of generation and gas
        just over 25%, gas was still the technology "closing" the stack in most hours. Its SRMC works out as:
      </p>
      <p className="lr-formula">SRMC = gas price ÷ efficiency + carbon price × 0.184 ÷ efficiency + variable O&M</p>
      <ul>
        <li>
          The <b>gas price</b> (NBP) is quoted in pence per therm. 1 therm = 29.3071 kWh, so 90 p/therm ≈ £30.7 per MWh of
          gas.
        </li>
        <li>
          <b>Efficiency</b> tells you how many MWh of gas it takes to make a MWh of power: roughly 50–58% for a CCGT, 35–40%
          for a peaker (OCGT). At 53%, it takes 1.89 MWh of gas per MWh produced.
        </li>
        <li>
          <b>Carbon</b>: burning a MWh of gas emits about 0.184 tCO₂. GB generators pay the <b>UK ETS</b> price plus the{" "}
          <b>Carbon Price Support</b>, a £18/tCO₂ tax (the official rate for gas is £3.31 per MWh of gas burned, which
          amounts to the same thing).
        </li>
      </ul>
      <p>
        The gap between the power price and that SRMC is the <b>clean spark spread</b> ("clean" because it includes
        carbon). Positive, the plant makes money by running; negative, it stays off.
      </p>
      <SrmcWidget />
      <p>
        The direct consequence: since gas is most often marginal, <b>the GB power price tracks the gas price</b>. When NBP
        doubles, CCGTs' SRMC jumps, and so does the price paid to <i>every</i> plant, wind and nuclear included.
      </p>

      <h2>Why everyone gets the same price</h2>
      <p>
        In a competitive market, a plant asking more than the marginal price gets undercut by one with spare capacity, and
        nobody produces below cost. The only stable price is the marginal plant's cost, paid to <b>every</b> plant that
        runs (see <NL slug="marginal-pricing">Marginal pricing mechanism</NL>).
      </p>
      <p>
        Note that pay-as-clear isn't universal. In GB, the <b>Balancing Mechanism</b> runs <b>pay-as-bid</b>: each action
        NESO accepts is paid at its own price, not at a common one.
      </p>
      <Related slug="bod-ladder">
        After gate closure NESO no longer uses a single price: it works up a ladder of bids and offers, each paid at its
        own price. Same cheapest-first logic, different payment rule.
      </Related>

      <h2>Inframarginal rent, "missing money" and the Capacity Market</h2>
      <p>
        When gas sets the price at £4, nuclear earns £2 per MWh above its running cost. That margin is the{" "}
        <b>inframarginal rent</b>, and it's what pays back low-SRMC plants' CAPEX.
      </p>
      <p>
        The problem is the most expensive plant. A peaker is marginal only a few hours a year, and when it is, the price
        equals its own cost: its rent is close to zero. It can only cover its fixed costs through a handful of very
        high-priced scarcity hours. If those spikes are capped or too rare, nobody funds the plants the system needs for
        its worst hours of the year: that's the <b>"missing money"</b> problem.
      </p>
      <Related slug="capacity-market">
        GB's answer to that missing money: pay capacity to <i>be available</i>, on top of what it earns in the energy
        market. The mechanism itself (auctions, de-rating) is on its own page.
      </Related>

      <h2>The "merit order effect"</h2>
      <p>
        Renewables have near-zero marginal cost: they sit at the bottom of the stack and push the whole supply curve to the
        right. For the same demand, the curves cross lower, on a cheaper plant. That's what you see in the widget when you
        raise the wind.
      </p>
      <p>
        The effect has been measured. Sensfuß, Ragwitz and Genoese (<i>Energy Policy</i>, 2008) estimated that in Germany,
        renewables lowered the exchange price by about <b>10% on average</b>, and by up to <b>40% in the early
        afternoon</b>, when solar output peaks.
      </p>
      <p>
        The flip side: the more wind and solar there is, the more they all produce at the same time, and the more they push
        the price down precisely in the hours they sell. That's <b>cannibalisation</b>.
      </p>
      <Related slug="capture-price">
        The merit order effect seen from the renewable generator's side: the price it actually captures falls as the
        fleet grows.
      </Related>
      <Real lang={lang} />

      <h2>Simplifications acknowledged</h2>
      <ul>
        <li>Real nuclear plants can't ramp instantly from 0 to 100%.</li>
        <li>Wind output depends on the weather.</li>
        <li>Storage, interconnectors and flexible demand aren't modelled.</li>
        <li>
          The model ignores the network: in reality, a <NL slug="constraints">transmission constraint</NL> can force NESO
          to call on a more expensive plant in a specific place, which is settled in the Balancing Mechanism.
        </li>
      </ul>
      <Facts lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const settingThePrice: NotionContent = {
  slug: "setting-the-price",
  minutes: 14,
  lede: {
    en: "At any moment, the price of electricity is the running cost of the most expensive plant still needed to meet demand, and every plant that runs is paid that same price.",
    fr: "À chaque instant, le prix de l'électricité est le coût de fonctionnement de la centrale la plus chère encore nécessaire pour couvrir la demande, et toutes les centrales appelées touchent ce même prix.",
  },
  prereqs: ["capex-vs-srmc", "generation-stack"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“The power price is the average cost of generation.”", fr: "« Le prix de l'électricité, c'est le coût moyen de production. »" },
      truth: {
        en: "It's the cost of the last unit needed. Ten cheap plants and one expensive one at the margin still give you the expensive price.",
        fr: "C'est le coût de la dernière unité nécessaire. Dix centrales bon marché et une seule chère à la marge donnent quand même le prix de la chère.",
      },
    },
    {
      myth: { en: "“Each plant is paid its own cost.”", fr: "« Chaque centrale est payée à son propre coût. »" },
      truth: {
        en: "Every plant that runs gets the clearing price. The gap between that price and its own SRMC is its margin, and that's what pays back the CAPEX.",
        fr: "Toute centrale qui tourne touche le clearing price. L'écart entre ce prix et son propre SRMC est sa marge, et c'est ce qui rembourse le CAPEX.",
      },
    },
    {
      myth: { en: "“More wind always makes power cheap.”", fr: "« Plus de vent rend toujours l'électricité moins chère. »" },
      truth: {
        en: "Wind lowers the price only when it pushes an expensive plant out of the stack. If gas is still needed at the margin, the price stays the gas price. That's why GB power can stay expensive in a record wind year.",
        fr: "Le vent ne fait baisser le prix que s'il pousse une centrale chère hors du stack. Si le gaz reste nécessaire à la marge, le prix reste celui du gaz. C'est pour ça que l'électricité GB peut rester chère une année record pour l'éolien.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "Demand is 60 MW and wind runs at full capacity (20 MW). Which unit sets the price, and what is it?",
        fr: "La demande est de 60 MW et l'éolien tourne à pleine capacité (20 MW). Quelle unité fixe le prix, et à combien ?",
      },
      a: {
        en: "Wind gives 20 MW, nuclear covers the other 40 MW (it has 50). Nuclear is marginal: £2/MWh.",
        fr: "L'éolien fournit 20 MW, le nucléaire couvre les 40 MW restants (il en a 50). Le nucléaire est marginal : £2/MWh.",
      },
    },
    {
      q: {
        en: "Demand is 80 MW but wind only gives 5 MW. Do we need the peaker?",
        fr: "La demande est de 80 MW mais l'éolien ne donne que 5 MW. A-t-on besoin du peaker ?",
      },
      a: {
        en: "No: 5 (wind) + 50 (nuclear) + 25 (gas) = 80 MW exactly. Gas turbines are marginal: £4/MWh.",
        fr: "Non : 5 (éolien) + 50 (nucléaire) + 25 (gaz) = 80 MW pile. Les turbines gaz sont marginales : £4/MWh.",
      },
    },
    {
      q: {
        en: "Gas sets the price at £4/MWh. How much does nuclear earn above its running cost on each MWh?",
        fr: "Le gaz fixe le prix à £4/MWh. Combien le nucléaire gagne-t-il au-dessus de son coût de fonctionnement, par MWh ?",
      },
      a: {
        en: "£4 − £2 = £2/MWh. That's its inframarginal rent, which goes towards paying back its (very high) CAPEX.",
        fr: "£4 − £2 = £2/MWh. C'est son inframarginal rent, qui sert à rembourser son CAPEX (très élevé).",
      },
    },
  ],
};
