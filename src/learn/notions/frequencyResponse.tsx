/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, Warning, type SourceLink } from "../components/blocks";
import { DcCurveWidget } from "../widgets/DcCurveWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "NESO, Frequency response services (overview table)", url: "https://www.neso.energy/industry-information/balancing-services/frequency-response-services" },
  { label: "NESO, Dynamic Services (DC/DM/DR): technical requirements", url: "https://www.neso.energy/industry-information/balancing-services/frequency-response-services/dynamic-services-dcdmdr" },
  { label: "National Grid ESO, Dynamic Containment product design, Jan. 2020 (PDF)", url: "https://www.neso.energy/document/165141/download" },
  { label: "National Grid ESO, Dynamic Containment testing guidelines, Aug. 2020 (PDF)", url: "https://www.neso.energy/document/175301/download" },
  { label: "NESO, Dynamic Containment: what is it, and why do we need it?, Oct. 2020", url: "https://www.neso.energy/news/dynamic-containment-what-it-and-why-do-we-need-it" },
  { label: "National Grid ESO, Technical report on the events of 9 August 2019", url: "https://www.neso.energy/document/152346/download" },
  { label: "Modo Energy, Inertia (and rate of change of frequency): an introduction, July 2022", url: "https://modoenergy.com/research/system-inertia-grid-frequency-rocof-explainer" },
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

const SERVICES: Cell[][] = [
  [["Dynamic Containment (DC)", "Dynamic Containment (DC)"], ["Post-fault", "Post-fault"], ["0.5 s / 1 s", "0,5 s / 1 s"], ["15 min", "15 min"], ["Catch a large trip and keep frequency inside ±0.5 Hz", "Rattraper un gros décrochage et garder la fréquence dans ±0.5 Hz"]],
  [["Dynamic Moderation (DM)", "Dynamic Moderation (DM)"], ["Pre-fault", "Pre-fault"], ["0.5 s / 1 s", "0,5 s / 1 s"], ["30 min", "30 min"], ["Fast correction during particularly volatile periods", "Correction rapide pendant les périodes particulièrement volatiles"]],
  [["Dynamic Regulation (DR)", "Dynamic Regulation (DR)"], ["Pre-fault", "Pre-fault"], ["2 s / 10 s", "2 s / 10 s"], ["60 min", "60 min"], ["The slow staple: nudge frequency back to 50 Hz all day", "Le service de fond : ramener la fréquence vers 50 Hz toute la journée"]],
  [["Static FFR", "Static FFR"], ["Post-fault, Low only", "Post-fault, Low seulement"], ["30 s", "30 s"], ["30 min", "30 min"], ["Switches on at a set frequency rather than following it", "S'enclenche à une fréquence fixée au lieu de la suivre"]],
  [["Mandatory Frequency Response", "Mandatory Frequency Response"], ["Both", "Les deux"], ["10 to 30 s", "10 à 30 s"], ["30 min (Low)", "30 min (Low)"], ["Grid Code obligation of large generators; reform under study", "Obligation du Grid Code des grosses centrales ; réforme à l'étude"]],
];

const ENERGY: Cell[][] = [
  [["DC", "DC"], ["15 min", "15 min"], ["12.5 MWh", "12,5 MWh"], ["25 MWh", "25 MWh"]],
  [["DM", "DM"], ["30 min", "30 min"], ["25 MWh", "25 MWh"], ["50 MWh", "50 MWh"]],
  [["DR", "DR"], ["60 min", "60 min"], ["50 MWh", "50 MWh"], ["100 MWh", "100 MWh"]],
];

