/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, Warning, type SourceLink } from "../components/blocks";
import { ResponseTimelineWidget } from "../widgets/ResponseTimelineWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "NESO, Balancing services (list of services)", url: "https://www.neso.energy/industry-information/balancing-services" },
  { label: "NESO, Frequency response services", url: "https://www.neso.energy/industry-information/balancing-services/frequency-response-services" },
  { label: "NESO, Reserve services (Quick, Slow, Balancing Reserve)", url: "https://www.neso.energy/industry-information/balancing-services/reserve-services" },
  { label: "NESO, Enduring Auction Capability (EAC) and its Market Design Explainer, Oct. 2025", url: "https://www.neso.energy/industry-information/balancing-services/enduring-auction-capability-eac" },
  { label: "NESO, The balancing act (balancing costs 2025/26), Nov. 2026", url: "https://www.neso.energy/news/balancing-act" },
  { label: "NESO, Electricity System Restoration Standard", url: "https://www.neso.energy/industry-information/balancing-services/electricity-system-restoration-standard" },
  { label: "National Grid ESO, Technical report on the events of 9 August 2019", url: "https://www.neso.energy/document/152346/download" },
  { label: "Ofgem, 9 August 2019 power outage report (Jan. 2020)", url: "https://www.ofgem.gov.uk/sites/default/files/docs/2020/01/9_august_2019_power_outage_report.pdf" },
  { label: "DESNZ, Grid-scale battery storage statistics", url: "https://assets.publishing.service.gov.uk/media/6a3ea42433bc5beefd3c4bdb/Grid-scale_battery_storage_statistics.pdf" },
  { label: "Modo Energy, Inertia (and rate of change of frequency): an introduction, July 2022", url: "https://modoenergy.com/research/system-inertia-grid-frequency-rocof-explainer" },
  { label: "Modo Energy, Balancing Reserve: what is the final design of the new service?, Feb. 2024", url: "https://modoenergy.com/research/battery-energy-storage-balancing-reserve-2024-availability-payment" },
];

type Cell = [string, string];

interface Kpi {
  value: string;
  label: Cell;
  note: Cell;
}

const KPIS: Kpi[] = [
  { value: "50 Hz ± 1%", label: ["Licence obligation", "Obligation de NESO"], note: ["49.5 to 50.5 Hz, the statutory range", "49.5 à 50.5 Hz, la plage réglementaire"] },
  { value: "± 0.2 Hz", label: ["Operational limits", "Limites opérationnelles"], note: ["The band NESO aims to stay in day to day", "La bande où NESO veut rester au quotidien"] },
  { value: "≈ 1,000 MW", label: ["Largest loss secured (2019)", "Plus grosse perte couverte (2019)"], note: ["1,260 MW with Sizewell at full load", "1 260 MW avec Sizewell à pleine charge"] },
  { value: "£3.1 bn", label: ["Balancing costs 2025/26", "Coûts d'équilibrage 2025/26"], note: ["About 4.3% of a typical household bill", "Environ 4,3 % d'une facture type de ménage"] },
  { value: "14:00 D-1", label: ["Daily auction closes", "Clôture de l'enchère quotidienne"], note: ["Response and reserve, bought the day before", "Réponse et réserve, achetées la veille"] },
  { value: "7.5 GW", label: ["UK grid-scale batteries, 2025", "Batteries réseau au UK, 2025"], note: ["The main providers of fast response", "Les principaux fournisseurs de réponse rapide"] },
];

function Kpis({ lang }: { lang: Lang }) {
  const i = lang === "fr" ? 1 : 0;
  return (
    <div className="lr-kpis">
      {KPIS.map((k) => (
        <div key={k.value} className="lr-kpi">
          <div className="lr-kpi-value">{k.value}</div>
          <div className="lr-kpi-label">{k.label[i]}</div>
          <div className="lr-kpi-note">{k.note[i]}</div>
        </div>
      ))}
    </div>
  );
}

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

