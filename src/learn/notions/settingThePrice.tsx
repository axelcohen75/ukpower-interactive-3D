/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, KeyIdea } from "../components/blocks";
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

function Simple({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>
          L'électricité ne se stocke pas : à chaque instant, le système doit choisir quelles centrales tournent. Il le
          fait d'une façon très simple — <b>la moins chère d'abord</b>.
        </p>
        <Analogy>
          <p>
            Imagine que tu dois acheter exactement 50 kg de pommes, tout de suite. Les vendeurs font la queue, du moins
            cher au plus cher. Tu achètes au moins cher, puis au suivant, jusqu'à avoir tes 50 kg.
          </p>
          <p>
            Le vendeur qui te fournit le <b>dernier kilo</b> est celui dont le prix compte. Paie-le moins, il s'en va — et
            il te manque des pommes. Paie-le plus, et un vendeur moins cher viendra le concurrencer. Son prix devient donc{" "}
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
          est de <b>£2/MWh</b> — et l'éolien touche aussi £2, alors qu'il aurait accepté £1.
        </p>
        <MeritOrderWidget />
        <KeyIdea>
          Le prix n'est pas une moyenne des coûts. C'est le coût de la <b>dernière</b> centrale nécessaire — la centrale
          marginale. Quand la demande monte ou que le vent tombe, une centrale plus chère devient marginale et le prix
          saute d'une marche.
        </KeyIdea>
      </>
    );
  }
  return (
    <>
      <p>
        Electricity can't be stored, so at every moment the system has to choose which power plants run. It does it in a
        very simple way — <b>cheapest first</b>.
      </p>
      <Analogy>
        <p>
          Imagine you must buy exactly 50 kg of apples, right now. Sellers line up from cheapest to most expensive. You
          buy from the cheapest first, then the next one, until you have your 50 kg.
        </p>
        <p>
          The seller who sells you the <b>last kilo</b> is the one whose price matters. Pay them any less and they walk
          away — and you're short. Pay them more and someone cheaper would undercut them. So their price becomes{" "}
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
        isn't needed. The last unit called is nuclear, so the price is <b>£2/MWh</b> — and wind gets £2 too, even though
        it would have accepted £1.
      </p>
      <MeritOrderWidget />
      <KeyIdea>
        The price isn't an average of costs. It's the cost of the <b>last</b> plant needed — the marginal plant. When
        demand rises or the wind drops, a more expensive plant becomes marginal and the price jumps up a step.
      </KeyIdea>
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
            <b>Demande la plus basse</b> (la nuit) → l'éolien seul suffit → l'éolien fixe le prix (£1).
          </li>
          <li>
            <b>Journée</b> → le nucléaire est marginal (£2).
          </li>
          <li>
            <b>Pic du soir</b> → les turbines gaz deviennent marginales (£4). Un soir moins venteux, le peaker doit
            tourner et le prix grimpe à £6.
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
          par une autre ayant de la capacité libre ; et personne ne produit en dessous de son coût. Le seul prix stable
          est donc celui de la centrale marginale, payé à <b>toutes</b> les centrales appelées (c'est le{" "}
          <i>Marginal pricing mechanism</i>).
        </p>
        <p>
          Conséquence importante : quand le gaz fixe le prix à £4, le nucléaire gagne £2/MWh au-dessus de son coût de
          fonctionnement. Cette marge (l'<b>inframarginal rent</b>) est ce qui permet aux centrales à faible SRMC de
          rembourser leur CAPEX.
        </p>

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
        asking nuclear to ramp up by 1 MW for an hour, which costs <b>£2</b>. So the price at 14:00 is <b>£2/MWh</b>,
        and <b>nuclear sets the price</b>: it's the unit absorbing the last change in demand.
      </p>

      <h2>Across the full day</h2>
      <ul>
        <li>
          <b>Lowest demand</b> (overnight) → wind alone can cover it → wind sets the price (£1).
        </li>
        <li>
          <b>Daytime</b> → nuclear is marginal (£2).
        </li>
        <li>
          <b>Evening peak</b> → gas turbines become marginal (£4). On a less windy evening the peaker must run, and the
          price spikes to £6.
        </li>
        <li>
          If even the peaker isn't enough, no price clears in this simple model. In reality that's where scarcity
          pricing and the Balancing Mechanism come in (later chapters).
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
        An important consequence: when gas sets the price at £4, nuclear earns £2/MWh above its running cost. That
        margin — the <b>inframarginal rent</b> — is how low-SRMC plants pay back their CAPEX.
      </p>

      <h2>Simplifications acknowledged</h2>
      <ul>
        <li>Real nuclear plants can't ramp instantly from 0 to 100%.</li>
        <li>Wind output depends on the weather (what if it's not windy?).</li>
        <li>Battery storage isn't factored into this model.</li>
        <li>
          Real markets have far more generators and far more complexity, but the underlying logic (merit order +
          marginal pricing) is the same as in the real GB wholesale market.
        </li>
      </ul>
    </>
  );
}

export const settingThePrice: NotionContent = {
  slug: "setting-the-price",
  minutes: 6,
  lede: {
    en: "At any moment, the price of electricity is the running cost of the most expensive plant still needed to meet demand — and every plant that runs is paid that same price.",
    fr: "À chaque instant, le prix de l'électricité est le coût de fonctionnement de la centrale la plus chère encore nécessaire pour couvrir la demande — et toutes les centrales appelées touchent ce même prix.",
  },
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
        en: "Every plant that runs gets the clearing price. The gap between that price and its own SRMC is its margin — that's what pays back the CAPEX.",
        fr: "Toute centrale qui tourne touche le clearing price. L'écart entre ce prix et son propre SRMC est sa marge — c'est ce qui rembourse le CAPEX.",
      },
    },
    {
      myth: { en: "“More wind always makes power cheap.”", fr: "« Plus de vent rend toujours l'électricité moins chère. »" },
      truth: {
        en: "Wind lowers the price only when it pushes an expensive plant out of the stack. If gas is still needed at the margin, the price stays the gas price.",
        fr: "Le vent ne fait baisser le prix que s'il pousse une centrale chère hors du stack. Si le gaz reste nécessaire à la marge, le prix reste celui du gaz.",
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
        en: "Wind gives 20 MW, nuclear covers the other 40 MW (it has 50). Nuclear is marginal → £2/MWh.",
        fr: "L'éolien fournit 20 MW, le nucléaire couvre les 40 MW restants (il en a 50). Le nucléaire est marginal → £2/MWh.",
      },
    },
    {
      q: {
        en: "Demand is 80 MW but wind only gives 5 MW. Do we need the peaker?",
        fr: "La demande est de 80 MW mais l'éolien ne donne que 5 MW. A-t-on besoin du peaker ?",
      },
      a: {
        en: "No: 5 (wind) + 50 (nuclear) + 25 (gas) = 80 MW exactly. Gas turbines are marginal → £4/MWh.",
        fr: "Non : 5 (éolien) + 50 (nucléaire) + 25 (gaz) = 80 MW pile. Les turbines gaz sont marginales → £4/MWh.",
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
