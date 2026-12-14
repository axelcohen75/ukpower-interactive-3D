/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, type SourceLink } from "../components/blocks";
import { ScaleWidget } from "../widgets/ScaleWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "Power 101, ch. 1: Why Electricity Is Different (how big is a megawatt)", url: "https://power101.morgandowney.com/chapters/why-electricity-is-different" },
  { label: "Power 101, ch. 2: A Brief History of Electric Power (James Watt)", url: "https://power101.morgandowney.com/chapters/history-of-electric-power" },
  { label: "Wikipedia: Hinkley Point C nuclear power station", url: "https://en.wikipedia.org/wiki/Hinkley_Point_C_nuclear_power_station" },
  { label: "Wikipedia: Dogger Bank Wind Farm", url: "https://en.wikipedia.org/wiki/Dogger_Bank_Wind_Farm" },
  { label: "Wikipedia: Wide area synchronous grid (GB consumption, DUKES 2017)", url: "https://en.wikipedia.org/wiki/Wide_area_synchronous_grid" },
  { label: "Wikipedia: Horsepower", url: "https://en.wikipedia.org/wiki/Horsepower" },
];

function LadderTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = fr
    ? [
        ["Watt (W)", "Unité de base", "Un corps humain au repos dégage environ 100 W de chaleur ; une ampoule LED de lecture consomme environ 8 W."],
        ["Kilowatt (kW)", "1 000 W", "Une bouilloire : 1 à 3 kW. Un foyer américain moyen tire un peu plus d'1 kW en continu sur l'année."],
        ["Mégawatt (MW)", "1 000 kW", "Une éolienne de Dogger Bank (GE Haliade-X) : 13 MW. 1 MW qui tourne un an alimente environ 800 foyers américains."],
        ["Gigawatt (GW)", "1 000 MW", "Un gros réacteur nucléaire. Hinkley Point C, avec ses deux réacteurs EPR : 3,2 GW."],
        ["Térawatt (TW)", "1 000 GW", "Toutes les centrales des États-Unis réunies : environ 1,3 TW. Le réseau synchrone d'Europe continentale : environ 1,25 TW installés."],
      ]
    : [
        ["Watt (W)", "Base unit", "A resting human body gives off about 100 W of heat; an LED reading bulb draws about 8 W."],
        ["Kilowatt (kW)", "1,000 W", "A kettle: 1–3 kW. An average US home draws just over 1 kW continuously across the year."],
        ["Megawatt (MW)", "1,000 kW", "One Dogger Bank turbine (GE Haliade-X): 13 MW. 1 MW running for a year covers about 800 US homes."],
        ["Gigawatt (GW)", "1,000 MW", "One big nuclear reactor. Hinkley Point C, with its two EPR reactors: 3.2 GW."],
        ["Terawatt (TW)", "1,000 GW", "Every power station in the US combined: about 1.3 TW. The Continental European synchronous grid: about 1.25 TW installed."],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table lr-table-dense">
        <thead>
          <tr>
            <th>{fr ? "Unité" : "Unit"}</th>
            <th>{fr ? "Vaut" : "Equals"}</th>
            <th>{fr ? "Repère" : "Anchor"}</th>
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

function Real({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <RealWorld title="Hinkley Point C : 3,2 GW, mais combien de TWh ?">
        <p>
          Hinkley Point C, dans le Somerset, aura deux réacteurs EPR pour un total de <b>3 200 MW</b>. En 2026, la mise
          en service de la tranche 1 est prévue pour 2030.
        </p>
        <p>
          S'il tournait à 100 % toute l'année : 3,2 GW × 8 760 h ≈ <b>28 TWh</b>, soit environ 8 % de la consommation
          britannique de 2017 (336 TWh). En réalité, une centrale s'arrête pour maintenance et rechargement : elle
          produira moins. La puissance dit la taille de la machine ; l'énergie dit ce qu'elle a vraiment fait.
        </p>
      </RealWorld>
    );
  }
  return (
    <RealWorld title="Hinkley Point C: 3.2 GW, but how many TWh?">
      <p>
        Hinkley Point C, in Somerset, will have two EPR reactors totalling <b>3,200 MW</b>. As of 2026, Unit 1 is
        projected to come online in 2030.
      </p>
      <p>
        If it ran at 100% all year: 3.2 GW × 8,760 h ≈ <b>28 TWh</b>, around 8% of GB's 2017 consumption (336 TWh). In
        reality a plant stops for maintenance and refuelling, so it will produce less. Power tells you the size of the
        machine; energy tells you what it actually did.
      </p>
    </RealWorld>
  );
}

