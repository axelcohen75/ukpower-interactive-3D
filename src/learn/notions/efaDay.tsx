/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, Timeline, Warning, type SourceLink, type TimelineStep } from "../components/blocks";
import { EfaDayWidget } from "../widgets/EfaDayWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

function BlocksTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string, string][] = [
    ["EFA 1", "23:00 → 03:00", fr ? "SP47–48 (veille) + SP1–6" : "SP47–48 (previous day) + SP1–6"],
    ["EFA 2", "03:00 → 07:00", "SP7–14"],
    ["EFA 3", "07:00 → 11:00", "SP15–22"],
    ["EFA 4", "11:00 → 15:00", "SP23–30"],
    ["EFA 5", "15:00 → 19:00", "SP31–38"],
    ["EFA 6", "19:00 → 23:00", "SP39–46"],
  ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th>{fr ? "Bloc" : "Block"}</th>
            <th>{fr ? "Heure locale" : "Local time"}</th>
            <th>{fr ? "Settlement Periods (jour normal)" : "Settlement Periods (normal day)"}</th>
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

function ClockChangeWarning({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <Warning title="⚠️ Changements d'heure">
        <p>Les EFA blocks et les Settlement Periods suivent l'heure locale (GMT/BST).</p>
        <ul>
          <li>
            Au printemps, la journée compte <b>46 SP</b> et EFA 1 ne dure que <b>3 heures</b>.
          </li>
          <li>
            À l'automne, elle compte <b>50 SP</b> et EFA 1 dure <b>5 heures</b> : le changement a lieu à 01:00, en plein
            dans EFA 1.
          </li>
        </ul>
      </Warning>
    );
  }
  return (
    <Warning title="⚠️ Clock changes">
      <p>EFA blocks and Settlement Periods follow local time (GMT/BST).</p>
      <ul>
        <li>
          In spring, the day has <b>46 SPs</b> and EFA 1 lasts only <b>3 hours</b>.
        </li>
        <li>
          In autumn, it has <b>50 SPs</b> and EFA 1 lasts <b>5 hours</b>, because the change happens at 01:00, inside EFA
          1.
        </li>
      </ul>
    </Warning>
  );
}

function Real({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <RealWorld title="Les deux journées « anormales » de 2026">
        <p>
          Le <b>dimanche 29 mars 2026</b>, la GB est passée à l'heure d'été : la journée n'a compté que <b>46 SP</b>, et un
          contrat baseload de 10 MW n'a livré que 230 MWh. Le <b>dimanche 25 octobre 2026</b>, retour à l'heure d'hiver :{" "}
          <b>50 SP</b>, et ce même contrat a livré 250 MWh.
        </p>
        <p>
          La règle est fixe (dernier dimanche de mars et d'octobre) : la prochaine journée à 46 SP sera le{" "}
          <b>28 mars 2027</b>. Un desk la voit venir des mois à l'avance, mais un tableur qui suppose 48 SP partout se
          trompe deux fois par an.
        </p>
      </RealWorld>
    );
  }
  return (
    <RealWorld title="The two “abnormal” days of 2026">
      <p>
        On <b>Sunday 29 March 2026</b>, GB moved to summer time: the day had only <b>46 SPs</b>, and a 10 MW baseload
        contract delivered just 230 MWh. On <b>Sunday 25 October 2026</b>, clocks went back: <b>50 SPs</b>, and the same
        contract delivered 250 MWh.
      </p>
      <p>
        The rule is fixed (last Sunday of March and of October), so the next 46-SP day is <b>28 March 2027</b>. A desk
        sees it coming months ahead, but a spreadsheet that assumes 48 SPs everywhere gets it wrong twice a year.
      </p>
    </RealWorld>
  );
}