function Body({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            La <NL slug="frequency">fréquence</NL> est le thermomètre de l'équilibre : elle baisse quand la production manque,
            monte quand elle déborde. La frequency response regroupe les services qui corrigent ces écarts <b>automatiquement</b>,
            en quelques secondes, sans attendre d'instruction de NESO. L'actif mesure lui-même la fréquence et ajuste sa
            puissance selon une courbe fixée par contrat. Aujourd'hui, le cœur du système est un trio de services dynamiques :
            DC, DM et DR.
          </>
        ) : (
          <>
            <NL slug="frequency">Frequency</NL> is the thermometer of balance: it falls when generation is short and rises when it
            overflows. Frequency response groups the services that correct these deviations <b>automatically</b>, within seconds,
            without waiting for an instruction from NESO. The asset measures frequency itself and adjusts its output along a
            contractual curve. Today the core is a trio of dynamic services: DC, DM and DR.
          </>
        )}
      </p>
      <Analogy>
        <p>
          {fr
            ? "Pense aux aides à la conduite d'une voiture. La Dynamic Regulation est le régulateur de vitesse : il corrige en douceur, en permanence. La Dynamic Moderation est l'assistant de maintien de voie : plus vif, utile quand la route devient agitée. La Dynamic Containment est l'airbag : il ne fait rien pendant 99 % du trajet, mais se déclenche en une fraction de seconde au moment du choc."
            : "Think of a car's driving aids. Dynamic Regulation is cruise control: it corrects gently, all the time. Dynamic Moderation is lane-keeping assist: sharper, useful when the road gets rough. Dynamic Containment is the airbag: it does nothing for 99% of the trip, but fires within a fraction of a second at the moment of impact."}
        </p>
      </Analogy>

      <h2>{fr ? "Les services, côte à côte" : "The services, side by side"}</h2>
      <Table
        lang={lang}
        head={[
          ["Service", "Service"],
          ["Type", "Type"],
          ["Start / full delivery", "Démarrage / pleine puissance"],
          ["Duration", "Durée"],
          ["Job", "Rôle"],
        ]}
        rows={SERVICES}
      />
      <p>
        {fr ? (
          <>
            Chaque service dynamique existe en deux sens, vendus séparément. <b>Low</b> répond à une fréquence basse en
            ajoutant de la puissance (une batterie décharge, un site industriel réduit sa consommation). <b>High</b> répond à
            une fréquence haute en en retirant (une batterie charge). On parle donc de DCL, DCH, DML, DMH, DRL et DRH. DC, DM
            et DR sont achetés chaque jour pour le lendemain, par blocs EFA de 4 heures, dans{" "}
            <NL slug="reverse-auction">l'enchère inversée de NESO</NL>.
          </>
        ) : (
          <>
            Each dynamic service comes in two directions, sold separately. <b>Low</b> responds to low frequency by adding power
            (a battery discharges, an industrial site cuts consumption). <b>High</b> responds to high frequency by removing it (a
            battery charges). Hence DCL, DCH, DML, DMH, DRL and DRH. DC, DM and DR are bought every day for the next day, by
            4-hour EFA blocks, in <NL slug="reverse-auction">NESO's reverse auction</NL>.
          </>
        )}
      </p>

      <h2>{fr ? "La courbe de réponse de la DC" : "The DC response curve"}</h2>
      <p>
        {fr
          ? "Dynamic veut dire proportionnel : l'actif ne s'allume pas d'un coup, il suit la fréquence. Pour la DC, NESO a fixé une courbe en trois morceaux : rien dans une petite zone morte autour de 50 Hz, presque rien jusqu'à ±0.2 Hz (au plus 5 % du contrat), puis une montée raide jusqu'à 100 % à ±0.5 Hz."
          : "Dynamic means proportional: the asset doesn't switch on all at once, it follows frequency. For DC, NESO set a three-part curve: nothing in a small deadband around 50 Hz, almost nothing up to ±0.2 Hz (at most 5% of the contract), then a steep climb to 100% at ±0.5 Hz."}
      </p>
      <DcCurveWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              La DC est une <b>assurance</b> : elle est payée pour rester prête et ne livre vraiment qu'après un incident, quand
              la fréquence sort de ±0.2 Hz. DM et DR, eux, travaillent <b>toute la journée</b> dans la bande normale. Pour une
              batterie, cela change tout : la DC use peu les cellules, DM et DR font tourner beaucoup plus d'énergie.
            </>
          ) : (
            <>
              DC is <b>insurance</b>: it's paid to stay ready and only really delivers after an incident, once frequency leaves
              ±0.2 Hz. DM and DR work <b>all day</b> inside the normal band. For a battery, that changes everything: DC barely
              wears the cells, DM and DR cycle far more energy.
            </>
          )}
        </p>
      </KeyIdea>

      <h2>{fr ? "Ce que ça implique pour une batterie" : "What it means for a battery"}</h2>
      <p>
        {fr
          ? "La durée de chaque service fixe l'énergie à garder disponible. Pour tenir 50 MW pendant toute la durée, en simplifiant (sans pertes ni marge de sécurité) :"
          : "Each service's duration sets the energy to keep available. To hold 50 MW for the full duration, simplified (no losses or safety margin):"}
      </p>
      <Table
        lang={lang}
        head={[
          ["50 MW of…", "50 MW de…"],
          ["Duration", "Durée"],
          ["Energy per direction", "Énergie par sens"],
          ["Low + High together", "Low + High ensemble"],
        ]}
        rows={ENERGY}
      />
      <ul>
        <li>
          {fr
            ? "Une batterie de 50 MW / 100 MWh (deux heures) peut tenir 50 MW de DR dans les deux sens, mais il ne lui reste alors aucune marge pour autre chose."
            : "A 50 MW / 100 MWh (two-hour) battery can hold 50 MW of DR both ways, but then has no room left for anything else."}
        </li>
        <li>
          {fr
            ? "La même batterie en DC n'immobilise que 25 MWh sur 100 : le reste du stock peut servir à l'arbitrage, à condition de toujours rester dans la bonne plage de charge."
            : "The same battery in DC only ties up 25 MWh out of 100: the rest of the stock can serve arbitrage, as long as it always stays within the right charge range."}
        </li>
        <li>
          {fr
            ? "Un service pre-fault vide ou remplit la batterie au fil de la journée. L'opérateur doit la recentrer, en achetant ou vendant de l'énergie sur le marché, pour pouvoir continuer à livrer."
            : "A pre-fault service drains or fills the battery through the day. The operator must re-centre it, by buying or selling energy on the market, to keep delivering."}
        </li>
      </ul>
      <Warning title={fr ? "Suivre la courbe, pas à peu près" : "Follow the curve, not roughly"}>
        <p>
          {fr
            ? "NESO mesure la réponse de chaque unité, seconde par seconde, et la compare à la courbe contractuelle. Une unité qui répond trop tard, trop peu ou trop fort voit son paiement réduit. Avant d'être admise, chaque unité passe des tests : les guidelines de la DC prévoient par exemple un saut de fréquence simulé de ±0.6 Hz pendant 15 minutes."
            : "NESO measures each unit's response second by second and compares it with the contractual curve. A unit that responds too late, too little or too much has its payment cut. Before being accepted, each unit is tested: the DC guidelines include, for example, a simulated ±0.6 Hz frequency step held for 15 minutes."}
        </p>
      </Warning>

      <h2>{fr ? "Pourquoi la DC est née" : "Why DC was created"}</h2>
      <p>
        {fr ? (
          <>
            Moins il y a de machines tournantes sur le réseau, moins il y a d'<b>inertie</b>, et plus la fréquence chute vite
            après un décrochage. La réponse obligatoire des centrales met 10 à 30 secondes à arriver : trop lent quand la chute
            s'accélère. NESO a lancé la DC en octobre 2020, une réponse post-fault qui démarre « en moins d'une seconde ». Selon les analyses de Modo Energy, le
            besoin de DC Low est d'ailleurs plus élevé aux heures où l'inertie du système est basse.
          </>
        ) : (
          <>
            The fewer spinning machines on the grid, the less <b>inertia</b>, and the faster frequency falls after a trip. Mandatory response from plants takes 10 to 30 seconds to arrive: too slow when the fall speeds up. NESO
            launched DC in October 2020, a post-fault response that kicks in "in under a second". According to Modo Energy's analysis, the need for DC Low is indeed higher at times
            when system inertia is low.
          </>
        )}
      </p>
      <RealWorld title={fr ? "Le 9 août 2019, ce que NESO avait en réserve" : "9 August 2019, what NESO held in hand"}>
        <p>
          {fr
            ? "Ce jour-là, pour couvrir une perte de 1 000 MW, NESO détenait 1 022 MW de réponse primaire : 284 MW de réponse obligatoire des centrales, 259 MW de Firm Frequency Response dynamique, 227 MW d'Enhanced Frequency Response (un service rapide déjà fourni par des batteries), 200 MW via les interconnexions et quelques dizaines de MW de services statiques. La perte réelle a dépassé ce volume, et le réseau a dû délester. Ces anciens produits ont depuis été remplacés par le trio DC, DM et DR."
            : "That day, to cover a 1,000 MW loss, NESO held 1,022 MW of primary response: 284 MW of mandatory response from plants, 259 MW of dynamic Firm Frequency Response, 227 MW of Enhanced Frequency Response (a fast service already provided by batteries), 200 MW through interconnectors and a few tens of MW of static services. The actual loss exceeded that volume, and the grid had to shed demand. These older products have since been replaced by the DC, DM and DR trio."}
        </p>
      </RealWorld>
      <Related slug="ancillary-services">
        {fr
          ? "Où se place la frequency response parmi les autres services (réserve, tension, stabilité, restauration)."
          : "Where frequency response sits among the other services (reserve, voltage, stability, restoration)."}
      </Related>
      <Related slug="reverse-auction">
        {fr ? "Comment ces MW sont achetés et à quel prix." : "How these MW are bought, and at what price."}
      </Related>
      <Fact title={fr ? "Pourquoi une zone morte de ±0.015 Hz ?" : "Why a ±0.015 Hz deadband?"}>
        <p>
          {fr
            ? "La fréquence n'est jamais parfaitement à 50 Hz : elle frémit en permanence de quelques millièmes de hertz. Sans zone morte, une batterie en DC passerait son temps à charger et décharger pour rien. La zone morte de ±0.015 Hz est fixée dans les règles européennes d'exploitation du réseau (SOGL), reprises par NESO."
            : "Frequency is never exactly 50 Hz: it constantly flickers by a few thousandths of a hertz. Without a deadband, a battery in DC would spend its time charging and discharging for nothing. The ±0.015 Hz deadband comes from the European system operation rules (SOGL), taken up by NESO."}
        </p>
      </Fact>
      <Fact title={fr ? "Le premier besoin : 500 MW" : "The first need: 500 MW"}>
        <p>
          {fr
            ? "Au lancement, NESO prévoyait d'acheter 500 MW de DC Low, puis d'aller vers 1 GW et d'ajouter la DC High l'année suivante."
            : "At launch, NESO planned to buy 500 MW of DC Low, then move towards 1 GW and add DC High the following year."}
        </p>
      </Fact>
      <Sources items={SOURCES} />
    </>
  );
}