const FAMILIES: Cell[][] = [
  [
    ["Frequency response", "Frequency response"],
    ["Hold 50 Hz second by second, and stop the fall after a trip", "Tenir 50 Hz seconde par seconde, et arrêter la chute après un décrochage"],
    ["0.5 s to 30 s", "0,5 s à 30 s"],
    ["Daily auction (DC, DM, DR); mandatory for large generators (MFR)", "Enchère quotidienne (DC, DM, DR) ; obligatoire pour les grosses centrales (MFR)"],
  ],
  [
    ["Reserve", "Réserve"],
    ["Replace lost energy for minutes to an hour, so response is freed", "Remplacer l'énergie perdue pendant quelques minutes à une heure, pour libérer la réponse"],
    ["1 min to 15 min", "1 min à 15 min"],
    ["Daily auction (Quick, Slow, Balancing Reserve), energy paid through the BM", "Enchère quotidienne (Quick, Slow, Balancing Reserve), énergie payée via le BM"],
  ],
  [
    ["Reactive power and voltage", "Réactive et tension"],
    ["Keep voltage within ±5% of 400, 275 or 132 kV, locally", "Tenir la tension à ±5 % de 400, 275 ou 132 kV, localement"],
    ["Continuous", "En continu"],
    ["NESO instructs units to generate or absorb reactive power", "NESO demande à des unités de produire ou d'absorber de la réactive"],
  ],
  [
    ["Stability (inertia)", "Stabilité (inertie)"],
    ["Slow down how fast frequency can move after a shock", "Ralentir la vitesse à laquelle la fréquence peut bouger après un choc"],
    ["Instantaneous, physical", "Instantané, physique"],
    ["Stability market and long-term contracts (synchronous condensers…)", "Stability market et contrats longs (compensateurs synchrones…)"],
  ],
  [
    ["Restoration", "Restauration"],
    ["Restart the grid after a total or partial blackout", "Redémarrer le réseau après un black-out total ou partiel"],
    ["Hours to days", "Heures à jours"],
    ["Competitive tenders, multi-year contracts", "Appels d'offres, contrats pluriannuels"],
  ],
  [
    ["Constraint management", "Gestion des contraintes"],
    ["Relieve congested lines (too much wind in the north, not enough line south)", "Soulager les lignes congestionnées (trop de vent au nord, pas assez de ligne vers le sud)"],
    ["Minutes to hours", "Minutes à heures"],
    ["BM actions, Local Constraint Market, trades", "Actions BM, Local Constraint Market, trades"],
  ],
];

