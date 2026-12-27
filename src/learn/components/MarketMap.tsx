import { useState } from "react";
import { findNotion } from "../catalog";
import { NOTIONS } from "../notions";
import { useT, type L } from "../prefs";
import { notionHref } from "../router";

type Zone = "market" | "lock" | "neso" | "elexon";

interface Station {
  id: string;
  zone: Zone;
  icon: string;
  name: L;
  when: L;
  sp35: L;
  short: L;
  what: L;
  counterparty: L;
  price: L;
  example: L;
  notions: string[];
}

// Timings follow the SP35 walk-through in the course notes (delivery
// 15 Jan 2027, 17:00–17:30 GMT). Exchange cut-offs vary by product: the notes
// flag them as "check the official specs".
const STATIONS: Station[] = [
  {
    id: "forward",
    zone: "market",
    icon: "📈",
    name: { en: "Forwards & futures", fr: "Forwards & futures" },
    when: { en: "Years to days ahead", fr: "Des années à quelques jours avant" },
    sp35: { en: "Weeks or months ahead", fr: "Des semaines ou des mois avant" },
    short: { en: "Lock in a price early", fr: "Fixer un prix tôt" },
    what: {
      en: "Standard products (seasons, months, weeks, EFA blocks) traded OTC through brokers or on an exchange. You fix a price long before delivery, without knowing the weather or the half-hourly shape.",
      fr: "Des produits standard (saisons, mois, semaines, blocs EFA) échangés en OTC via des brokers ou sur un exchange. On fixe un prix bien avant la livraison, sans connaître la météo ni la forme demi-horaire.",
    },
    counterparty: { en: "Any participant (bilateral OTC, or a clearing house on exchange)", fr: "N'importe quel participant (en bilatéral OTC, ou via la chambre de compensation sur exchange)" },
    price: { en: "Negotiated, trade by trade", fr: "Négocié, trade par trade" },
    example: {
      en: "Sell the EFA 5 block (15:00–19:00) or a longer product. That hedges the price, not the half-hourly shape.",
      fr: "Vendre le bloc EFA 5 (15:00–19:00) ou un produit plus long. Ça couvre le prix, pas la forme demi-horaire.",
    },
    notions: ["curve-market", "otc-vs-exchange"],
  },
  {
    id: "day-ahead",
    zone: "market",
    icon: "🔨",
    name: { en: "Day-ahead", fr: "Day-ahead" },
    when: { en: "D-1, morning to afternoon", fr: "J-1, du matin à l'après-midi" },
    sp35: { en: "14 Jan, 09:20 → 15:30", fr: "14 janv., 09:20 → 15:30" },
    short: { en: "Auctions the day before", fr: "Des enchères la veille" },
    what: {
      en: "Several competing auctions (EPEX, Nord Pool N2EX). Each one computes a single price per period by crossing supply and demand. Hourly auctions first (09:20, 09:50), then half-hourly ones (14:30, 15:30).",
      fr: "Plusieurs enchères concurrentes (EPEX, Nord Pool N2EX). Chacune calcule un prix unique par période en croisant l'offre et la demande. D'abord les enchères horaires (09:20, 09:50), puis les demi-horaires (14:30, 15:30).",
    },
    counterparty: { en: "The whole market, through the auction", fr: "Tout le marché, via l'enchère" },
    price: { en: "Pay-as-clear: one clearing price per period and per auction", fr: "Pay-as-clear : un prix d'équilibre par période et par enchère" },
    example: {
      en: "Sell the 17:00–18:00 hour (SP35 + SP36) at 09:20, then SP35 on its own in the half-hourly auctions.",
      fr: "Vendre l'heure 17:00–18:00 (SP35 + SP36) à 09:20, puis SP35 seule dans les enchères demi-horaires.",
    },
    notions: ["spot-da-id", "spot-auctions", "reference-prices"],
  },
  {
    id: "intraday",
    zone: "market",
    icon: "🔄",
    name: { en: "Intraday", fr: "Intraday" },
    when: { en: "D-1 evening to H-1", fr: "De J-1 au soir jusqu'à H-1" },
    sp35: { en: "14 Jan 17:30 → 15 Jan ~16:00", fr: "14 janv. 17:30 → 15 janv. ~16:00" },
    short: { en: "Adjust to the forecast", fr: "Corriger avec la prévision" },
    what: {
      en: "Two intraday auctions (IDA1 at D-1 17:30, IDA2 at D 08:00), then continuous trading: order against order, at any time. On exchange, contracts close about 15 minutes before Gate Closure; OTC trading can go on until Gate Closure.",
      fr: "Deux enchères intraday (IDA1 à J-1 17:30, IDA2 à J 08:00), puis le continu : ordre contre ordre, à tout moment. Sur exchange, les contrats ferment environ 15 minutes avant la Gate Closure ; en OTC, on peut trader jusqu'à la Gate Closure.",
    },
    counterparty: { en: "The whole market", fr: "Tout le marché" },
    price: { en: "Continuous: each trade at its own price. IDAs: pay-as-clear", fr: "Continu : chaque trade à son prix. IDA : pay-as-clear" },
    example: {
      en: "The wind forecast drops: buy back a few MWh so as not to end up short.",
      fr: "La prévision de vent baisse : racheter quelques MWh pour ne pas finir short.",
    },
    notions: ["spot-da-id", "spot-continuous"],
  },
  {
    id: "gate-closure",
    zone: "lock",
    icon: "🔒",
    name: { en: "Gate Closure", fr: "Gate Closure" },
    when: { en: "H-1", fr: "H-1" },
    sp35: { en: "15 Jan, 16:00", fr: "15 janv., 16:00" },
    short: { en: "The physical plan is locked", fr: "Le plan physique est figé" },
    what: {
      en: "One hour before the period, the PN becomes the FPN and the bid-offer data are locked. The market can no longer change what the asset will physically do: NESO takes over.",
      fr: "Une heure avant la période, le PN devient le FPN et les bids et offers sont figés. Le marché ne peut plus changer ce que l'actif va physiquement faire : NESO prend la main.",
    },
    counterparty: { en: "None: it's a lock, not a market", fr: "Aucune : c'est un verrou, pas un marché" },
    price: { en: "None", fr: "Aucun" },
    example: {
      en: "Send an FPN that matches the best forecast, and a negative bid in case NESO wants to turn the farm down.",
      fr: "Envoyer un FPN qui colle à la meilleure prévision, et un bid négatif au cas où NESO voudrait baisser le parc.",
    },
    notions: ["fpn", "bod-ladder", "bmu-parameters"],
  },
  {
    id: "bm",
    zone: "neso",
    icon: "🎛️",
    name: { en: "Balancing Mechanism", fr: "Balancing Mechanism" },
    when: { en: "H-1 to the end of the period", fr: "De H-1 à la fin de la période" },
    sp35: { en: "16:00 → 17:30", fr: "16:00 → 17:30" },
    short: { en: "NESO alone at the controls", fr: "NESO seul aux commandes" },
    what: {
      en: "NESO accepts bids and offers (BOAs) to balance the system and manage network constraints. Contracts can still be notified to Elexon until the Submission Deadline, at the start of the period: they change your cash-out exposure, not your output.",
      fr: "NESO accepte des bids et des offers (BOA) pour équilibrer le système et gérer les contraintes réseau. Les contrats peuvent encore être notifiés à Elexon jusqu'à la Submission Deadline, au début de la période : ils changent ton exposition au cash-out, pas ta production.",
    },
    counterparty: { en: "NESO only", fr: "NESO uniquement" },
    price: { en: "Pay-as-bid: each BOA at the price of its pair", fr: "Pay-as-bid : chaque BOA au prix de sa paire" },
    example: {
      en: "If NESO needs less generation, it accepts the farm's bid: the farm turns down, is paid its (negative) bid, and that volume leaves its imbalance.",
      fr: "Si NESO a besoin de moins de production, il accepte le bid du parc : le parc baisse, touche son bid (négatif), et ce volume sort de son imbalance.",
    },
    notions: ["bm-step-by-step", "bm-concept", "boas", "constraints", "contract-notification"],
  },
  {
    id: "delivery",
    zone: "neso",
    icon: "⚡",
    name: { en: "Delivery", fr: "Livraison" },
    when: { en: "The period itself (30 min)", fr: "La période elle-même (30 min)" },
    sp35: { en: "17:00–17:30", fr: "17:00–17:30" },
    short: { en: "The meter runs", fr: "Le compteur tourne" },
    what: {
      en: "Output is metered over the half-hour. NESO keeps acting in real time, including through ancillary services (frequency response, reserve).",
      fr: "La production est mesurée sur la demi-heure. NESO continue d'agir en temps réel, y compris via les ancillary services (réponse en fréquence, réserve).",
    },
    counterparty: { en: "The grid", fr: "Le réseau" },
    price: { en: "No new price: you deliver", fr: "Pas de nouveau prix : on livre" },
    example: {
      en: "The wind eases: the farm produces 45 MWh after selling 50.",
      fr: "Le vent faiblit : le parc produit 45 MWh alors qu'il en a vendu 50.",
    },
    notions: ["efa-day", "frequency", "ancillary-services", "frequency-response"],
  },
  {
    id: "imbalance",
    zone: "elexon",
    icon: "🧾",
    name: { en: "Imbalance & cash-out", fr: "Imbalance & cash-out" },
    when: { en: "After the period", fr: "Après la période" },
    sp35: { en: "~17:45, then revised", fr: "~17:45, puis révisé" },
    short: { en: "Elexon settles the gaps", fr: "Elexon règle les écarts" },
    what: {
      en: "Elexon compares metered volume with notified contracts, adjusted for BM volumes. What's left is settled at the System Price: long positions receive it, short ones pay it. The first price is indicative and revised in later settlement runs.",
      fr: "Elexon compare le volume mesuré aux contrats notifiés, corrigés des volumes BM. Le reste est réglé au System Price : les positions longues le touchent, les courtes le paient. Le premier prix est indicatif, révisé lors des settlement runs suivants.",
    },
    counterparty: { en: "Elexon settles; it isn't a market", fr: "Elexon règle ; ce n'est pas un marché" },
    price: { en: "System Price (cash-out): one price per period", fr: "System Price (cash-out) : un prix unique par période" },
    example: {
      en: "45 − 50 = 5 MWh short, paid at the System Price.",
      fr: "45 − 50 = 5 MWh short, payés au System Price.",
    },
    notions: ["imbalance-settlement", "imbalance-volume", "cash-out", "imbalance-pricing"],
  },
];

