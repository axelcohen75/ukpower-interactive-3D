/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, RealWorld } from "../components/blocks";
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

        <h2>Exemple à 14:00</h2>
        <ul>
          <li>
            Demande = <b>50 MW</b> (soit 50 MWh à fournir entre 14h et 15h).
          </li>
          <li>
            Journée venteuse : l'éolien tourne à pleine capacité, <b>20 MW</b>.
          </li>
          <li>
            Les <b>30 MW</b> restants sont couverts par le nucléaire (capacité 50 MW).
          </li>
          <li>Le gaz n'est pas appelé : son SRMC est plus élevé, et le merit order appelle d'abord le moins cher.</li>
        </ul>

        <h2>Le test du « MWh de plus »</h2>
        <p>
          Le prix se définit par une question : <i>combien coûterait un MWh supplémentaire, maintenant ?</i> Pour le
          produire, il faudrait demander au nucléaire de monter d'1 MW pendant une heure, ce qui coûte <b>£2</b>. Le prix
          à 14:00 est donc de <b>£2/MWh</b>, et c'est <b>le nucléaire qui fixe le prix</b> : c'est lui qui absorbe la
          dernière variation de demande.
        </p>

        <h2>Sur toute la journée</h2>
        <ul>
          <li>
            <b>Demande la plus basse</b> (la nuit) : l'éolien seul suffit, il fixe le prix (£1).
          </li>
          <li>
            <b>Journée</b> : le nucléaire est marginal (£2).
          </li>
          <li>
            <b>Pic du soir</b> : les turbines gaz deviennent marginales (£4). Un soir moins venteux, le peaker doit tourner
            et le prix grimpe à £6.
          </li>
          <li>
            Si même le peaker ne suffit pas, aucun prix ne « clear » dans ce modèle simple. Dans la réalité, c'est là
            qu'interviennent le scarcity pricing et le Balancing Mechanism (chapitres suivants).
          </li>
        </ul>
        <MeritOrderWidget />

        <h2>Pourquoi tout le monde touche le même prix</h2>
        <p>
          Dans un marché concurrentiel, une centrale qui demanderait plus que le prix marginal se ferait concurrencer
          par une autre ayant de la capacité libre, et personne ne produit en dessous de son coût. Le seul prix stable est
          donc celui de la centrale marginale, payé à <b>toutes</b> les centrales appelées (voir{" "}
          <i>Le mécanisme du prix marginal</i>).
        </p>
        <p>
          Conséquence importante : quand le gaz fixe le prix à £4, le nucléaire gagne £2/MWh au-dessus de son coût de
          fonctionnement. Cette marge (l'<b>inframarginal rent</b>) est ce qui permet aux centrales à faible SRMC de
          rembourser leur CAPEX.
        </p>
        <Real lang={lang} />

        <h2>Les simplifications assumées</h2>
        <ul>
          <li>Une vraie centrale nucléaire ne passe pas instantanément de 0 à 100 %.</li>
          <li>La production éolienne dépend de la météo (et s'il n'y a pas de vent ?).</li>
          <li>Le stockage (batteries) n'est pas pris en compte.</li>
          <li>
            Les vrais marchés ont bien plus de centrales et de complexité, mais la logique de fond (merit order + prix
            marginal) est la même sur le marché de gros GB et ailleurs.
          </li>
        </ul>
        <Facts lang={lang} />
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

      <h2>Example at 14:00</h2>
      <ul>
        <li>
          Demand = <b>50 MW</b> (i.e. 50 MWh needed between 2 and 3pm).
        </li>
        <li>
          It's a windy day, so wind runs at full capacity: <b>20 MW</b>.
        </li>
        <li>
          The remaining <b>30 MW</b> is covered by nuclear (capacity 50 MW).
        </li>
        <li>Gas isn't needed: it has a higher SRMC, and the merit order dispatches cheaper generation first.</li>
      </ul>

      <h2>The one-extra-MWh test</h2>
      <p>
        The price is defined by one question: <i>what would one more MWh cost, right now?</i> Producing it would mean
        asking nuclear to ramp up by 1 MW for an hour, which costs <b>£2</b>. So the price at 14:00 is <b>£2/MWh</b>, and{" "}
        <b>nuclear sets the price</b>: it's the unit absorbing the last change in demand.
      </p>

      <h2>Across the full day</h2>
      <ul>
        <li>
          <b>Lowest demand</b> (overnight): wind alone can cover it, so wind sets the price (£1).
        </li>
        <li>
          <b>Daytime</b>: nuclear is marginal (£2).
        </li>
        <li>
          <b>Evening peak</b>: gas turbines become marginal (£4). On a less windy evening the peaker must run, and the
          price spikes to £6.
        </li>
        <li>
          If even the peaker isn't enough, no price clears in this simple model. In reality that's where scarcity pricing
          and the Balancing Mechanism come in (later chapters).
        </li>
      </ul>
      <MeritOrderWidget />

      <h2>Why everyone gets the same price</h2>
      <p>
        In a competitive market, a plant asking more than the marginal price gets undercut by one with spare capacity,
        and nobody produces below cost. The only stable price is the marginal plant's cost, paid to <b>every</b> plant
        that runs (see <i>Marginal pricing mechanism</i>).
      </p>
      <p>
        An important consequence: when gas sets the price at £4, nuclear earns £2/MWh above its running cost. That margin,
        the <b>inframarginal rent</b>, is how low-SRMC plants pay back their CAPEX.
      </p>
      <Real lang={lang} />

      <h2>Simplifications acknowledged</h2>
      <ul>
        <li>Real nuclear plants can't ramp instantly from 0 to 100%.</li>
        <li>Wind output depends on the weather (what if it's not windy?).</li>
        <li>Battery storage isn't factored into this model.</li>
        <li>
          Real markets have far more generators and far more complexity, but the underlying logic (merit order + marginal
          pricing) is the same as in the real GB wholesale market.
        </li>
      </ul>
      <Facts lang={lang} />
    </>
  );
}

export const settingThePrice: NotionContent = {
  slug: "setting-the-price",
  minutes: 7,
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
