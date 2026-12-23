/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Fact, KeyIdea, NL, Related, Sources, Warning } from "../components/blocks";
import { BoaWidget } from "../widgets/BoaWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";
import { SRC } from "./bmShared";

function DatasetTable({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string][] = fr
    ? [
        ["Accept ID / Accept time", "Identifiant de la BOA et heure d'émission par NESO"],
        ["From time / level → To time / level", "Un segment de la trajectoire (spot point à spot point), en MW et en UTC"],
        ["SO flag", "False : action d'équilibre énergétique (surplus ou manque national). True : action potentiellement prise pour une raison système (contrainte réseau, tension, stabilité locale)"],
        ["STOR provider flag", "L'action vient d'une unité qui fournit de la Short Term Operating Reserve, une réserve contractée à l'avance par NESO"],
      ]
    : [
        ["Accept ID / Accept time", "BOA identifier and the time NESO issued it"],
        ["From time / level → To time / level", "One segment of the trajectory (spot point to spot point), in MW and UTC"],
        ["SO flag", "False: an energy balancing action (national surplus or shortfall). True: an action potentially taken for system reasons (network constraint, voltage, local stability)"],
        ["STOR provider flag", "The action comes from a unit providing Short Term Operating Reserve, reserve contracted in advance by NESO"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th>{fr ? "Champ" : "Field"}</th>
            <th>{fr ? "Sens" : "Meaning"}</th>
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

function Simple({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr ? (
          <>
            Une <b>Bid-Offer Acceptance</b> (BOA) est l'instruction que NESO envoie à un BMU quand il accepte un bid ou une
            offer. Elle ne dit pas « baisse de 20 MW » : elle fixe une <b>trajectoire</b>, une suite de <b>spot points</b>{" "}
            (niveau en MW + heure) que l'unité doit suivre.
          </>
        ) : (
          <>
            A <b>Bid-Offer Acceptance</b> (BOA) is the instruction NESO sends a BMU when it accepts a bid or an offer. It
            doesn't say "reduce by 20 MW": it sets a <b>trajectory</b>, a series of <b>spot points</b> (MW level + time) the
            unit must follow.
          </>
        )}
      </p>
      <BoaWidget />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Le volume accepté est l'écart entre cette trajectoire (la <b>BOAL</b>) et le <b>FPN</b>, payé au prix de la
              paire utilisée. <b>Livrée correctement, la BOA ne crée aucune imbalance</b> ; sinon, l'écart part au cash-out.
            </>
          ) : (
            <>
              The accepted volume is the gap between this trajectory (the <b>BOAL</b>) and the <b>FPN</b>, paid at the price
              of the pair used. <b>Delivered correctly, the BOA creates no imbalance</b>; otherwise the gap goes to cash-out.
            </>
          )}
        </p>
      </KeyIdea>
      <Related slug="bod-ladder">
        {fr
          ? "Le prix payé pour chaque MWh de la BOA vient de la paire du BOD dans laquelle tombe l'écart au FPN."
          : "The price paid for each MWh of the BOA comes from the BOD pair the deviation from the FPN falls into."}
      </Related>
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <h2>{fr ? "Comment une BOA fonctionne" : "How a BOA works"}</h2>
      <ul>
        {fr ? (
          <>
            <li>Émise après la Gate Closure, électroniquement et directement au BMU, qui la confirme (BSC, Section Q 5.1).</li>
            <li>
              Elle contient des <b>spot points</b> : le niveau en MW à atteindre et l'heure à laquelle NESO veut que l'unité
              y soit. Entre deux points, la production suit une rampe, dans la limite des taux de rampe déclarés.
            </li>
            <li>Elle peut démarrer en milieu de SP et en couvrir plusieurs : son volume est alors réparti entre elles (Section Q 5.1.8).</li>
            <li>
              Elle revient en général au FPN à la fin, pour que l'écart ne se reporte pas sur la SP suivante sans nouvelle
              instruction.
            </li>
          </>
        ) : (
          <>
            <li>Issued after Gate Closure, electronically and directly to the BMU, which confirms it (BSC, Section Q 5.1).</li>
            <li>
              It carries <b>spot points</b>: the MW level to reach and the time NESO wants the unit to be there. Between two
              points, output ramps within the declared ramp rates.
            </li>
            <li>It can start mid-SP and cover several SPs: its volume is then split between them (Section Q 5.1.8).</li>
            <li>It usually returns to the FPN at the end, so the deviation doesn't carry into the next SP without a new instruction.</li>
          </>
        )}
      </ul>
      <h2>{fr ? "La BOAL : le niveau instruit" : "The BOAL: the instructed level"}</h2>
      <ul>
        {fr ? (
          <>
            <li>
              La <b>BOAL</b> (Bid-Offer Acceptance Level) est le niveau en MW que NESO demande à chaque instant, toutes BOA
              confondues. Sans BOA, <b>BOAL = FPN</b>.
            </li>
            <li>
              <b>Les BOA ne s'additionnent pas</b> : chaque nouvelle BOA <b>remplace</b> la trajectoire précédente à partir
              de son début.
            </li>
            <li>
              Usages : volume BM = l'aire entre la BOAL et le FPN ; la livraison se vérifie en comparant le compteur à la
              BOAL.
            </li>
          </>
        ) : (
          <>
            <li>
              The <b>BOAL</b> (Bid-Offer Acceptance Level) is the MW level NESO asks for at each moment, all BOAs considered.
              With no BOA, <b>BOAL = FPN</b>.
            </li>
            <li>
              <b>BOAs don't add up</b>: each new BOA <b>replaces</b> the previous trajectory from its start time.
            </li>
            <li>Uses: BM volume = area between BOAL and FPN; delivery is checked by comparing the meter with the BOAL.</li>
          </>
        )}
      </ul>
      <BoaWidget />
      <h2>{fr ? "Lire les données d'acceptation" : "Reading the acceptance data"}</h2>
      <DatasetTable lang={lang} />
      <p>
        {fr ? (
          <>
            Pendant les fenêtres de disponibilité STOR, ces actions sont repricées au plus haut entre leur prix
            d'utilisation et le prix de rareté, pour qu'une réserve payée d'avance ne fasse pas baisser le cash-out quand le
            système est tendu (voir <NL slug="imbalance-pricing">prix d'imbalance</NL>).
          </>
        ) : (
          <>
            During STOR availability windows, these actions are repriced at the higher of their utilisation price and the
            scarcity price, so that pre-paid reserve doesn't drag cash-out down when the system is tight (see{" "}
            <NL slug="imbalance-pricing">imbalance pricing</NL>).
          </>
        )}
      </p>
      <h2>{fr ? "Livraison et non-livraison" : "Delivery and non-delivery"}</h2>
      <ul>
        {fr ? (
          <>
            <li>Livrée correctement : le volume BOA est neutralisé et payé au prix bid/offer ; imbalance nulle pour cette partie.</li>
            <li>Non livrée : l'écart est une imbalance réglée au <NL slug="cash-out">cash-out</NL>, et des ajustements de non-livraison peuvent réduire le paiement BM.</li>
            <li>
              Exemple : vendu 50 MWh, offer acceptée de +5 MWh, mesuré 53 MWh, donc 53 − 50 − 5 = <b>−2 MWh short</b>.
              Une offer acceptée peut quand même te laisser short.
            </li>
          </>
        ) : (
          <>
            <li>Delivered correctly: the BOA volume is neutralised and paid at the bid/offer price; zero imbalance on that part.</li>
            <li>Not delivered: the shortfall is an imbalance settled at <NL slug="cash-out">cash-out</NL>, and non-delivery adjustments can cut the BM payment.</li>
            <li>
              Example: sold 50 MWh, +5 MWh offer accepted, 53 MWh metered, so 53 − 50 − 5 = <b>−2 MWh short</b>. An accepted
              offer can still leave you short.
            </li>
          </>
        )}
      </ul>
      <Warning title={fr ? "♻️ Côté renouvelables" : "♻️ For renewables"}>
        <ul>
          {fr ? (
            <>
              <li>Les BOA sur l'éolien et le solaire sont presque toujours des bids : du curtailment, souvent pour des contraintes (SO flag), par exemple du vent écossais la nuit.</li>
              <li>La livraison dépend de la météo après la BOA : si le vent tombe sous le niveau instruit, l'unité livre moins que prévu.</li>
              <li>Le paiement de curtailment dépend du FPN : un FPN sous-estimé veut dire un volume accepté plus petit, donc moins de compensation.</li>
            </>
          ) : (
            <>
              <li>BOAs on wind and solar are almost always bids: curtailment, often for constraints (SO flag), for example Scottish wind at night.</li>
              <li>Delivery depends on the weather after the BOA: if the wind drops below the instructed level, the unit under-delivers.</li>
              <li>The curtailment payment depends on the FPN: an understated FPN means a smaller accepted volume, so less compensation.</li>
            </>
          )}
        </ul>
      </Warning>
      <h2>{fr ? "Skip rates : quand NESO ne prend pas le moins cher" : "Skip rates: when NESO doesn't take the cheapest"}</h2>
      <p>
        {fr
          ? "NESO définit un « skip » comme une décision de dispatch non économique : une BOA émise à un prix plus élevé qu'une autre action qui aurait pu être prise. Certains skips s'expliquent (contrainte, vitesse, durée limitée d'une batterie), d'autres non. NESO publie des données de skip rates avec une méthodologie développée avec LCP Delta, et les nouveaux paramètres de GC0166 (MDO, MDB) visent justement à mieux utiliser les actifs à durée limitée."
          : "NESO defines a \"skip\" as a non-economic dispatch decision: a BOA issued at a higher price than another action that could have been taken. Some skips have a reason (constraint, speed, a battery's limited duration), others don't. NESO publishes skip rate data with a methodology developed with LCP Delta, and the new GC0166 parameters (MDO, MDB) aim precisely at making better use of limited-duration assets."}
      </p>
      <Related slug="constraints">
        {fr
          ? "Un SO flag à True signale souvent une contrainte réseau : la BOA a été choisie pour sa localisation, pas pour son prix."
          : "An SO flag set to True often signals a network constraint: the BOA was chosen for its location, not its price."}
      </Related>
      <Fact title={fr ? "Une acceptation, plusieurs SP" : "One acceptance, several SPs"}>
        <p>
          {fr
            ? "La BSC précise qu'une même acceptation peut porter sur plus d'une Settlement Period. Au règlement, son volume est découpé SP par SP, et chaque morceau est payé au prix de la paire de cette SP."
            : "The BSC states that one acceptance may relate to more than one Settlement Period. In settlement its volume is cut SP by SP, and each piece is paid at the price of that SP's pair."}
        </p>
      </Fact>
      <Sources items={[SRC.sectionQ, SRC.skip, SRC.insights]} />
    </>
  );
}