function Facts({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Fact title={fr ? "Pourquoi l'EFA day commence-t-il à 23:00 ?" : "Why does the EFA day start at 23:00?"}>
        <p>
          {fr
            ? "Parce que 23:00 à Londres, c'est minuit à Paris, Amsterdam ou Francfort, été comme hiver (l'écart d'une heure ne change jamais). L'EFA day démarre donc pile en même temps que la journée de livraison continentale, ce qui simplifie tout ce qui traverse la Manche."
            : "Because 23:00 in London is midnight in Paris, Amsterdam or Frankfurt, summer and winter alike (the one-hour gap never changes). So the EFA day starts at exactly the same moment as the continental delivery day, which keeps anything crossing the Channel simple."}
        </p>
      </Fact>
      <Fact title={fr ? "La demi-heure, même pour les particuliers" : "Half-hours, even for households"}>
        <p>
          {fr
            ? "Historiquement, seuls les gros sites étaient réglés à la demi-heure ; les foyers l'étaient sur des profils de consommation types. Le programme MHHS (Market-wide Half-Hourly Settlement) d'Elexon fait passer tous les compteurs GB, particuliers compris, au règlement par Settlement Period."
            : "Historically only large sites were settled half-hourly; households were settled on standard consumption profiles. Elexon's MHHS (Market-wide Half-Hourly Settlement) programme moves every GB meter, households included, onto settlement by Settlement Period."}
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
          Sur le marché électrique GB, deux horloges tournent en même temps. Les produits se <b>tradent</b> sur l'une, et
          se <b>livrent et se paient</b> sur l'autre.
        </p>
        <Analogy>
          <p>
            Une boulangerie vend le pain à la plaque, mais la caisse enregistre chaque baguette une par une. La plaque,
            c'est comme ça qu'on commande ; la baguette, c'est comme ça qu'on est facturé.
          </p>
          <p>
            En électricité GB, la plaque est l'<b>EFA block</b> (4 heures) et la baguette est la <b>Settlement Period</b>{" "}
            (une demi-heure).
          </p>
        </Analogy>
        <h2>L'EFA day : comment on trade</h2>
        <p>
          L'EFA day commence à <b>23:00 la veille</b> et se découpe en <b>six blocs de 4 heures</b> (EFA 1 à 6), chacun
          coupé en deux sous-blocs A et B de 2 heures.
        </p>
        <h2>Les Settlement Periods : comment tout se règle</h2>
        <p>
          En dessous, tout est réglé en <b>48 demi-heures</b>, de minuit à minuit en heure locale : SP1 va de 00:00 à
          00:30, SP48 de 23:30 à minuit. Résultat : <b>EFA 1 commence par les SP47 et SP48 de la veille</b>.
        </p>
        <EfaDayWidget />
        <KeyIdea>
          On trade en EFA blocks, mais chaque trade est au final notifié, livré et réglé <b>SP par SP</b>.
        </KeyIdea>
        <ClockChangeWarning lang={lang} />
        <Real lang={lang} />
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <p>
        In GB power, two clocks run at the same time. Products are <b>traded</b> on one, and <b>delivered and paid</b> on
        the other.
      </p>
      <Analogy>
        <p>
          A bakery sells bread by the tray, but the till rings up every loaf one by one. The tray is how you order; the
          loaf is how you're billed.
        </p>
        <p>
          In GB power, the tray is the <b>EFA block</b> (4 hours) and the loaf is the <b>Settlement Period</b> (half an
          hour).
        </p>
      </Analogy>
      <h2>The EFA day: how things are traded</h2>
      <p>
        The EFA day starts at <b>23:00 the evening before</b> and is split into <b>six 4-hour blocks</b> (EFA 1 to 6), each
        cut into two 2-hour sub-blocks, A and B.
      </p>
      <h2>Settlement Periods: how everything is settled</h2>
      <p>
        Underneath, everything is settled in <b>48 half-hours</b>, midnight to midnight in local time: SP1 runs from 00:00
        to 00:30, SP48 from 23:30 to midnight. As a result, <b>EFA 1 starts with SP47 and SP48 of the previous calendar
        day</b>.
      </p>
      <EfaDayWidget />
      <KeyIdea>
        You trade in EFA blocks, but every trade is ultimately notified, delivered and settled <b>SP by SP</b>.
      </KeyIdea>
      <ClockChangeWarning lang={lang} />
      <Real lang={lang} />
      <Facts lang={lang} />
    </>
  );
}