function Body({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Le <NL slug="bm-concept">Balancing Mechanism</NL> règle l'équilibre de l'énergie demi-heure par demi-heure : NESO
            accepte des bids et des offers, et des MWh changent de main. Mais une centrale qui décroche fait chuter la fréquence
            en quelques secondes, bien plus vite qu'aucun opérateur ne peut décrocher un téléphone. Il faut donc, à côté, des
            capacités prêtes à réagir toutes seules, de la marge réservée d'avance, une tension tenue ligne par ligne et un plan
            pour tout redémarrer. C'est ce que NESO achète sous le nom d'<b>ancillary services</b> (balancing services dans son
            vocabulaire).
          </>
        ) : (
          <>
            The <NL slug="bm-concept">Balancing Mechanism</NL> balances energy half-hour by half-hour: NESO accepts bids and offers,
            and MWh change hands. But a plant tripping drops frequency within seconds, far faster than any operator can pick up a
            phone. So NESO also needs capabilities that react on their own, headroom booked in advance, voltage held line by line,
            and a plan to restart everything. That is what it buys as <b>ancillary services</b> (balancing services in its own
            wording).
          </>
        )}
      </p>
      <Analogy>
        <p>
          {fr
            ? "Pense aux pompiers d'une ville. La mairie les paie pour être de garde, même les nuits où rien ne brûle : c'est la disponibilité. Elle paie en plus chaque intervention : c'est l'utilisation. Et elle ne veut pas seulement des camions : il lui faut des gens qui arrivent en une minute, d'autres qui tiennent toute la nuit, et quelqu'un qui sait rallumer l'électricité du quartier après l'incendie."
            : "Think of a city's fire brigade. The city pays it to be on call, even on nights when nothing burns: that's availability. It pays extra for each call-out: that's utilisation. And it doesn't just want trucks: it needs people who arrive within a minute, others who can hold all night, and someone who knows how to bring the district's power back after the fire."}
        </p>
      </Analogy>

      <h2>{fr ? "Les chiffres à connaître" : "Key figures"}</h2>
      <Kpis lang={lang} />
      <p className="lr-small">
        {fr
          ? "Sources : NESO (licence, limites, enchère, coûts), rapport ESO sur le 9 août 2019 (perte couverte), DESNZ (batteries, capacité UK). Les coûts d'équilibrage couvrent tout ce que NESO dépense pour équilibrer le réseau, BM compris ; environ deux tiers viennent des contraintes thermiques sur le réseau."
          : "Sources: NESO (licence, limits, auction, costs), ESO report on 9 August 2019 (secured loss), DESNZ (batteries, UK capacity). Balancing costs cover everything NESO spends to balance the grid, BM included; about two thirds come from thermal network constraints."}
      </p>

      <h2>{fr ? "Six familles de services" : "Six families of services"}</h2>
      <p>
        {fr
          ? "Chaque famille répond à un problème physique différent, à une vitesse différente. C'est pour ça qu'il en faut plusieurs : aucun actif ne fait tout, et le même MW ne peut pas être vendu deux fois pour le même usage."
          : "Each family answers a different physical problem, at a different speed. That's why several are needed: no asset does everything, and the same MW can't be sold twice for the same job."}
      </p>
      <Table
        lang={lang}
        head={[
          ["Family", "Famille"],
          ["Problem solved", "Problème réglé"],
          ["Speed", "Vitesse"],
          ["How NESO buys it", "Comment NESO l'achète"],
        ]}
        rows={FAMILIES}
      />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Le BM achète de l'<b>énergie</b> (des MWh, en £/MWh). Les ancillary services achètent surtout une <b>capacité à
              réagir</b> : des MW tenus disponibles, payés en <b>£/MW/h</b>, que l'actif soit appelé ou non. Un actif gagne donc
              de l'argent en restant prêt, et c'est ce qui rend ces services si adaptés aux batteries.
            </>
          ) : (
            <>
              The BM buys <b>energy</b> (MWh, in £/MWh). Ancillary services mostly buy a <b>capability to react</b>: MW kept
              available, paid in <b>£/MW/h</b>, whether the asset is called or not. An asset earns money by standing ready, and
              that's what makes these services such a good fit for batteries.
            </>
          )}
        </p>
      </KeyIdea>

      <h2>{fr ? "Après un incident : qui agit, et quand" : "After an incident: who acts, and when"}</h2>
      <p>
        {fr
          ? "Les services se passent le relais comme dans une course. Les plus rapides arrêtent la chute, les suivants remplacent l'énergie perdue, puis le BM reprend la main pour que les services rapides soient de nouveau disponibles."
          : "The services hand over like a relay race. The fastest stop the fall, the next ones replace the lost energy, then the BM takes over so the fast services are available again."}
      </p>
      <ResponseTimelineWidget />
      <p>
        {fr ? (
          <>
            Deux mots reviennent partout. Un service <b>pre-fault</b> (DM, DR) travaille en permanence, dans la bande normale,
            pour corriger les petits écarts de tous les jours. Un service <b>post-fault</b> (DC, Slow Reserve) dort la plupart du
            temps et ne se réveille qu'après un incident, quand la fréquence sort de ±0.2 Hz. Le détail des trois services
            dynamiques est dans <NL slug="frequency-response">la page frequency response</NL>.
          </>
        ) : (
          <>
            Two words come up everywhere. A <b>pre-fault</b> service (DM, DR) works all the time, inside the normal band, to fix
            everyday small deviations. A <b>post-fault</b> service (DC, Slow Reserve) sleeps most of the time and only wakes up
            after an incident, once frequency leaves ±0.2 Hz. The three dynamic services are detailed on{" "}
            <NL slug="frequency-response">the frequency response page</NL>.
          </>
        )}
      </p>

      <h2>{fr ? "Comment c'est payé" : "How it's paid"}</h2>
      <p>
        {fr ? (
          <>
            La plupart des services sont achetés la <b>veille</b>, dans une seule enchère quotidienne qui ferme à 14:00 : la
            réponse (DC, DM, DR) par blocs EFA de 4 heures, la réserve par demi-heures. Le prix sort d'une enchère inversée en
            pay-as-clear, expliquée dans <NL slug="reverse-auction">sa propre page</NL>. Deux lignes de revenus peuvent
            s'additionner :
          </>
        ) : (
          <>
            Most services are bought the <b>day before</b>, in a single daily auction that closes at 14:00: response (DC, DM, DR)
            by 4-hour EFA blocks, reserve by half-hours. The price comes out of a pay-as-clear reverse auction, explained on{" "}
            <NL slug="reverse-auction">its own page</NL>. Two revenue lines can add up:
          </>
        )}
      </p>
      <ul>
        <li>
          {fr ? (
            <>
              <b>Disponibilité</b> (£/MW/h) : payée pour chaque heure où le MW est tenu prêt. Exemple : 50 MW de DC à £3/MW/h sur
              un bloc de 4 heures rapportent 50 × 3 × 4 = <b>£600</b>, même si la fréquence ne bouge pas.
            </>
          ) : (
            <>
              <b>Availability</b> (£/MW/h): paid for every hour the MW is held ready. Example: 50 MW of DC at £3/MW/h over a
              4-hour block earns 50 × 3 × 4 = <b>£600</b>, even if frequency never moves.
            </>
          )}
        </li>
        <li>
          {fr ? (
            <>
              <b>Utilisation</b> (£/MWh) : pour la Balancing Reserve, l'énergie réellement livrée est payée via une BOA dans le BM,
              au prix des bids et offers de l'unité.
            </>
          ) : (
            <>
              <b>Utilisation</b> (£/MWh): for Balancing Reserve, the energy actually delivered is paid through a BOA in the BM, at
              the unit's bid and offer prices.
            </>
          )}
        </li>
      </ul>
      <p>
        {fr
          ? "Les services de long terme (stabilité, restauration) passent plutôt par des appels d'offres pluriannuels, et la Mandatory Frequency Response est une obligation du Grid Code pour les grosses centrales, pas une enchère."
          : "Long-term services (stability, restoration) go through multi-year tenders instead, and Mandatory Frequency Response is a Grid Code obligation for large plants, not an auction."}
      </p>
      <Warning title={fr ? "Un MW ne se vend pas deux fois" : "A MW can't be sold twice"}>
        <p>
          {fr
            ? "Un MW réservé en DC Low doit rester libre pour décharger : il ne peut pas être vendu en même temps sur le marché day-ahead, ni en réserve positive. Au lancement de la Balancing Reserve en 2024, NESO autorisait à la cumuler avec la frequency response uniquement dans des directions opposées (par exemple DC High et Balancing Reserve positive). Tout l'art de l'optimiseur est de répartir les MW entre marchés."
            : "A MW held for DC Low must stay free to discharge: it can't also be sold on the day-ahead market, nor as positive reserve. When Balancing Reserve launched in 2024, NESO allowed stacking it with frequency response only in opposite directions (for example DC High with positive Balancing Reserve). The optimiser's whole craft is splitting MW across markets."}
        </p>
      </Warning>

      <h2>{fr ? "Qui fournit ces services" : "Who provides them"}</h2>
      <p>
        {fr
          ? "Les technologies flexibles dominent : batteries, effacement (demand-side response), moteurs à gaz, turbines à cycle ouvert, pumped hydro. Les batteries écrasent les services les plus rapides, comme la Dynamic Containment, parce qu'elles répondent en moins d'une seconde. Revers de la médaille : ces marchés sont petits. Quand des GW de batteries sont arrivés, les prix de la frequency response se sont effondrés après 2022, et les batteries se sont tournées vers le wholesale et le BM."
          : "Flexible technologies dominate: batteries, demand-side response, gas engines, open-cycle gas turbines, pumped hydro. Batteries crush the fastest services, such as Dynamic Containment, because they respond in under a second. The flip side: these markets are small. When GW of batteries arrived, frequency response prices collapsed after 2022, and batteries turned to wholesale and the BM."}
      </p>
      <Related slug="storage">
        {fr
          ? "La partie Batteries détaille comment une batterie empile ces revenus avec l'arbitrage et le BM."
          : "The Batteries part details how a battery stacks these revenues with arbitrage and the BM."}
      </Related>

      <RealWorld title={fr ? "9 août 2019 : quand la réponse n'a pas suffi" : "9 August 2019: when response wasn't enough"}>
        <p>
          {fr
            ? "À 16:52, la foudre frappe une ligne au nord de Londres. Le défaut est éliminé en moins de 0,1 s, mais le parc éolien offshore Hornsea perd 737 MW et la turbine vapeur de Little Barford 244 MW. Avec les petites unités décrochées, la perte atteint 1 481 MW, au-delà des 1 000 MW pour lesquels NESO détenait de la réponse. Toute la réponse disponible est utilisée, dont 472 MW de batteries, et la fréquence s'arrête à 49.1 Hz. Puis une turbine gaz de Little Barford décroche à son tour : la fréquence tombe à 48.8 Hz et le délestage automatique (LFDD) coupe 931 MW de demande. Environ 1,1 million de clients restent privés de courant 15 à 45 minutes. Hornsea et Little Barford verseront chacun £4.5m au fonds de compensation d'Ofgem."
            : "At 16:52, lightning hits a line north of London. The fault clears in under 0.1 s, but the Hornsea offshore wind farm loses 737 MW and Little Barford's steam turbine 244 MW. With small units dropping off, the loss reaches 1,481 MW, above the 1,000 MW NESO held response for. All available response is used, including 472 MW of batteries, and frequency stops at 49.1 Hz. Then a Little Barford gas turbine trips too: frequency drops to 48.8 Hz and automatic demand disconnection (LFDD) cuts 931 MW of demand. About 1.1 million customers lose power for 15 to 45 minutes. Hornsea and Little Barford each pay £4.5m into Ofgem's redress fund."}
        </p>
      </RealWorld>

      <Related slug="frequency">
        {fr
          ? "Pourquoi la fréquence baisse quand la production manque : c'est la base physique de tous ces services."
          : "Why frequency falls when generation is short: the physical basis of all these services."}
      </Related>
      <Related slug="constraints">
        {fr
          ? "La gestion des contraintes réseau, le plus gros poste des coûts d'équilibrage, a sa page dans le chapitre BM."
          : "Network constraint management, the largest item in balancing costs, has its page in the BM chapter."}
      </Related>

      <Fact title={fr ? "La DC a démarré un soir de septembre 2020, à 23:00" : "DC went live one September evening in 2020, at 11pm"}>
        <p>
          {fr
            ? "NESO (alors National Grid ESO) a lancé la Dynamic Containment le 30 septembre 2020 à 23:00, avec un premier besoin de 500 MW de réponse basse. Le premier tour n'a retenu que deux batteries, pour 90 MW."
            : "NESO (then National Grid ESO) launched Dynamic Containment on 30 September 2020 at 11pm, with an initial need of 500 MW of low-frequency response. The first round accepted just two batteries, for 90 MW."}
        </p>
      </Fact>
      <Fact title={fr ? "Pourquoi une éolienne ne fournit pas d'inertie" : "Why a wind turbine provides no inertia"}>
        <p>
          {fr
            ? "Sa puissance passe par un onduleur avant d'atteindre le réseau : il n'y a pas de couplage électromagnétique direct entre sa masse en rotation et le système, donc pas d'inertie naturelle. Plus le mix est renouvelable, moins il y a d'inertie, plus la fréquence peut bouger vite, et plus NESO doit acheter de réponse rapide et de stabilité."
            : "Its power goes through an inverter before reaching the grid: there is no direct electromagnetic coupling between its spinning mass and the system, so no natural inertia. The more renewable the mix, the less inertia, the faster frequency can move, and the more fast response and stability NESO has to buy."}
        </p>
      </Fact>
      <Fact title={fr ? "Tout redémarrer en cinq jours" : "Restart everything in five days"}>
        <p>
          {fr
            ? "L'Electricity System Restoration Standard oblige NESO à pouvoir rétablir 100 % de la demande britannique en cinq jours après un black-out total, avec un objectif intermédiaire de 60 % de la demande de chaque région en 24 heures. La date limite de mise en conformité est le 31 décembre 2026."
            : "The Electricity System Restoration Standard requires NESO to be able to restore 100% of GB demand within five days of a total blackout, with an interim target of 60% of each region's demand within 24 hours. The compliance deadline is 31 December 2026."}
        </p>
      </Fact>
      <Sources items={SOURCES} />
    </>
  );
}