function Facts({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Fact title={fr ? "D'où viennent les unités" : "Where the units come from"}>
        <p>
          {fr
            ? "Le watt porte le nom de James Watt, l'homme de la machine à vapeur : son condenseur séparé a réduit la consommation de combustible d'environ trois quarts, selon Power 101. Watt a aussi inventé le cheval-vapeur comme argument commercial, pour comparer une machine au nombre de chevaux qu'elle remplaçait. 1 cheval-vapeur mécanique ≈ 745,7 W, donc 1 kW ≈ 1,34 ch."
            : "The watt is named after James Watt, of steam-engine fame: his separate condenser cut fuel use by around three quarters, according to Power 101. Watt also invented the horsepower as a sales tool, so buyers could compare an engine with the horses it replaced. 1 mechanical horsepower ≈ 745.7 W, so 1 kW ≈ 1.34 hp."}
        </p>
      </Fact>
      <Fact title={fr ? "Giga, « jiga », et Retour vers le futur" : "Giga, \"jiga\", and Back to the Future"}>
        <p>
          {fr
            ? "Le préfixe giga n'est entré dans le Système international qu'au début des années 1960. Le gigawatt doit sa célébrité à Retour vers le futur et ses « 1,21 gigawatts », prononcés « jigowatts » à l'écran. Les deux prononciations s'entendent sur les desks ; l'orthographe reste toujours giga."
            : "The giga prefix only entered the International System of Units in the early 1960s. The gigawatt owes its fame to Back to the Future's \"1.21 gigawatts\", pronounced \"jigowatts\" on screen. Both pronunciations are heard on desks; the spelling is always giga."}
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
          Un <b>watt</b> est un débit : à quelle vitesse l'énergie circule, maintenant. Un <b>wattheure</b> est une
          quantité : combien ce débit a livré au fil du temps.
        </p>
        <Analogy>
          <p>
            C'est la vitesse et la distance. 100 km/h, c'est une vitesse ; rouler une heure à cette vitesse, c'est 100 km.
            De même, 100 MW est un débit ; le tenir une heure, c'est 100 MWh.
          </p>
          <p>
            Pour qui vient du pétrole : le <b>MW</b> est l'équivalent des <b>barils par jour</b> (une capacité, un flux),
            et le <b>MWh</b> celui des <b>barils</b> (ce qui a été réellement produit). On ne dit pas qu'un puits « a
            produit 500 barils/jour sur l'année » ; on ne dit pas non plus qu'une centrale « a produit 500 MW sur l'année ».
          </p>
        </Analogy>
        <ScaleWidget />
        <KeyIdea>
          Seuls les MWh s'accumulent. Les MW décrivent un instant (une capacité, une demande, une position) ; les MWh
          décrivent une période (ce qui a été produit, consommé, livré).
        </KeyIdea>
        <Real lang={lang} />
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <p>
        A <b>watt</b> is a rate: how fast energy is flowing, right now. A <b>watt-hour</b> is a quantity: how much that rate
        has delivered over time.
      </p>
      <Analogy>
        <p>
          It's speed versus distance. 100 km/h is a speed; driving at it for an hour covers 100 km. Likewise, 100 MW is a
          rate; holding it for an hour delivers 100 MWh.
        </p>
        <p>
          For anyone coming from oil: <b>MW</b> is like <b>barrels per day</b> (a capacity, a flow), and <b>MWh</b> is like{" "}
          <b>barrels</b> (what was actually produced). You wouldn't say a well "produced 500 barrels/day over the year"; you
          can't say a plant "produced 500 MW over the year" either.
        </p>
      </Analogy>
      <ScaleWidget />
      <KeyIdea>
        Only MWh accumulate. MW describe an instant (a capacity, a demand, a position); MWh describe a period (what was
        produced, consumed, delivered).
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
        <h2>Puissance et énergie</h2>
        <p>
          Le watt mesure une <b>puissance</b> : un débit d'énergie à un instant donné. Le wattheure mesure une{" "}
          <b>énergie</b> : ce débit multiplié par une durée. Comme le dit Power 101, un watt est un débit, pas une quantité.
          La relation est simple : énergie (MWh) = puissance (MW) × durée (h).
        </p>
        <ScaleWidget />

        <h2>L'échelle, avec un repère à chaque barreau</h2>
        <LadderTable lang={lang} />
        <p>Côté énergie, quelques ordres de grandeur annuels :</p>
        <ul>
          <li>
            Les États-Unis produisent environ <b>4 400 TWh</b> par an, le monde environ <b>30 000 TWh</b> (Power 101).
          </li>
          <li>
            La Grande-Bretagne a consommé <b>336 TWh</b> en 2017 (DUKES).
          </li>
          <li>Un foyer américain moyen consomme environ 11 000 kWh par an (c'est de là que vient le chiffre de 800 foyers par MW de Power 101 : 8 760 MWh ÷ 800).</li>
        </ul>

        <h2>La capacité n'est pas la production</h2>
        <p>
          Une centrale de 1 GW ne produit pas 8 760 GWh par an : elle s'arrête pour maintenance, l'éolien dépend du vent, le
          solaire de la lumière. Le rapport entre ce qu'elle produit vraiment et ce qu'elle produirait à 100 % toute
          l'année s'appelle le <b>facteur de charge</b>. Deux parcs de même puissance installée peuvent produire des
          quantités d'énergie très différentes.
        </p>
        <Related slug="comparing-generation">
          Le facteur de charge est l'outil pour comparer les technologies entre elles : sa page met côte à côte nucléaire,
          éolien, solaire et gaz.
        </Related>
        <Real lang={lang} />

        <h2>Sur un desk : MW pour la position, MWh pour la livraison</h2>
        <p>
          Un trade se négocie en MW (la taille de la position, constante sur la période) et se livre en MWh. Pour passer de
          l'un à l'autre, il faut compter les heures exactes de la période, ce qui piège les jours de changement d'heure :
          1 MW baseload sur octobre 2026 a livré 745 MWh, pas 744 (voir{" "}
          <NL slug="efa-day">Settlement periods & EFA day</NL>).
        </p>
        <Related slug="metrics-recap">
          Toutes les unités du desk (MW, MWh, kV, Hz, MVAr, £/MWh) au même endroit, avec un convertisseur.
        </Related>
        <Facts lang={lang} />
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <h2>Power and energy</h2>
      <p>
        The watt measures <b>power</b>: a rate of energy flow at a given instant. The watt-hour measures <b>energy</b>: that
        rate multiplied by a duration. As Power 101 puts it, a watt is a rate rather than a quantity. The relationship is
        simple: energy (MWh) = power (MW) × duration (h).
      </p>
      <ScaleWidget />

      <h2>The scale ladder, with an anchor on each rung</h2>
      <LadderTable lang={lang} />
      <p>On the energy side, some yearly orders of magnitude:</p>
      <ul>
        <li>
          The US generates about <b>4,400 TWh</b> a year, the world about <b>30,000 TWh</b> (Power 101).
        </li>
        <li>
          Great Britain consumed <b>336 TWh</b> in 2017 (DUKES).
        </li>
        <li>An average US home uses about 11,000 kWh a year (that's where Power 101's 800 homes per MW comes from: 8,760 MWh ÷ 800).</li>
      </ul>

      <h2>Capacity isn't output</h2>
      <p>
        A 1 GW plant doesn't produce 8,760 GWh a year: it stops for maintenance, wind depends on the wind, solar on the
        light. The ratio between what it really produces and what it would produce at 100% all year is the{" "}
        <b>capacity factor</b>. Two fleets with the same installed capacity can produce very different amounts of energy.
      </p>
      <Related slug="comparing-generation">
        The capacity factor is the tool for comparing technologies: its page puts nuclear, wind, solar and gas side by
        side.
      </Related>
      <Real lang={lang} />

      <h2>On a desk: MW for the position, MWh for delivery</h2>
      <p>
        A trade is negotiated in MW (the size of the position, constant over the period) and delivered in MWh. To go from
        one to the other you have to count the exact hours in the period, which catches people out on clock-change days:
        1 MW baseload for October 2026 delivered 745 MWh, not 744 (see <NL slug="efa-day">Settlement periods & EFA day</NL>
        ).
      </p>
      <Related slug="metrics-recap">
        All the desk's units (MW, MWh, kV, Hz, MVAr, £/MWh) in one place, with a converter.
      </Related>
      <Facts lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const howBigIsAMegawatt: NotionContent = {
  slug: "how-big-is-a-megawatt",
  minutes: 7,
  lede: {
    en: "A watt is a rate, a watt-hour a quantity: speed versus distance. MW says how fast energy is flowing right now; MWh says how much has been delivered.",
    fr: "Un watt est un débit, un wattheure une quantité : la vitesse et la distance. Les MW disent à quelle vitesse l'énergie circule maintenant ; les MWh, combien a été livré.",
  },
  prereqs: [],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“The plant produced 500 MW over the year.”", fr: "« La centrale a produit 500 MW sur l'année. »" },
      truth: {
        en: "MW don't accumulate. Over a year, a plant produces MWh (or GWh, TWh).",
        fr: "Les MW ne s'accumulent pas. Sur une année, une centrale produit des MWh (ou des GWh, des TWh).",
      },
    },
    {
      myth: { en: "“A 3.2 GW plant makes 3.2 GW × 8,760 h every year.”", fr: "« Une centrale de 3,2 GW fait 3,2 GW × 8 760 h chaque année. »" },
      truth: {
        en: "Only at a 100% capacity factor. Maintenance, refuelling or weather always bring it lower.",
        fr: "Seulement avec un facteur de charge de 100 %. Maintenance, rechargement ou météo le font toujours baisser.",
      },
    },
    {
      myth: { en: "“kW and kWh are the same on a bill.”", fr: "« Sur une facture, kW et kWh, c'est pareil. »" },
      truth: {
        en: "You pay for kWh, the energy used. The kW is how much you can draw at once.",
        fr: "On paie des kWh, l'énergie consommée. Le kW, c'est ce qu'on peut tirer en même temps.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "A 2 MW unit runs for 3 hours. How much energy does it produce?", fr: "Une unité de 2 MW tourne 3 heures. Combien d'énergie produit-elle ?" },
      a: { en: "2 MW × 3 h = 6 MWh.", fr: "2 MW × 3 h = 6 MWh." },
    },
    {
      q: {
        en: "A 13 MW turbine has a 40% capacity factor. How much does it produce in a year?",
        fr: "Une éolienne de 13 MW a un facteur de charge de 40 %. Combien produit-elle en un an ?",
      },
      a: {
        en: "13 × 8,760 × 0.4 ≈ 45,550 MWh, about 45.6 GWh.",
        fr: "13 × 8 760 × 0,4 ≈ 45 550 MWh, soit environ 45,6 GWh.",
      },
    },
    {
      q: {
        en: "How many MWh did a 10 MW baseload contract for October 2026 deliver?",
        fr: "Combien de MWh a livré un contrat baseload de 10 MW sur octobre 2026 ?",
      },
      a: {
        en: "10 MW × 745 h = 7,450 MWh (31 days × 24 h, plus the extra hour of the clock change).",
        fr: "10 MW × 745 h = 7 450 MWh (31 jours × 24 h, plus l'heure en plus du changement d'heure).",
      },
    },
  ],
};