const SP35_TIMELINE: { en: TimelineStep[]; fr: TimelineStep[] } = {
  en: [
    { when: "Weeks/months ahead", what: "Forward market (OTC via brokers, or exchange)", detail: "Sell the EFA 5 block, or a longer product (January, Q1, Winter). This locks in a price, but not the half-hourly shape inside it." },
    { when: "D-1, 09:20", what: "EPEX hourly day-ahead auction", detail: "Sell the 17:00–18:00 hour. An hourly product covers SP35 and SP36 together." },
    { when: "D-1, 09:50", what: "N2EX (Nord Pool) hourly day-ahead auction", detail: "Same hourly product, separate order book: its price can differ from EPEX's." },
    { when: "D-1, 14:30", what: "Nord Pool half-hourly day-ahead auction", detail: "First chance to sell SP35 on its own." },
    { when: "D-1, 15:30", what: "EPEX half-hourly day-ahead auction", detail: "The last day-ahead auction for SP35." },
    { when: "D-1, 17:30", what: "IDA1 (GB–Ireland intraday auction)", detail: "First intraday auction, to adjust to an updated forecast. It's intraday even though it runs the day before." },
    { when: "D, 08:00", what: "IDA2", detail: "Second intraday auction, for the remaining periods of the day." },
    { when: "Until ~15:45", what: "Continuous intraday on exchange", detail: "Buy or sell as the wind or demand forecast moves. Exchange products close shortly before Gate Closure (check each product's specs)." },
    { when: "16:00", what: "Gate Closure (H-1)", detail: "The Final Physical Notification and bid/offer data are locked. From here, NESO takes over through the Balancing Mechanism.", key: true },
    { when: "16:00 → 17:30", what: "Balancing Mechanism", detail: "NESO accepts bids and offers (BOAs) to move units away from their FPN. Each accepted action is paid at its own price." },
    { when: "Before 17:00", what: "Submission Deadline", detail: "Last moment to notify contract volumes to Elexon for SP35. After that, contracts are frozen.", key: true },
    { when: "17:00 → 17:30", what: "Delivery", detail: "Metered output is recorded for SP35." },
    { when: "Afterwards", what: "Cash-out", detail: "Residual = metered − contracted − BM volumes, settled at the System Price. Long receives, short pays. The first figure is indicative and gets revised in later settlement runs." },
  ],
  fr: [
    { when: "Semaines/mois avant", what: "Marché forward (OTC via brokers, ou exchange)", detail: "Vendre l'EFA block 5, ou un produit plus long (janvier, Q1, Winter). On fixe un prix, mais pas la forme demi-heure par demi-heure à l'intérieur." },
    { when: "J-1, 09:20", what: "Enchère day-ahead horaire EPEX", detail: "Vendre l'heure 17:00–18:00. Un produit horaire couvre SP35 et SP36 ensemble." },
    { when: "J-1, 09:50", what: "Enchère day-ahead horaire N2EX (Nord Pool)", detail: "Même produit horaire, carnet d'ordres séparé : son prix peut différer de celui d'EPEX." },
    { when: "J-1, 14:30", what: "Enchère day-ahead semi-horaire Nord Pool", detail: "Première occasion de vendre SP35 seul." },
    { when: "J-1, 15:30", what: "Enchère day-ahead semi-horaire EPEX", detail: "La dernière enchère day-ahead pour SP35." },
    { when: "J-1, 17:30", what: "IDA1 (enchère intraday GB–Irlande)", detail: "Première enchère intraday, pour s'ajuster à une prévision mise à jour. Elle est intraday alors qu'elle a lieu la veille." },
    { when: "J, 08:00", what: "IDA2", detail: "Deuxième enchère intraday, pour les périodes restantes de la journée." },
    { when: "Jusqu'à ~15:45", what: "Intraday continu sur exchange", detail: "Acheter ou vendre à mesure que la prévision de vent ou de demande bouge. Les produits exchange ferment peu avant la Gate Closure (voir les specs de chaque produit)." },
    { when: "16:00", what: "Gate Closure (H-1)", detail: "La Final Physical Notification et les bids/offers sont figés. À partir de là, NESO reprend la main via le Balancing Mechanism.", key: true },
    { when: "16:00 → 17:30", what: "Balancing Mechanism", detail: "NESO accepte des bids et offers (BOA) pour éloigner des unités de leur FPN. Chaque action acceptée est payée à son propre prix." },
    { when: "Avant 17:00", what: "Submission Deadline", detail: "Dernier moment pour notifier les volumes contractés à Elexon pour SP35. Ensuite, les contrats sont figés.", key: true },
    { when: "17:00 → 17:30", what: "Livraison", detail: "La production mesurée est enregistrée pour SP35." },
    { when: "Ensuite", what: "Cash-out", detail: "Résidu = mesuré − contracté − volumes BM, réglé au System Price. Le long reçoit, le short paie. Le premier chiffre est indicatif et révisé lors des runs de settlement suivants." },
  ],
};

