import { useState } from "react";
import { useT, type L } from "../prefs";
import { MiniChart, type XY } from "./MiniChart";

interface Unit {
  label: L;
  start: number; // MW now
  mel: number;
  sel: number;
  ramp: number; // MW/min
  notice: number; // minutes (NTO, or NDZ when starting from zero)
  noticeName: string;
  cap?: number; // weather cap
  note: L;
}

const UNITS: Record<string, Unit> = {
  battery: {
    label: { en: "Battery 50 MW", fr: "Batterie 50 MW" },
    start: 0,
    mel: 50,
    sel: 0,
    ramp: 50,
    notice: 0,
    noticeName: "NTO",
    note: {
      en: "No notice, full power in about a minute: the battery's limit is MEL (and its state of charge), not speed.",
      fr: "Pas de préavis, pleine puissance en une minute environ : la limite de la batterie, c'est le MEL (et son état de charge), pas la vitesse.",
    },
  },
  ccgtOn: {
    label: { en: "CCGT running at 400 MW", fr: "CCGT en marche à 400 MW" },
    start: 400,
    mel: 800,
    sel: 300,
    ramp: 15,
    notice: 2,
    noticeName: "NTO",
    note: {
      en: "Already synchronised: 2 minutes' notice, then 15 MW/min. Big volumes, but they take time.",
      fr: "Déjà synchronisée : 2 minutes de préavis, puis 15 MW/min. De gros volumes, mais qui prennent du temps.",
    },
  },
  ccgtOff: {
    label: { en: "CCGT switched off", fr: "CCGT à l'arrêt" },
    start: 0,
    mel: 800,
    sel: 300,
    ramp: 15,
    notice: 60,
    noticeName: "NDZ",
    note: {
      en: "From zero it needs its Notice to Deviate from Zero (60 min here), must reach SEL, and once on, its Minimum Non-Zero Time (say 4 hours) commits NESO for a long run.",
      fr: "À l'arrêt, il lui faut son Notice to Deviate from Zero (60 min ici), elle doit atteindre son SEL, et une fois lancée, son Minimum Non-Zero Time (disons 4 heures) engage NESO pour longtemps.",
    },
  },
  wind: {
    label: { en: "Wind farm at 150 MW", fr: "Éolien à 150 MW" },
    start: 150,
    mel: 200,
    sel: 0,
    ramp: 100,
    notice: 0,
    noticeName: "NTO",
    cap: 150,
    note: {
      en: "MEL says 200 MW of turbines, but the wind gives 150: there is nothing to offer upwards.",
      fr: "Le MEL dit 200 MW de turbines, mais le vent n'en donne que 150 : rien à proposer à la hausse.",
    },
  },
};