const ZONES: { zone: Zone; col: string; label: L }[] = [
  { zone: "market", col: "1 / 7", label: { en: "The market: participants trade with each other", fr: "Le marché : les participants tradent entre eux" } },
  { zone: "lock", col: "7 / 9", label: { en: "Lock", fr: "Verrou" } },
  { zone: "neso", col: "9 / 13", label: { en: "NESO alone with the assets", fr: "NESO seul face aux actifs" } },
  { zone: "elexon", col: "13 / 15", label: { en: "Elexon settles", fr: "Elexon règle" } },
];

// Each station takes two grid columns, so a lane can stop half-way through
// one (contracts stop at the Submission Deadline, inside the BM window).
const LANES: { col: string; cls: string; label: L }[] = [
  {
    col: "1 / 10",
    cls: "lr-map-lane-contract",
    label: { en: "Contract position: built trade after trade, notified until the Submission Deadline", fr: "Position contractuelle : construite trade après trade, notifiée jusqu'à la Submission Deadline" },
  },
  {
    col: "7 / 13",
    cls: "lr-map-lane-fpn",
    label: { en: "Physical position (FPN): locked at H-1, moved only by BOAs", fr: "Position physique (FPN) : figée à H-1, modifiée seulement par les BOA" },
  },
  {
    col: "11 / 15",
    cls: "lr-map-lane-meter",
    label: { en: "Meter → imbalance = metered − contracts − BM", fr: "Compteur → imbalance = mesuré − contrats − BM" },
  },
];