const SOURCES: SourceLink[] = [
  { label: "Elexon: The Electricity Trading Arrangements, A Beginner's Guide", url: "https://bscdocs.elexon.co.uk/bsc-module/guidance-notes/the-electricity-trading-arrangements-a-beginners-guide" },
  { label: "EPEX SPOT (GB day-ahead and intraday auctions)", url: "https://www.epexspot.com" },
  { label: "Nord Pool (N2EX and half-hourly GB auctions)", url: "https://www.nordpoolgroup.com" },
  { label: "Wikipedia: Electricity in Great Britain", url: "https://en.wikipedia.org/wiki/Electricity_sector_in_the_United_Kingdom" },
];

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <h2>La structure de l'EFA day</h2>
        <p>
          L'EFA (Electricity Forward Agreement) day est l'horloge sur laquelle sont définis les produits power GB, qu'ils
          soient tradés en OTC via des brokers ou sur exchange. Il commence à <b>23:00 la veille</b> et se découpe en{" "}
          <b>six blocs de 4 heures</b>. Ainsi, l'EFA block 1 du 16 septembre court de 23:00 le 15 à 03:00 le 16. Chaque
          bloc se divise à son tour en deux <b>sous-blocs A et B</b> de 2 heures (EFA 5A = 15:00 à 17:00, EFA 5B = 17:00 à
          19:00).
        </p>
        <BlocksTable lang={lang} />

        <h2>Les Settlement Periods</h2>
        <p>
          Sous cette horloge de trading tourne celle du règlement. Le Balancing and Settlement Code (BSC), le règlement
          administré par Elexon, découpe chaque jour calendaire en <b>Settlement Periods</b> d'une demi-heure, de minuit à
          minuit en heure locale. C'est l'unité de base de tout ce qui se mesure et se paie : volumes contractés,
          production et consommation mesurées, imbalance.
        </p>
        <p>
          Les deux horloges sont décalées d'une heure. Un EFA day couvre donc 48 SP à cheval sur deux jours calendaires :{" "}
          <b>EFA 1 commence par les SP47 et SP48 de la veille</b>, puis SP1 à SP46 du jour même. Les SP47 et SP48 du jour
          appartiennent déjà à l'EFA day suivant. C'est la source d'erreur la plus classique quand on convertit un produit
          tradé en volumes à notifier.
        </p>
        <EfaDayWidget />

        <h2>Des produits longs aux produits fins</h2>
        <p>
          La courbe forward GB se trade d'abord en gros morceaux, puis en morceaux de plus en plus fins à l'approche de la
          livraison :
        </p>
        <ul>
          <li>
            <b>Saisons</b> (Winter = octobre à mars, Summer = avril à septembre), <b>trimestres</b>, <b>mois</b>, puis{" "}
            <b>semaines</b>, <b>week-ends</b> et <b>jours</b>.
          </li>
          <li>
            À l'intérieur de chacun, une forme : <b>Baseload</b> (les 6 blocs, 24 h), <b>Peak</b> (EFA 3 à 5, de 07:00 à
            19:00, sur les jours ouvrés du lundi au vendredi), <b>Overnight</b> (EFA 1 et 2, de 23:00 à 07:00).
          </li>
          <li>
            Puis, près du temps réel : un EFA block, un sous-bloc A/B, une heure, une demi-heure.
          </li>
        </ul>
        <p>
          Un calcul qu'il faut savoir faire de tête : le volume livré par MW. Un contrat baseload d'1 MW sur octobre 2026 a
          livré <b>745 MWh</b> (31 jours × 24 h, plus l'heure gagnée le 25 octobre). Le Peak du même mois : 22 jours
          ouvrés × 12 h = <b>264 MWh</b>. En mars 2027, le baseload livrera 743 MWh, à cause de l'heure perdue le 28.
        </p>
        <ClockChangeWarning lang={lang} />
        <Real lang={lang} />

        <h2>Une SP de bout en bout : SP35 du vendredi 15 janvier 2027</h2>
        <p>
          Prenons un producteur qui veut vendre sa production entre 17:00 et 17:30 ce jour-là, soit <b>SP35</b>, dans{" "}
          <b>EFA 5</b> (15:00 à 19:00). Voici toutes les occasions qu'il a de la vendre, puis les moments où tout se fige
          (heures GB ; les exchanges publient leurs horaires en CET) :
        </p>
        <Timeline steps={SP35_TIMELINE.fr} />
        <p>
          Deux heures butoirs à ne pas confondre : la <b>Gate Closure</b>, une heure avant la SP, fige la position{" "}
          <i>physique</i> (la FPN) ; la <b>Submission Deadline</b>, au début de la SP, fige la position <i>contractuelle</i>.
          Entre les deux, un trade ne change plus ce que la centrale produit, seulement l'exposition au cash-out.
        </p>
        <Related slug="fpn">
          La FPN est la position physique figée à la gate closure. Sa page montre comment elle diffère de la position
          contractuelle, et pourquoi l'écart compte.
        </Related>

        <h2>Granularité et liquidité</h2>
        <ul>
          <li>
            Les <b>enchères horaires</b> (EPEX et N2EX, voir <NL slug="spot-auctions">les enchères spot</NL>) passent en premier et sont historiquement les plus liquides : elles
            servent de prix de référence day-ahead. Chaque produit horaire couvre deux SP.
          </li>
          <li>
            Les <b>enchères semi-horaires</b> collent à la granularité des SP et permettent d'affiner chaque demi-heure une
            fois les résultats horaires connus.
          </li>
          <li>
            Chaque enchère clear indépendamment, avec son propre prix. Il n'existe donc pas <i>un</i> prix day-ahead GB, et
            si deux enchères divergent, les traders achètent sur la moins chère et vendent sur l'autre, ce qui rapproche
            les prix.
          </li>
        </ul>

        <h2>Ce que ça change dans un desk</h2>
        <ul>
          <li>
            Chaque trade, quel que soit le produit, doit être converti en <b>volumes par SP</b> et notifié à Elexon :
            ECVN pour un volume fixe en MWh, MVRN pour une part de la production mesurée d'une unité (typique des{" "}
            <NL slug="ppa">PPA</NL> pay-as-produced).
          </li>
          <li>
            Les imbalances sont mesurées et réglées <b>SP par SP</b>, à un{" "}
            <NL slug="cash-out">System Price</NL> propre à chaque SP. Être long sur SP35 et short sur SP36 ne se compense
            pas au sein du bloc : ce sont deux règlements distincts.
          </li>
          <li>
            Les jours de changement d'heure, tout ce qui suppose 48 SP par jour (tableurs, notifications evergreen, calculs
            de volume) doit être vérifié.
          </li>
        </ul>
        <Related slug="contract-notification">
          Le côté pratique de la notification SP par SP : ECVN, MVRN, notification agents et Submission Deadline.
        </Related>
        <Facts lang={lang} />
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <h2>Structure of the EFA day</h2>
      <p>
        The EFA (Electricity Forward Agreement) day is the clock GB power products are defined on, whether they're traded
        OTC through brokers or on an exchange. It starts at <b>23:00 the previous evening</b> and is split into{" "}
        <b>six 4-hour blocks</b>. So EFA block 1 on 16 September runs from 23:00 on the 15th to 03:00 on the 16th. Each
        block splits again into two 2-hour <b>A and B sub-blocks</b> (EFA 5A = 15:00 to 17:00, EFA 5B = 17:00 to 19:00).
      </p>
      <BlocksTable lang={lang} />

      <h2>Settlement Periods</h2>
      <p>
        Under this trading clock runs the settlement clock. The Balancing and Settlement Code (BSC), the rulebook Elexon
        administers, cuts every calendar day into half-hour <b>Settlement Periods</b>, midnight to midnight in local time.
        It's the base unit of everything that gets measured and paid: contracted volumes, metered output and consumption,
        imbalance.
      </p>
      <p>
        The two clocks are one hour apart. An EFA day therefore covers 48 SPs straddling two calendar days:{" "}
        <b>EFA 1 starts with SP47 and SP48 of the previous day</b>, then SP1 to SP46 of the day itself. That day's own SP47
        and SP48 already belong to the next EFA day. It's the most common source of errors when turning a traded product
        into volumes to notify.
      </p>
      <EfaDayWidget />

      <h2>From long products to fine ones</h2>
      <p>The GB forward curve trades in big chunks first, then in finer and finer pieces as delivery gets closer:</p>
      <ul>
        <li>
          <b>Seasons</b> (Winter = October to March, Summer = April to September), <b>quarters</b>, <b>months</b>, then{" "}
          <b>weeks</b>, <b>weekends</b> and <b>days</b>.
        </li>
        <li>
          Within each, a shape: <b>Baseload</b> (all 6 blocks, 24h), <b>Peak</b> (EFA 3 to 5, 07:00 to 19:00, on working
          days Monday to Friday), <b>Overnight</b> (EFA 1 and 2, 23:00 to 07:00).
        </li>
        <li>Then, close to real time: an EFA block, an A/B sub-block, an hour, a half-hour.</li>
      </ul>
      <p>
        A calculation worth knowing by heart: the volume delivered per MW. A 1 MW baseload contract for October 2026
        delivered <b>745 MWh</b> (31 days × 24h, plus the extra hour on 25 October). Peak for the same month: 22 working
        days × 12h = <b>264 MWh</b>. In March 2027, baseload will deliver 743 MWh, because of the hour lost on the 28th.
      </p>
      <ClockChangeWarning lang={lang} />
      <Real lang={lang} />

      <h2>One SP from start to finish: SP35 on Friday 15 January 2027</h2>
      <p>
        Take a generator that wants to sell its output between 17:00 and 17:30 that day, i.e. <b>SP35</b>, inside{" "}
        <b>EFA 5</b> (15:00 to 19:00). Here is every chance it gets to sell it, then the moments everything gets locked
        (GB times; exchanges publish theirs in CET):
      </p>
      <Timeline steps={SP35_TIMELINE.en} />
      <p>
        Two deadlines not to mix up: <b>Gate Closure</b>, one hour before the SP, locks the <i>physical</i> position (the
        FPN); the <b>Submission Deadline</b>, at the start of the SP, locks the <i>contractual</i> position. Between the
        two, a trade no longer changes what the plant produces, only its cash-out exposure.
      </p>
      <Related slug="fpn">
        The FPN is the physical position locked at gate closure. Its page shows how it differs from the contractual
        position, and why the gap matters.
      </Related>

      <h2>Granularity and liquidity</h2>
      <ul>
        <li>
          The <b>hourly auctions</b> (EPEX and N2EX, see <NL slug="spot-auctions">spot auctions</NL>) run first and are historically the most liquid: they act as the
          day-ahead reference prices. Each hourly product covers two SPs.
        </li>
        <li>
          The <b>half-hourly auctions</b> match SP granularity and let participants refine each half-hour once the hourly
          results are known.
        </li>
        <li>
          Each auction clears independently, at its own price. So there is no single GB day-ahead price, and when two
          auctions diverge, traders buy on the cheaper one and sell on the other, which pulls prices back together.
        </li>
      </ul>

      <h2>What it changes on a desk</h2>
      <ul>
        <li>
          Every trade, whatever the product, has to be turned into <b>volumes per SP</b> and notified to Elexon: an ECVN
          for a fixed volume in MWh, an MVRN for a share of a unit's metered output (typical of pay-as-produced{" "}
          <NL slug="ppa">PPAs</NL>).
        </li>
        <li>
          Imbalances are measured and settled <b>SP by SP</b>, at a <NL slug="cash-out">System Price</NL> specific to
          each SP. Being long in SP35
          and short in SP36 doesn't net out within the block: they are two separate settlements.
        </li>
        <li>
          On clock-change days, anything that assumes 48 SPs a day (spreadsheets, evergreen notifications, volume
          calculations) needs checking.
        </li>
      </ul>
      <Related slug="contract-notification">
        The practical side of notifying SP by SP: ECVNs, MVRNs, notification agents and the Submission Deadline.
      </Related>
      <Facts lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const efaDay: NotionContent = {
  slug: "efa-day",
  minutes: 9,
  lede: {
    en: "GB power is traded in 4-hour EFA blocks that start at 23:00 the evening before, but everything is delivered and settled in 48 half-hour Settlement Periods that start at midnight.",
    fr: "L'électricité GB se trade en EFA blocks de 4 heures qui commencent à 23:00 la veille, mais tout se livre et se règle en 48 Settlement Periods d'une demi-heure qui commencent à minuit.",
  },
  prereqs: ["how-big-is-a-megawatt", "whos-who"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“EFA block 1 on 16 September starts at midnight on the 16th.”", fr: "« L'EFA block 1 du 16 septembre commence à minuit le 16. »" },
      truth: {
        en: "It starts at 23:00 on the 15th. The EFA day always begins the evening before.",
        fr: "Il commence à 23:00 le 15. L'EFA day commence toujours la veille au soir.",
      },
    },
    {
      myth: { en: "“A day always has 48 Settlement Periods.”", fr: "« Une journée compte toujours 48 Settlement Periods. »" },
      truth: {
        en: "46 on the spring clock change, 50 in autumn. A baseload deal delivers 23 or 25 hours on those days, not 24.",
        fr: "46 au passage à l'heure d'été, 50 à l'automne. Un contrat baseload livre 23 ou 25 heures ces jours-là, pas 24.",
      },
    },
    {
      myth: { en: "“Peak is always SP15 to SP38.”", fr: "« Le Peak, c'est toujours SP15 à SP38. »" },
      truth: {
        en: "Peak is always 07:00 to 19:00 local time, but on clock-change days the SP numbers shift: SP13 to SP36 in spring, SP17 to SP40 in autumn.",
        fr: "Le Peak, c'est toujours 07:00 à 19:00 heure locale, mais les jours de changement d'heure les numéros de SP se décalent : SP13 à SP36 au printemps, SP17 à SP40 à l'automne.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "On a normal day, which Settlement Periods make up EFA block 1?",
        fr: "Un jour normal, quelles Settlement Periods composent l'EFA block 1 ?",
      },
      a: {
        en: "SP47 and SP48 of the previous calendar day, then SP1 to SP6 of the day itself: 8 SPs, 4 hours.",
        fr: "Les SP47 et SP48 de la veille, puis SP1 à SP6 du jour même : 8 SP, 4 heures.",
      },
    },
    {
      q: {
        en: "How many MWh did a 10 MW baseload contract deliver on 25 October 2026?",
        fr: "Combien de MWh a livré un contrat baseload de 10 MW le 25 octobre 2026 ?",
      },
      a: {
        en: "250 MWh: it was the autumn clock change, so the day lasted 25 hours (50 SPs), and 10 MW × 25 h = 250 MWh.",
        fr: "250 MWh : c'était le passage à l'heure d'hiver, la journée a duré 25 heures (50 SP), et 10 MW × 25 h = 250 MWh.",
      },
    },
    {
      q: {
        en: "What local hours does EFA 4B cover, and which SPs is that on a normal day?",
        fr: "Quelles heures locales couvre l'EFA 4B, et quels SP cela représente-t-il un jour normal ?",
      },
      a: {
        en: "EFA 4 runs from 11:00 to 15:00, so 4B is the second half, 13:00 to 15:00: SP27 to SP30.",
        fr: "EFA 4 va de 11:00 à 15:00, donc 4B est la seconde moitié, de 13:00 à 15:00 : SP27 à SP30.",
      },
    },
  ],
};