export function ParamsWidget() {
  const t = useT();
  const [key, setKey] = useState<keyof typeof UNITS>("ccgtOn");
  const [req, setReq] = useState(200);
  const [deadline, setDeadline] = useState(10);
  const u = UNITS[key];
  const ceiling = Math.min(u.mel, u.cap ?? Infinity);
  const target = Math.min(u.start + req, ceiling);
  const level = (tm: number) => (tm < u.notice ? u.start : Math.min(target, u.start + (tm - u.notice) * u.ramp));
  const traj: XY[] = [];
  for (let tm = 0; tm <= 90; tm += 0.5) traj.push([tm, level(tm)]);
  const atDeadline = level(deadline) - u.start;
  const possible = target - u.start;
  const fullAt = u.notice + (possible > 0 ? possible / u.ramp : 0);
  const ok = atDeadline >= req;
  const yMax = Math.ceil((u.mel * 1.1) / 50) * 50;

  let verdict: string;
  if (possible <= 0)
    verdict = t({ en: "Impossible: no room above the current level.", fr: "Impossible : aucune marge au-dessus du niveau actuel." });
  else if (ok) verdict = t({ en: `Feasible: +${req} MW reached at ${Math.ceil(fullAt)} min.`, fr: `Faisable : +${req} MW atteints à ${Math.ceil(fullAt)} min.` });
  else if (possible < req)
    verdict = t({
      en: `Capped: only +${Math.round(possible)} MW fit under ${u.cap ? "the wind" : "MEL"}; +${Math.round(atDeadline)} MW at the deadline.`,
      fr: `Plafonné : seulement +${Math.round(possible)} MW sous ${u.cap ? "le vent" : "le MEL"} ; +${Math.round(atDeadline)} MW à l'échéance.`,
    });
  else
    verdict = t({
      en: `Too slow: +${Math.round(atDeadline)} MW at the deadline, full +${req} MW only at ${Math.ceil(fullAt)} min.`,
      fr: `Trop lent : +${Math.round(atDeadline)} MW à l'échéance, les +${req} MW seulement à ${Math.ceil(fullAt)} min.`,
    });

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Can it do it in time?", fr: "Peut-il le faire à temps ?" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "NESO wants extra MW by a deadline. Whether a unit can deliver depends on its declared parameters, not on its price.",
          fr: "NESO veut des MW en plus avant une échéance. Qu'une unité puisse livrer dépend de ses paramètres déclarés, pas de son prix.",
        })}
      </p>
      <div className="lr-chips">
        {(Object.keys(UNITS) as (keyof typeof UNITS)[]).map((k) => (
          <button key={k} className={k === key ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setKey(k)}>
            {t(UNITS[k].label)}
          </button>
        ))}
      </div>
      <div className="lr-controls">
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "NESO asks for", fr: "NESO demande" })}</span>
            <strong>+{req} MW</strong>
          </span>
          <input type="range" min={10} max={400} step={10} value={req} onChange={(e) => setReq(Number(e.target.value))} />
        </label>
        <label className="lr-control">
          <span className="lr-control-head">
            <span>{t({ en: "Within", fr: "En moins de" })}</span>
            <strong>{deadline} min</strong>
          </span>
          <input type="range" min={1} max={90} step={1} value={deadline} onChange={(e) => setDeadline(Number(e.target.value))} />
        </label>
      </div>
      <MiniChart
        label={t({ en: "Output trajectory", fr: "Trajectoire de production" })}
        xMin={0}
        xMax={90}
        yMin={0}
        yMax={yMax}
        xTicks={[0, 15, 30, 45, 60, 75, 90].map((x) => ({ x, label: `${x} min` }))}
        yTicks={[0, yMax / 2, yMax].map((v) => Math.round(v))}
        vbands={[{ x0: 0, x1: deadline, className: "lr-mc-window" }]}
        hlines={[
          { y: u.mel, label: `MEL ${u.mel}`, className: "lr-mc-limit" },
          ...(u.sel > 0 ? [{ y: u.sel, label: `SEL ${u.sel}`, className: "lr-mc-sel" }] : []),
          ...(u.cap !== undefined ? [{ y: u.cap, label: t({ en: "wind", fr: "vent" }), className: "lr-mc-weather" }] : []),
          { y: u.start + req, label: t({ en: "request", fr: "demande" }), className: "lr-mc-target" },
        ]}
        series={[{ pts: traj, className: "lr-mc-line" }]}
        markers={[{ x: deadline, y: level(deadline), className: ok ? "lr-mc-dot-ok" : "lr-mc-dot-bad" }]}
      />
      <p className={ok ? "lr-widget-verdict lr-ok-text" : "lr-widget-verdict lr-bad-text"}>{verdict}</p>
      <dl className="lr-param-list">
        <dt>MEL</dt>
        <dd>{u.mel} MW</dd>
        <dt>SEL</dt>
        <dd>{u.sel} MW</dd>
        <dt>{t({ en: "Ramp", fr: "Rampe" })}</dt>
        <dd>{u.ramp} MW/min</dd>
        <dt>{u.noticeName}</dt>
        <dd>{u.notice} min</dd>
      </dl>
      <figcaption className="lr-widget-note">{t(u.note)} {t({ en: "Illustrative values.", fr: "Valeurs illustratives." })}</figcaption>
    </figure>
  );
}