export function MarketMap() {
  const t = useT();
  const [sel, setSel] = useState("forward");
  const [example, setExample] = useState(true);
  const st = STATIONS.find((s) => s.id === sel) ?? STATIONS[0];

  const pick = (id: string) => {
    setSel(id);
    if (window.matchMedia("(max-width: 720px)").matches) {
      document.getElementById("lr-map-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <section className="lr-map" aria-label={t({ en: "The journey of a MWh", fr: "Le parcours d'un MWh" })}>
      <div className="lr-map-top">
        <p className="lr-map-hint">
          {t({
            en: "Seven moments, from the forward curve to cash-out. Click one to see who you trade with and how the price is set.",
            fr: "Sept moments, de la courbe forward au cash-out. Clique sur l'un d'eux pour voir avec qui tu trades et comment se fixe le prix.",
          })}
        </p>
        <button className={example ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setExample(!example)}>
          {t({ en: "Example: a wind farm selling SP35", fr: "Exemple : un parc éolien qui vend SP35" })}
        </button>
      </div>

      <div className="lr-map-grid">
        {ZONES.map((z) => (
          <div key={z.zone} className={`lr-map-zone lr-map-zone-${z.zone}`} style={{ gridColumn: z.col }}>
            {t(z.label)}
          </div>
        ))}
        <div className="lr-map-rail" aria-hidden="true" />
        {STATIONS.map((s, i) => (
          <button
            key={s.id}
            className={`lr-map-stop lr-map-stop-${s.zone}${s.id === sel ? " lr-map-stop-on" : ""}`}
            style={{ gridColumn: `${2 * i + 1} / ${2 * i + 3}` }}
            onClick={() => pick(s.id)}
            aria-pressed={s.id === sel}
          >
            <span className="lr-map-dot">{s.icon}</span>
            <span className="lr-map-name">{t(s.name)}</span>
            <span className="lr-map-when">{t(example ? s.sp35 : s.when)}</span>
            <span className="lr-map-short">{t(s.short)}</span>
          </button>
        ))}
        {LANES.map((l) => (
          <div key={l.cls} className={`lr-map-lane ${l.cls}`} style={{ gridColumn: l.col }}>
            {t(l.label)}
          </div>
        ))}
      </div>
      <div className="lr-map-scale">
        <span>{t({ en: "Years ahead", fr: "Des années avant" })}</span>
        <span className="lr-map-scale-arrow" aria-hidden="true" />
        <span>{t({ en: "the half-hour", fr: "la demi-heure" })}</span>
        <span className="lr-map-scale-note">{t({ en: "(non-linear scale)", fr: "(échelle non linéaire)" })}</span>
      </div>

      <div id="lr-map-detail" className={`lr-map-detail lr-map-detail-${st.zone}`}>
        <div className="lr-map-detail-head">
          <span className="lr-map-detail-icon">{st.icon}</span>
          <div>
            <h3>{t(st.name)}</h3>
            <div className="lr-map-detail-when">
              {t(st.when)}
              {example && <> · SP35 : {t(st.sp35)}</>}
            </div>
          </div>
        </div>
        <p>{t(st.what)}</p>
        <dl className="lr-map-facts">
          <div>
            <dt>{t({ en: "Who's on the other side", fr: "Qui est en face" })}</dt>
            <dd>{t(st.counterparty)}</dd>
          </div>
          <div>
            <dt>{t({ en: "How the price is set", fr: "Comment se fixe le prix" })}</dt>
            <dd>{t(st.price)}</dd>
          </div>
        </dl>
        {example && (
          <div className="lr-map-example">
            <strong>{t({ en: "The wind farm, for SP35:", fr: "Le parc éolien, pour SP35 :" })}</strong> {t(st.example)}
          </div>
        )}
        <div className="lr-map-links">
          {st.notions.map((slug) => {
            const f = findNotion(slug);
            if (!f) return null;
            const ready = slug in NOTIONS;
            return ready ? (
              <a key={slug} href={notionHref(slug)} className="lr-map-link">
                {t(f.notion.title)} →
              </a>
            ) : (
              <span key={slug} className="lr-map-link lr-map-link-soon">
                {t(f.notion.title)} <em>{t({ en: "soon", fr: "bientôt" })}</em>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