export const ancillaryServices: NotionContent = {
  slug: "ancillary-services",
  minutes: 12,
  lede: {
    en: "Beyond energy, NESO buys capabilities: reacting within a second, holding headroom, keeping voltage, restarting the grid. Mostly paid for standing ready.",
    fr: "En plus de l'énergie, NESO achète des capacités : réagir en une seconde, garder de la marge, tenir la tension, redémarrer le réseau. Surtout payées pour rester prêt.",
  },
  prereqs: ["frequency", "bm-concept"],
  Body,
  pitfalls: [
    {
      myth: { en: "Ancillary services are part of the Balancing Mechanism.", fr: "Les ancillary services font partie du Balancing Mechanism." },
      truth: {
        en: "They sit alongside it. Most are bought day-ahead in a separate auction and paid for availability; only some (like Balancing Reserve) are then dispatched through the BM.",
        fr: "Ils sont à côté. La plupart sont achetés la veille dans une enchère séparée et payés pour leur disponibilité ; seuls certains (comme la Balancing Reserve) sont ensuite activés via le BM.",
      },
    },
    {
      myth: { en: "An asset is only paid when it's called.", fr: "Un actif n'est payé que quand il est appelé." },
      truth: {
        en: "Availability is the core payment: £/MW/h for every hour the capacity is held, even if frequency never moves.",
        fr: "La disponibilité est le paiement principal : des £/MW/h pour chaque heure où la capacité est tenue, même si la fréquence ne bouge jamais.",
      },
    },
    {
      myth: { en: "Batteries can sell the same MW in every market.", fr: "Une batterie peut vendre le même MW sur tous les marchés." },
      truth: {
        en: "A MW held for a service must stay free for it. Stacking is only allowed where directions or timings don't clash.",
        fr: "Un MW réservé pour un service doit rester libre pour lui. Le cumul n'est permis que si les directions ou les horaires ne se chevauchent pas.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "What's the difference between a pre-fault and a post-fault service?", fr: "Quelle différence entre un service pre-fault et post-fault ?" },
      a: {
        en: "Pre-fault services (DM, DR) work continuously inside the normal band. Post-fault services (DC, Slow Reserve) wait for an incident, when frequency leaves ±0.2 Hz.",
        fr: "Les services pre-fault (DM, DR) travaillent en continu dans la bande normale. Les services post-fault (DC, Slow Reserve) attendent un incident, quand la fréquence sort de ±0.2 Hz.",
      },
    },
    {
      q: { en: "50 MW of DC cleared at £3/MW/h for one EFA block. What does the provider earn if frequency stays calm?", fr: "50 MW de DC retenus à £3/MW/h sur un bloc EFA. Combien gagne le fournisseur si la fréquence reste calme ?" },
      a: { en: "50 × 3 × 4 hours = £600: availability is paid whether or not the service is used.", fr: "50 × 3 × 4 heures = £600 : la disponibilité est payée, que le service serve ou non." },
    },
    {
      q: { en: "Why was 9 August 2019 not contained by frequency response?", fr: "Pourquoi le 9 août 2019 n'a-t-il pas été contenu par la frequency response ?" },
      a: {
        en: "The cumulative loss (1,481 MW, then more) exceeded the 1,000 MW NESO held response for. Once all response was used, frequency hit 48.8 Hz and demand disconnection kicked in.",
        fr: "La perte cumulée (1 481 MW, puis davantage) dépassait les 1 000 MW pour lesquels NESO détenait de la réponse. Une fois toute la réponse utilisée, la fréquence a touché 48.8 Hz et le délestage s'est déclenché.",
      },
    },
  ],
};
