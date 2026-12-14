/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { KeyIdea, NL, Related, Sources, type SourceLink } from "../components/blocks";
import { ConverterWidget } from "../widgets/ConverterWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "Power 101: Glossary", url: "https://power101.morgandowney.com/glossary" },
  { label: "Elexon: The Electricity Trading Arrangements, A Beginner's Guide", url: "https://bscdocs.elexon.co.uk/bsc-module/guidance-notes/the-electricity-trading-arrangements-a-beginners-guide" },
  { label: "HMRC, Excise Notice CCL16 (gas rates per kWh)", url: "https://www.gov.uk/government/publications/excise-notice-ccl16-a-guide-to-carbon-price-floor/excise-notice-ccl16-a-guide-to-carbon-price-floor" },
];

type Row = [unit: string, measures: string, definition: string, metaphor: string];

const ROWS: { en: Row[]; fr: Row[] } = {
  en: [
    ["MW / GW", "Power: demand or output at a single point in time", "How much electricity is being used or produced at a given instant (1 GW = 1,000 MW)", "A photo: a snapshot of the system at one precise moment"],
    ["MWh / TWh", "Energy: cumulative consumption over a period", "The total electricity used over a given timeframe (1 TWh = 1 million MWh)", "A video: all the photos accumulated over the period"],
    ["kV", "Voltage", "The \"pressure\" pushing electricity through cables; the longer the distance, the higher the voltage needed to move power efficiently", "The pressure in a water pipe: the longer the journey, the harder you push"],
    ["Hz", "Grid frequency", "The rhythm at which alternating current oscillates; in GB the target is 50 Hz, stable when supply = demand", "The system's heartbeat: too fast or too slow becomes dangerous"],
    ["MVAr", "Reactive power", "Energy that sloshes around the network without doing useful work, an unavoidable by-product of AC", "The foam on a pint of beer: takes up room, does nothing useful on its own, but still has to be managed"],
    ["£/MWh", "The price of electricity", "The price paid per MWh delivered, on the wholesale market and in balancing (the Capacity Market instead pays in £/kW/year)", "The price per litre at the pump: what you pay for each unit"],
  ],
  fr: [
    ["MW / GW", "La puissance : demande ou production à un instant T", "Quantité d'électricité utilisée ou produite à un instant donné (1 GW = 1 000 MW)", "Une photo : l'état du système à un instant précis"],
    ["MWh / TWh", "L'énergie : la consommation cumulée sur une période", "Quantité totale d'électricité utilisée sur une durée donnée (1 TWh = 1 million de MWh)", "Une vidéo : toutes les photos accumulées sur la période"],
    ["kV", "La tension", "La « pression » qui pousse l'électricité dans les câbles ; plus la distance est grande, plus il faut de tension pour transporter efficacement", "La pression dans un tuyau d'eau : plus le trajet est long, plus il faut pousser fort"],
    ["Hz", "La fréquence du réseau", "Le rythme auquel le courant alternatif oscille ; en GB, la cible est 50 Hz, stable quand offre = demande", "Le rythme cardiaque du système : trop vite ou trop lent, ça devient dangereux"],
    ["MVAr", "La puissance réactive", "L'énergie qui fait des allers-retours dans le réseau sans produire de travail utile, sous-produit inévitable de l'AC", "La mousse sur une pinte : prend de la place, ne sert à rien seule, mais il faut quand même la gérer"],
    ["£/MWh", "Le prix de l'électricité", "Le prix payé par MWh livré, sur le marché de gros et en balancing (le Capacity Market paie lui en £/kW/an)", "Le prix au litre à la pompe : ce que tu paies pour chaque unité"],
  ],
};

function UnitsTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <div className="lr-table-wrap">
      <table className="lr-table lr-table-dense">
        <thead>
          <tr>
            <th>{fr ? "Unité" : "Unit"}</th>
            <th>{fr ? "Ça mesure quoi" : "Measures"}</th>
            <th>{fr ? "Définition" : "Definition"}</th>
            <th>{fr ? "Métaphore" : "Metaphor"}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS[lang].map((r) => (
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

function Simple({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>Six unités couvrent l'essentiel de ce que tu verras sur un desk power. Chacune répond à une question différente.</p>
        <UnitsTable lang={lang} />
        <KeyIdea>
          MW = une photo, MWh = une vidéo. Presque toutes les erreurs d'unités sur un desk viennent de la confusion entre
          les deux.
        </KeyIdea>
        <ConverterWidget />
      </>
    );
  }
  return (
    <>
      <p>Six units cover most of what you'll see on a power desk. Each one answers a different question.</p>
      <UnitsTable lang={lang} />
      <KeyIdea>
        MW = a photo, MWh = a video. Almost every unit mistake on a desk comes from mixing the two up.
      </KeyIdea>
      <ConverterWidget />
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>Le tableau de référence, puis chaque unité avec l'endroit où elle compte vraiment.</p>
        <UnitsTable lang={lang} />
        <ConverterWidget />

        <h2>MW et MWh : position et livraison</h2>
        <p>
          La demande, la capacité d'une centrale ou la taille d'un trade s'expriment en MW ; ce qui est livré, mesuré et
          réglé s'exprime en MWh. Attention à la granularité GB : une Settlement Period dure une demi-heure, donc{" "}
          <b>100 MW sur une SP = 50 MWh</b>, pas 100.
        </p>
        <Related slug="how-big-is-a-megawatt">
          L'échelle complète, du watt au térawatt, avec des repères concrets et le passage de la capacité à la production.
        </Related>
        <Related slug="efa-day">
          C'est en MWh par SP que chaque trade est notifié et réglé, et c'est là que les jours de changement d'heure
          changent les volumes.
        </Related>

        <h2>kV : la tension</h2>
        <p>
          Elle n'apparaît pas dans les prix, mais elle structure le réseau : 400 et 275 kV pour le transport, 33 et 11 kV
          pour la distribution, 230 V à la prise. Plus la tension est haute, moins on perd en chemin (voir{" "}
          <NL slug="physics">la physique qui façonne le marché</NL>).
        </p>

        <h2>Hz : la fréquence</h2>
        <p>
          La cible est 50 Hz. C'est l'indicateur instantané de l'équilibre offre-demande : elle baisse quand l'offre manque,
          monte quand elle est en trop.
        </p>
        <Related slug="frequency">
          Les plages tolérées, ce qui se passe quand on en sort, et comment NESO la ramène à 50 Hz.
        </Related>

        <h2>MVAr : la puissance réactive</h2>
        <p>
          Elle ne se vend pas sur le marché de gros, mais NESO la paie pour tenir la tension localement. C'est la mousse de
          la pinte : inutile seule, mais à gérer (voir <NL slug="physics">la physique</NL> et son widget de déphasage).
        </p>
        <Related slug="ancillary-services">La réactive est l'un des services que NESO achète pour faire tourner le réseau.</Related>

        <h2>£/MWh, et ses cousins</h2>
        <ul>
          <li>
            <b>£/MWh</b> : le prix de gros et du balancing. Le pétrole a son $/baril, l'électricité son £/MWh.
          </li>
          <li>
            <b>p/kWh</b> : l'unité de la facture d'un foyer. On passe de l'un à l'autre en divisant par 10 (£85/MWh =
            8,5 p/kWh).
          </li>
          <li>
            <b>£/kW/an</b> : la rémunération de la capacité, payée pour être disponible et non pour produire.
          </li>
          <li>
            <b>p/therm</b> : le prix du gaz NBP. 1 therm = 29,3071 kWh, donc 90 p/therm ≈ £30,7 par MWh de gaz. C'est le
            point de départ du coût d'une centrale gaz (voir{" "}
            <NL slug="setting-the-price">comment se fixe le prix</NL>).
          </li>
        </ul>
        <Related slug="capacity-market">
          Pourquoi une partie de la rémunération se compte en £/kW/an plutôt qu'en £/MWh.
        </Related>
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <p>The reference table, then each unit with where it really matters.</p>
      <UnitsTable lang={lang} />
      <ConverterWidget />

      <h2>MW and MWh: position and delivery</h2>
      <p>
        Demand, a plant's capacity and the size of a trade are in MW; what's delivered, metered and settled is in MWh. Mind
        GB's granularity: a Settlement Period lasts half an hour, so <b>100 MW over one SP = 50 MWh</b>, not 100.
      </p>
      <Related slug="how-big-is-a-megawatt">
        The full scale, from the watt to the terawatt, with concrete anchors and the step from capacity to output.
      </Related>
      <Related slug="efa-day">
        Every trade is notified and settled in MWh per SP, and that's where clock-change days change the volumes.
      </Related>

      <h2>kV: voltage</h2>
      <p>
        It doesn't show up in prices, but it shapes the network: 400 and 275 kV for transmission, 33 and 11 kV for
        distribution, 230 V at the socket. The higher the voltage, the less is lost on the way (see{" "}
        <NL slug="physics">the physics that shapes the market</NL>).
      </p>

      <h2>Hz: frequency</h2>
      <p>
        The target is 50 Hz. It's the real-time indicator of the supply-demand balance: it drops when supply is short and
        rises when there's too much.
      </p>
      <Related slug="frequency">The tolerated ranges, what happens outside them, and how NESO brings it back to 50 Hz.</Related>

      <h2>MVAr: reactive power</h2>
      <p>
        It isn't sold on the wholesale market, but NESO pays for it to hold voltage locally. It's the foam on the pint:
        useless on its own, but it has to be managed (see <NL slug="physics">the physics page</NL> and its phase-shift
        widget).
      </p>
      <Related slug="ancillary-services">Reactive power is one of the services NESO buys to run the grid.</Related>

      <h2>£/MWh, and its cousins</h2>
      <ul>
        <li>
          <b>£/MWh</b>: the wholesale and balancing price. Oil has its $/barrel, power its £/MWh.
        </li>
        <li>
          <b>p/kWh</b>: the unit on a household bill. Divide by 10 to go from one to the other (£85/MWh = 8.5 p/kWh).
        </li>
        <li>
          <b>£/kW/year</b>: payment for capacity, paid for being available rather than for producing.
        </li>
        <li>
          <b>p/therm</b>: the NBP gas price. 1 therm = 29.3071 kWh, so 90 p/therm ≈ £30.7 per MWh of gas. It's the starting
          point of a gas plant's cost (see <NL slug="setting-the-price">setting the electricity price</NL>).
        </li>
      </ul>
      <Related slug="capacity-market">Why part of the pay is counted in £/kW/year rather than £/MWh.</Related>
      <Sources items={SOURCES} />
    </>
  );
}

