/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, RealWorld, Warning } from "../components/blocks";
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

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <h2>La structure de l'EFA day</h2>
        <ul>
          <li>
            L'EFA (Electricity Forward Agreement) day est l'horloge standard sur laquelle sont construits les produits
            power GB.
          </li>
          <li>
            Il commence à <b>23:00 la veille</b> et se découpe en <b>six blocs de 4 heures</b>, les <b>EFA blocks</b>.
            Ainsi, <i>l'EFA block 1 du 16 septembre court de 23:00 le 15 à 03:00 le 16.</i>
          </li>
          <li>
            Chaque bloc se divise en deux <b>sous-blocs A/B</b> de 2 heures.
          </li>
        </ul>
        <BlocksTable lang={lang} />

        <h2>Les Settlement Periods</h2>
        <ul>
          <li>
            Le règlement fonctionne sur <b>48 Settlement Periods (SP)</b> d'une demi-heure, de minuit à minuit, en heure
            locale.
          </li>
          <li>
            Un EFA day couvre donc 48 SP à cheval sur deux jours calendaires : <b>EFA 1 commence par les SP47 et SP48 de la
            veille</b>, puis SP1 à SP46 du jour même. Les SP47 et SP48 du jour appartiennent à l'EFA day suivant.
          </li>
        </ul>
        <EfaDayWidget />

        <h2>Les produits standards</h2>
        <ul>
          <li>
            <b>Baseload</b> : les 6 blocs, de 23:00 à 23:00 (24 h un jour normal).
          </li>
          <li>
            <b>Peak</b> : EFA 3 à 5, soit de 07:00 à 19:00 (12 h, SP15 à SP38 un jour normal), en général sur les jours
            ouvrés.
          </li>
          <li>
            <b>Overnight</b> : EFA 1 et 2, soit de 23:00 à 07:00.
          </li>
          <li>En plus fin : un EFA block, un sous-bloc A/B, une heure, voire un seul SP.</li>
        </ul>
        <ClockChangeWarning lang={lang} />
        <p>
          Conséquence concrète : un contrat baseload de 10 MW livre <b>230 MWh</b> le jour du passage à l'heure d'été et{" "}
          <b>250 MWh</b> à l'automne, au lieu de 240. Et les numéros de SP du Peak se décalent (SP13 à SP36 au printemps,
          SP17 à SP40 à l'automne).
        </p>
        <Real lang={lang} />

        <h2>Granularité et proximité de la livraison</h2>
        <ul>
          <li>
            Les gros produits (baseload, peak…) se tradent plutôt sur les marchés <b>forward/futures</b>.
          </li>
          <li>
            Les produits plus fins (un EFA block, un sous-bloc A/B, une heure, voire une demi-heure) se tradent{" "}
            <b>plus près du temps réel</b>, à mesure que les prévisions de demande s'affinent. Ils existent en <b>OTC</b>{" "}
            et sur les <b>exchanges</b> (EPEX, Nord Pool), qui organisent des enchères horaires et semi-horaires ainsi que
            du trading intraday continu.
          </li>
        </ul>

        <h2>Pourquoi c'est important au quotidien</h2>
        <ul>
          <li>Les contrats sont notifiés à Elexon SP par SP, quelle que soit la façon dont ils ont été tradés.</li>
          <li>
            Les imbalances sont mesurées et réglées par SP : être long sur un SP et short sur le suivant ne se compense
            pas au sein du bloc.
          </li>
        </ul>
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <h2>Structure of the EFA day</h2>
      <ul>
        <li>The EFA (Electricity Forward Agreement) day is the standard clock GB power products are built around.</li>
        <li>
          It starts at <b>23:00 the previous evening</b> and is split into <b>six 4-hour blocks</b>, called{" "}
          <b>EFA blocks</b>. So <i>EFA block 1 on 16 September actually runs from 23:00 on the 15th to 03:00 on the 16th.</i>
        </li>
        <li>
          Each block splits into two 2-hour <b>A/B sub-blocks</b>.
        </li>
      </ul>
      <BlocksTable lang={lang} />

      <h2>Settlement Periods</h2>
      <ul>
        <li>
          Settlement runs on <b>48 half-hour Settlement Periods (SPs)</b>, midnight to midnight, in local time.
        </li>
        <li>
          An EFA day therefore covers 48 SPs straddling two calendar days: <b>EFA 1 starts with SP47 and SP48 of the
          previous day</b>, then SP1 to SP46 of the day itself. That day's own SP47 and SP48 belong to the next EFA day.
        </li>
      </ul>
      <EfaDayWidget />

      <h2>Standard products</h2>
      <ul>
        <li>
          <b>Baseload</b>: all 6 blocks, from 23:00 to 23:00 (24h on a normal day).
        </li>
        <li>
          <b>Peak</b>: EFA 3 to 5, i.e. from 07:00 to 19:00 (12h, SP15 to SP38 on a normal day), typically for working
          days.
        </li>
        <li>
          <b>Overnight</b>: EFA 1 and 2, i.e. from 23:00 to 07:00.
        </li>
        <li>Finer still: a single EFA block, an A/B sub-block, an hour, or even a single SP.</li>
      </ul>
      <ClockChangeWarning lang={lang} />
      <p>
        In practice: a 10 MW baseload contract delivers <b>230 MWh</b> on the spring clock-change day and <b>250 MWh</b> in
        autumn, not 240. And Peak's SP numbers shift (SP13 to SP36 in spring, SP17 to SP40 in autumn).
      </p>
      <Real lang={lang} />

      <h2>How granularity relates to timing</h2>
      <ul>
        <li>
          Larger products (baseload, peak, etc.) are typically traded on <b>forward/futures markets</b>.
        </li>
        <li>
          Smaller, more granular products (single EFA blocks, A/B sub-blocks, single hours, or even single half-hours) are
          traded <b>closer to real time</b>, as demand forecasts get more accurate. They're available both <b>OTC</b> and
          on <b>exchanges</b> (EPEX, Nord Pool), which run hourly and half-hourly auctions and continuous intraday
          trading.
        </li>
      </ul>

      <h2>Why it matters day to day</h2>
      <ul>
        <li>Contracts are notified to Elexon SP by SP, however they were traded.</li>
        <li>
          Imbalances are measured and settled per SP: being long in one SP and short in the next doesn't net out within the
          block.
        </li>
      </ul>
      <Facts lang={lang} />
    </>
  );
}

export const efaDay: NotionContent = {
  slug: "efa-day",
  minutes: 6,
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
