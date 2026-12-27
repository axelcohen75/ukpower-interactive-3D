import { useState } from "react";
import { useT, type L } from "../prefs";

// Who acts, and when, after a large generator trips. Speeds and durations come
// from NESO's service pages (DC/DM/DR, Quick and Slow Reserve) and, for
// Balancing Reserve, from its 2024 design (ramp within 10 min, up to 30 min).
// Bars run from "full delivery reached" to "maximum delivery duration".

interface Service {
  id: string;
  name: L;
  start: number; // seconds
  end: number; // seconds
  kind: "physics" | "response" | "reserve" | "bm";
  note: L;
}

const SERVICES: Service[] = [
  {
    id: "inertia",
    name: { en: "Inertia", fr: "Inertie" },
    start: 0.1,
    end: 5,
    kind: "physics",
    note: { en: "Physics, not a contract: spinning machines slow the fall for a few seconds.", fr: "De la physique, pas un contrat : les machines qui tournent freinent la chute quelques secondes." },
  },
  {
    id: "dc",
    name: { en: "Dynamic Containment", fr: "Dynamic Containment" },
    start: 1,
    end: 15 * 60,
    kind: "response",
    note: { en: "Post-fault. Full power within 1 s, held up to 15 min.", fr: "Post-fault. Pleine puissance en 1 s, tenue jusqu'à 15 min." },
  },
  {
    id: "dm",
    name: { en: "Dynamic Moderation", fr: "Dynamic Moderation" },
    start: 1,
    end: 30 * 60,
    kind: "response",
    note: { en: "Pre-fault, for volatile periods. 1 s, up to 30 min.", fr: "Pre-fault, pour les périodes volatiles. 1 s, jusqu'à 30 min." },
  },
  {
    id: "dr",
    name: { en: "Dynamic Regulation", fr: "Dynamic Regulation" },
    start: 10,
    end: 60 * 60,
    kind: "response",
    note: { en: "Pre-fault, the slow staple. 10 s, up to 60 min.", fr: "Pre-fault, le service de fond. 10 s, jusqu'à 60 min." },
  },
  {
    id: "qr",
    name: { en: "Quick Reserve", fr: "Quick Reserve" },
    start: 60,
    end: 15 * 60,
    kind: "reserve",
    note: { en: "Full power 1 min after the instruction, then handed over to slower reserve.", fr: "Pleine puissance 1 min après l'instruction, puis relayée par une réserve plus lente." },
  },
  {
    id: "br",
    name: { en: "Balancing Reserve", fr: "Balancing Reserve" },
    start: 10 * 60,
    end: 40 * 60,
    kind: "reserve",
    note: { en: "Headroom booked day-ahead, used through the BM: ramp within 10 min, up to 30 min.", fr: "Marge réservée la veille, utilisée via le BM : rampe en 10 min, jusqu'à 30 min." },
  },
  {
    id: "sr",
    name: { en: "Slow Reserve", fr: "Slow Reserve" },
    start: 15 * 60,
    end: 45 * 60,
    kind: "reserve",
    note: { en: "Brings frequency back to ±0.2 Hz within 15 min of the loss, held up to 30 min.", fr: "Ramène la fréquence à ±0.2 Hz dans les 15 min suivant la perte, tenue jusqu'à 30 min." },
  },
  {
    id: "bm",
    name: { en: "Balancing Mechanism", fr: "Balancing Mechanism" },
    start: 5 * 60,
    end: 2 * 3600,
    kind: "bm",
    note: { en: "Bids and offers accepted unit by unit, to replace the lost energy and free the fast services.", fr: "Bids et offers acceptés unité par unité, pour remplacer l'énergie perdue et libérer les services rapides." },
  },
];

interface Stop {
  t: number;
  label: string;
  freq: L;
  text: L;
}

const STOPS: Stop[] = [
  {
    t: 0.2,
    label: "0.2 s",
    freq: { en: "falling", fr: "en chute" },
    text: {
      en: "A 1,000 MW plant trips. Nothing has been instructed yet: frequency starts to fall, slowed only by the inertia of the machines still spinning.",
      fr: "Une centrale de 1 000 MW décroche. Rien n'a encore été commandé : la fréquence commence à baisser, freinée seulement par l'inertie des machines qui tournent.",
    },
  },
  {
    t: 1,
    label: "1 s",
    freq: { en: "below 49.8 Hz", fr: "sous 49.8 Hz" },
    text: {
      en: "Frequency has left the ±0.2 Hz operational band, so Dynamic Containment fires: batteries reach full power within one second, automatically, with no phone call from NESO.",
      fr: "La fréquence est sortie de la bande opérationnelle ±0.2 Hz, donc la Dynamic Containment se déclenche : les batteries atteignent leur pleine puissance en une seconde, automatiquement, sans appel de NESO.",
    },
  },
  {
    t: 10,
    label: "10 s",
    freq: { en: "fall stopped", fr: "chute arrêtée" },
    text: {
      en: "Dynamic Regulation and the mandatory response of large plants (10 to 30 s) add up. The goal is met if frequency stays above 49.5 Hz, the statutory floor.",
      fr: "La Dynamic Regulation et la réponse obligatoire des grosses centrales (10 à 30 s) s'ajoutent. L'objectif est tenu si la fréquence reste au-dessus de 49.5 Hz, le plancher réglementaire.",
    },
  },
  {
    t: 60,
    label: "1 min",
    freq: { en: "recovering", fr: "en remontée" },
    text: {
      en: "Quick Reserve units, instructed by NESO, reach full power one minute later. They start replacing the lost energy, so the response assets can ease off.",
      fr: "Les unités de Quick Reserve, instruites par NESO, atteignent leur pleine puissance une minute plus tard. Elles commencent à remplacer l'énergie perdue, pour que les services de réponse puissent relâcher.",
    },
  },
  {
    t: 15 * 60,
    label: "15 min",
    freq: { en: "within ±0.2 Hz", fr: "dans ±0.2 Hz" },
    text: {
      en: "Dynamic Containment reaches its 15-minute limit. Slow Reserve must have brought frequency back inside ±0.2 Hz within 15 minutes of the loss.",
      fr: "La Dynamic Containment atteint sa limite de 15 minutes. La Slow Reserve doit avoir ramené la fréquence dans ±0.2 Hz dans les 15 minutes suivant la perte.",
    },
  },
  {
    t: 40 * 60,
    label: "40 min",
    freq: { en: "back near 50 Hz", fr: "proche de 50 Hz" },
    text: {
      en: "NESO rebalances with Balancing Reserve and BM offers. The fast services are released and their batteries recharge, ready for the next incident.",
      fr: "NESO rééquilibre avec la Balancing Reserve et des offers du BM. Les services rapides sont libérés et leurs batteries se rechargent, prêtes pour le prochain incident.",
    },
  },
];