export const metricsRecap: NotionContent = {
  slug: "metrics-recap",
  minutes: 6,
  lede: {
    en: "Six units cover most of a power desk: MW for the instant, MWh for the quantity, kV for the network, Hz for the balance, MVAr for voltage, and £/MWh for the price.",
    fr: "Six unités couvrent l'essentiel d'un desk power : MW pour l'instant, MWh pour la quantité, kV pour le réseau, Hz pour l'équilibre, MVAr pour la tension, et £/MWh pour le prix.",
  },
  prereqs: ["how-big-is-a-megawatt"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“100 MW over one Settlement Period is 100 MWh.”", fr: "« 100 MW sur une Settlement Period, c'est 100 MWh. »" },
      truth: {
        en: "An SP lasts half an hour: 100 MW × 0.5 h = 50 MWh.",
        fr: "Une SP dure une demi-heure : 100 MW × 0,5 h = 50 MWh.",
      },
    },
    {
      myth: { en: "“£/MWh and p/kWh differ by a factor of 1,000.”", fr: "« £/MWh et p/kWh, c'est un facteur 1 000. »" },
      truth: {
        en: "A factor of 10: £1/MWh = 0.1 p/kWh (1,000 kWh in a MWh, 100 pence in a pound).",
        fr: "C'est un facteur 10 : £1/MWh = 0,1 p/kWh (1 000 kWh dans un MWh, 100 pence dans une livre).",
      },
    },
    {
      myth: { en: "“Capacity is paid in £/MWh like energy.”", fr: "« La capacité se paie en £/MWh comme l'énergie. »" },
      truth: {
        en: "Capacity is paid per kW of availability, per year. It rewards being there, not producing.",
        fr: "La capacité se paie par kW disponible, par an. Elle rémunère le fait d'être là, pas de produire.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "A 100 MW position over one Settlement Period: how many MWh?", fr: "Une position de 100 MW sur une Settlement Period : combien de MWh ?" },
      a: { en: "50 MWh (100 MW × 0.5 h).", fr: "50 MWh (100 MW × 0,5 h)." },
    },
    {
      q: { en: "£85/MWh in p/kWh?", fr: "£85/MWh en p/kWh ?" },
      a: { en: "8.5 p/kWh.", fr: "8,5 p/kWh." },
    },
    {
      q: { en: "Gas at 90 p/therm: how much per MWh of gas?", fr: "Gaz à 90 p/therm : combien par MWh de gaz ?" },
      a: {
        en: "90 p ÷ 29.3071 kWh ≈ 3.07 p/kWh ≈ £30.7/MWh.",
        fr: "90 p ÷ 29,3071 kWh ≈ 3,07 p/kWh ≈ £30,7/MWh.",
      },
    },
  ],
};