export const boas: NotionContent = {
  slug: "boas",
  minutes: 9,
  lede: {
    en: "A BOA is a trajectory, not a volume: spot points the unit must follow. The volume is the gap between that trajectory and the FPN, paid at the pair's price.",
    fr: "Une BOA est une trajectoire, pas un volume : des spot points que l'unité doit suivre. Le volume est l'écart entre cette trajectoire et le FPN, payé au prix de la paire.",
  },
  prereqs: ["fpn", "bod-ladder"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "\"Two BOAs add up.\"", fr: "« Deux BOA s'additionnent. »" },
      truth: {
        en: "A new BOA replaces the previous trajectory from its start time. The BOAL is always the latest instruction.",
        fr: "Une nouvelle BOA remplace la trajectoire précédente à partir de son début. La BOAL est toujours la dernière instruction.",
      },
    },
    {
      myth: { en: "\"Once a BOA is accepted, the money is locked in.\"", fr: "« Une fois la BOA acceptée, l'argent est acquis. »" },
      truth: {
        en: "Only if delivered. Any gap between meter and BOAL goes to cash-out, and non-delivery rules can cut the BM payment.",
        fr: "Seulement si elle est livrée. Tout écart entre le compteur et la BOAL part au cash-out, et des règles de non-livraison peuvent réduire le paiement BM.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "FPN 100 MW. BOA 1 sets 80 MW from 17:05; BOA 2 sets 60 MW from 17:15. What is the BOAL at 17:20?",
        fr: "FPN 100 MW. La BOA 1 fixe 80 MW dès 17:05 ; la BOA 2 fixe 60 MW dès 17:15. Quelle est la BOAL à 17:20 ?",
      },
      a: { en: "60 MW: BOA 2 replaced BOA 1 from 17:15.", fr: "60 MW : la BOA 2 a remplacé la BOA 1 à partir de 17:15." },
    },
    {
      q: {
        en: "A wind farm is bid down to 60 MW but the wind only gives 50 MW for 10 minutes. What happens?",
        fr: "Un parc est bidé à 60 MW mais le vent ne donne que 50 MW pendant 10 minutes. Que se passe-t-il ?",
      },
      a: {
        en: "It is 10 MW below the BOAL for 10 minutes (about 1.7 MWh short), settled at cash-out. The BOA itself is still paid.",
        fr: "Il est 10 MW sous la BOAL pendant 10 minutes (environ 1,7 MWh short), réglés au cash-out. La BOA elle-même reste payée.",
      },
    },
  ],
};