const T_MIN = 0.1;
const T_MAX = 2 * 3600;

function fmt(s: number) {
  if (s < 1) return `${s} s`;
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.round(s / 60)} min`;
  return `${s / 3600} h`;
}

export function ResponseTimelineWidget() {
  const t = useT();
  const [stop, setStop] = useState(1);
  const [sel, setSel] = useState("dc");
  const cur = STOPS[stop];
  const svc = SERVICES.find((s) => s.id === sel) ?? SERVICES[1];

  const W = 640;
  const ROW = 26;
  const PL = 150;
  const PR = 14;
  const PT = 10;
  const H = PT + SERVICES.length * ROW + 30;
  const lx = (s: number) => PL + ((Math.log10(s) - Math.log10(T_MIN)) / (Math.log10(T_MAX) - Math.log10(T_MIN))) * (W - PL - PR);
  const ticks = [0.1, 1, 10, 60, 600, 3600];

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "A 1,000 MW plant trips: who acts, and when?", fr: "Une centrale de 1 000 MW décroche : qui agit, et quand ?" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Move through time after the loss (log scale: each step is ten times longer). Click a service to see what it does.",
          fr: "Avance dans le temps après la perte (échelle log : chaque graduation est dix fois plus longue). Clique sur un service pour voir son rôle.",
        })}
      </p>
      <div className="lr-controls lr-controls-1">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Time since the trip", fr: "Temps depuis le décrochage" })}</span>
            <strong>
              {cur.label} · {t(cur.freq)}
            </strong>
          </span>
          <input type="range" min={0} max={STOPS.length - 1} step={1} value={stop} onChange={(e) => setStop(Number(e.target.value))} />
        </label>
      </div>
      <div className="lr-chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="lr-chart" role="img" aria-label={t({ en: "Timeline of frequency services", fr: "Chronologie des services de fréquence" })}>
          {ticks.map((s) => (
            <g key={s}>
              <line x1={lx(s)} x2={lx(s)} y1={PT} y2={H - 26} className="lr-grid" />
              <text x={lx(s)} y={H - 10} className="lr-axis" textAnchor={s === ticks[0] ? "start" : "middle"}>
                {fmt(s)}
              </text>
            </g>
          ))}
          {SERVICES.map((s, i) => {
            const y = PT + i * ROW;
            const active = cur.t >= s.start && cur.t <= s.end;
            const on = s.id === sel;
            return (
              <g key={s.id} className="lr-rt-row" onClick={() => setSel(s.id)} style={{ cursor: "pointer" }}>
                <rect x={0} y={y} width={W} height={ROW} fill="transparent" />
                <text x={PL - 10} y={y + ROW / 2 + 4} textAnchor="end" className={on ? "lr-rt-label lr-rt-label-on" : "lr-rt-label"}>
                  {t(s.name)}
                </text>
                <rect
                  x={lx(s.start)}
                  y={y + 6}
                  width={Math.max(lx(s.end) - lx(s.start), 3)}
                  height={ROW - 12}
                  rx={5}
                  className={`lr-rt-bar lr-rt-${s.kind}${active ? " lr-rt-active" : ""}${on ? " lr-rt-on" : ""}`}
                />
              </g>
            );
          })}
          <line x1={lx(cur.t)} x2={lx(cur.t)} y1={PT - 4} y2={H - 26} className="lr-rt-cursor" />
        </svg>
      </div>
      <p className="lr-rt-story">{t(cur.text)}</p>
      <div className="lr-rt-detail">
        <strong>{t(svc.name)}</strong> · {t(svc.note)}
      </div>
      <figcaption className="lr-widget-note">
        {t({
          en: "Bars run from full delivery to the maximum delivery duration. Speeds and durations from NESO's service pages; Balancing Reserve from its 2024 design; the BM bar is indicative. A real event depends on how much response is held and on system inertia.",
          fr: "Chaque barre va de la pleine puissance à la durée maximale de livraison. Vitesses et durées tirées des pages de service NESO ; la Balancing Reserve, de son design de 2024 ; la barre du BM est indicative. Un vrai incident dépend du volume de réponse détenu et de l'inertie du système.",
        })}
      </figcaption>
    </figure>
  );
}