export const frequencyResponse: NotionContent = {
  slug: "frequency-response",
  minutes: 11,
  lede: {
    en: "Assets that read frequency themselves and react within a second, along a contractual curve: DR corrects all day, DM handles volatile periods, DC catches the big trips.",
    fr: "Des actifs qui lisent eux-mêmes la fréquence et réagissent en une seconde, selon une courbe contractuelle : DR corrige toute la journée, DM gère les périodes agitées, DC rattrape les gros décrochages.",
  },
  prereqs: ["frequency", "ancillary-services"],
  Body,
  pitfalls: [
    {
      myth: { en: "NESO calls batteries when frequency drops.", fr: "NESO appelle les batteries quand la fréquence baisse." },
      truth: {
        en: "Nobody calls: the asset measures frequency itself and responds automatically along its contractual curve.",
        fr: "Personne n'appelle : l'actif mesure lui-même la fréquence et répond automatiquement selon sa courbe contractuelle.",
      },
    },
    {
      myth: { en: "DC means the battery discharges a lot.", fr: "La DC fait beaucoup décharger la batterie." },
      truth: {
        en: "Inside ±0.2 Hz, DC delivers at most 5% of its contract. It mostly sits ready; DM and DR are the ones that cycle.",
        fr: "Dans ±0.2 Hz, la DC livre au plus 5 % de son contrat. Elle attend surtout ; ce sont DM et DR qui font cycler.",
      },
    },
    {
      myth: { en: "Low and High are the same contract.", fr: "Low et High sont le même contrat." },
      truth: {
        en: "They are separate products: Low exports when frequency falls, High imports when it rises, each cleared at its own price.",
        fr: "Ce sont deux produits séparés : Low exporte quand la fréquence baisse, High importe quand elle monte, chacun avec son propre prix.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "Frequency is 49.65 Hz. What share of its DC Low contract does a unit deliver?", fr: "La fréquence est à 49.65 Hz. Quelle part de son contrat DC Low une unité livre-t-elle ?" },
      a: {
        en: "Deviation 0.35 Hz, halfway between the knee point (0.2 Hz, 5%) and full delivery (0.5 Hz, 100%): 5% + 0.5 × 95% = 52.5%.",
        fr: "Écart de 0,35 Hz, à mi-chemin entre le knee point (0,2 Hz, 5 %) et la pleine puissance (0,5 Hz, 100 %) : 5 % + 0,5 × 95 % = 52,5 %.",
      },
    },
    {
      q: { en: "How much energy must a battery keep to hold 40 MW of DC Low?", fr: "Quelle énergie une batterie doit-elle garder pour tenir 40 MW de DC Low ?" },
      a: { en: "40 MW × 15 min = 10 MWh stored, ready to discharge.", fr: "40 MW × 15 min = 10 MWh en stock, prêts à être déchargés." },
    },
    {
      q: { en: "Which service is post-fault, and what does that mean?", fr: "Quel service est post-fault, et qu'est-ce que ça veut dire ?" },
      a: {
        en: "DC: it barely acts in normal conditions and delivers strongly only once frequency leaves the ±0.2 Hz operational band after an incident.",
        fr: "La DC : elle agit à peine en temps normal et ne livre fortement qu'une fois la fréquence sortie de la bande opérationnelle ±0.2 Hz après un incident.",
      },
    },
  ],
};
