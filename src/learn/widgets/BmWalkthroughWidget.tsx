import { useMemo, useState } from "react";
import { useT, type L } from "../prefs";
import { notionHref } from "../router";
import {
  ASSETS,
  CASH_OUT,
  SP_LABELS,
  WINDOW_MIN,
  boalAt,
  clock,
  interp,
  simulate,
  type Asset,
  type AssetId,
  type SysState,
} from "./bmModel";

interface Step {
  title: L;
  short: L;
  notion: string;
  notionLabel: L;
  intro: L;
}

const STEPS: Step[] = [
  {
    title: { en: "The plan (FPN)", fr: "Le plan (FPN)" },
    short: { en: "FPN", fr: "FPN" },
    notion: "fpn",
    notionLabel: { en: "FPN: physical vs contractual position", fr: "FPN : position physique vs contractuelle" },
    intro: {
      en: "Before Gate Closure (one hour before each Settlement Period), every BMU sends NESO its physical plan: the Physical Notification, a MW curve. At Gate Closure it is frozen as the FPN. The dashed line is the contractual position (what was sold, in average MW), sent to Elexon. The two don't have to match.",
      fr: "Avant la Gate Closure (une heure avant chaque Settlement Period), chaque BMU envoie à NESO son plan physique : le Physical Notification, une courbe en MW. À la Gate Closure, il est figé : c'est le FPN. En pointillé, la position contractuelle (ce qui a été vendu, en MW moyens), envoyée à Elexon. Les deux n'ont pas à coïncider.",
    },
  },
  {
    title: { en: "The limits", fr: "Les limites" },
    short: { en: "Limits", fr: "Limites" },
    notion: "bmu-parameters",
    notionLabel: { en: "BMU physical parameters", fr: "Paramètres physiques des BMU" },
    intro: {
      en: "The FPN says what the asset plans to do; the physical parameters say what it can do: MEL (max export), MIL (max import), SEL (minimum stable level), ramp rates and notice times. Between the FPN and MEL is the room to go up; between the FPN and MIL (or zero), the room to go down. Unlike the FPN, MEL and MIL can be redeclared after Gate Closure.",
      fr: "Le FPN dit ce que l'actif compte faire ; les paramètres physiques disent ce qu'il peut faire : MEL (export max), MIL (import max), SEL (minimum stable), vitesses de rampe et délais de préavis. Entre le FPN et le MEL, c'est la marge à la hausse ; entre le FPN et le MIL (ou zéro), la marge à la baisse. Contrairement au FPN, MEL et MIL peuvent être redéclarés après la Gate Closure.",
    },
  },
  {
    title: { en: "The prices (BOD)", fr: "Les prix (BOD)" },
    short: { en: "BOD", fr: "BOD" },
    notion: "bod-ladder",
    notionLabel: { en: "Bids, Offers & the BOD ladder", fr: "Bids, offers & l'échelle BOD" },
    intro: {
      en: "Also before Gate Closure, the asset gives its prices: a ladder of bid-offer pairs around the FPN. Positive pairs cover MW above the FPN (the offer sells extra energy to NESO), negative pairs cover MW below it (the bid buys back energy that was planned). Words are from the participant's side: offer = I sell to you, bid = I buy back from you.",
      fr: "Toujours avant la Gate Closure, l'actif donne ses prix : une échelle de paires bid/offer autour du FPN. Les paires positives couvrent des MW au-dessus du FPN (l'offer vend de l'énergie en plus à NESO), les paires négatives des MW en dessous (le bid rachète de l'énergie prévue). Le vocabulaire est celui du participant : offer = je te vends, bid = je te rachète.",
    },
  },
  {
    title: { en: "The instruction (BOA)", fr: "L'instruction (BOA)" },
    short: { en: "BOA", fr: "BOA" },
    notion: "boas",
    notionLabel: { en: "BOAs: instructions, spot points & delivery", fr: "BOA : instructions, spot points & livraison" },
    intro: {
      en: "After Gate Closure, NESO chooses. No clearing: each acceptance (BOA) is paid at its own price (pay-as-bid). A BOA isn't \"+10 MW\": it is a trajectory of spot points (MW level + time). The instructed curve is the BOAL, and the BM volume is the area between the BOAL and the FPN. NESO doesn't always take the cheapest: speed, location and constraints count too.",
      fr: "Après la Gate Closure, NESO choisit. Pas de clearing : chaque acceptation (BOA) est payée à son propre prix (pay-as-bid). Une BOA n'est pas « +10 MW » : c'est une trajectoire de spot points (niveau en MW + heure). La courbe instruite s'appelle la BOAL, et le volume BM est l'aire entre la BOAL et le FPN. NESO ne prend pas toujours le moins cher : vitesse, localisation et contraintes comptent aussi.",
    },
  },
  {
    title: { en: "Delivery", fr: "La livraison" },
    short: { en: "Delivery", fr: "Livraison" },
    notion: "boas",
    notionLabel: { en: "BOAs: instructions, spot points & delivery", fr: "BOA : instructions, spot points & livraison" },
    intro: {
      en: "Afterwards, the meter is compared with the BOAL. Delivered as instructed, the BOA is neutral: no imbalance. Any gap goes to cash-out. Tick the box to see what can go wrong.",
      fr: "Après coup, on compare le compteur (metered) à la BOAL. Livrée comme demandé, la BOA est neutre : pas d'imbalance. Tout écart part au cash-out. Coche la case pour voir ce qui peut mal tourner.",
    },
  },
  {
    title: { en: "The money", fr: "L'argent" },
    short: { en: "Money", fr: "Argent" },
    notion: "imbalance-settlement",
    notionLabel: { en: "What imbalance settlement is", fr: "Qu'est-ce que l'imbalance settlement" },
    intro: {
      en: "Elexon settles each SP. The BOA volume is paid at the pair's price (pay-as-bid) and neutralised: imbalance = metered − contracts − BOA volume. Whatever is left is settled at the cash-out price (illustrative: £150/MWh when the system is short, £30 when it is long).",
      fr: "Elexon règle chaque SP. Le volume de la BOA est payé au prix de la paire (pay-as-bid) et neutralisé : imbalance = mesuré − contrats − volume BOA. Ce qui reste est réglé au prix de cash-out (illustratif : £150/MWh quand le système est short, £30 quand il est long).",
    },
  },
];

// ---- chart geometry ----
const W = 640;
const H = 300;
const PAD_L = 46;
const PAD_R = 14;
const PAD_T = 22;
const PAD_B = 34;
const PW = W - PAD_L - PAD_R;
const PH = H - PAD_T - PAD_B;

function makeScale(a: Asset) {
  const x = (t: number) => PAD_L + (t / WINDOW_MIN) * PW;
  const y = (mw: number) => PAD_T + (1 - (mw - a.yMin) / (a.yMax - a.yMin)) * PH;
  return { x, y };
}

function path(points: [number, number][]) {
  return points.map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
}

function fmtMWh(v: number) {
  const r = Math.round(v * 10) / 10;
  if (r === 0) return "0";
  return `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(1)}`;
}
function fmtGBP(v: number) {
  const r = Math.round(v);
  if (r === 0) return "£0";
  return `${r > 0 ? "+" : "−"}£${Math.abs(r).toLocaleString("en-GB")}`;
}

export function BmWalkthroughWidget() {
  const t = useT();
  const [assetId, setAssetId] = useState<AssetId>("battery");
  const [step, setStep] = useState(0);
  const [state, setState] = useState<SysState>("short");
  const [dev, setDev] = useState(false);

  const a = ASSETS[assetId];
  const boa = step >= 3 ? a.boa[state] : null;
  const devOn = step >= 4 && dev;
  const sim = useMemo(() => simulate(a, state, devOn, step >= 3), [a, state, devOn, step]);
  const { x, y } = makeScale(a);
  const s = STEPS[step];

  // Series in chart coordinates
  const fpnPath = path(a.fpn.map(([tm, mw]) => [x(tm), y(mw)]));
  const contractSegs = a.contract.map((mwh, i) => ({ x1: x(i * 30), x2: x(i * 30 + 30), yy: y(mwh * 2) }));
  const boalPts: [number, number][] = [];
  const areaTop: [number, number][] = [];
  if (boa) {
    const t0 = boa.pts[0][0];
    const t1 = boa.pts[boa.pts.length - 1][0];
    for (let tm = t0; tm <= t1; tm += 0.5) {
      boalPts.push([x(tm), y(boalAt(a, boa, tm))]);
      areaTop.push([x(tm), y(interp(a.fpn, tm))]);
    }
  }
  const areaPath = boalPts.length ? `${path(boalPts)} ${path([...areaTop].reverse()).replace(/^M/, "L")} Z` : "";
  const meteredPath = path([[x(0), y(sim.metered[0])], ...sim.metered.map((m, i) => [x(i + 1), y(m)] as [number, number])]);
  const weatherPath = sim.weather ? path([[x(0), y(sim.weather[0])], ...sim.weather.map((w, i) => [x(i + 1), y(w)] as [number, number])]) : "";
  const isOffer = boa ? boa.pts.some(([, mw], i) => i > 0 && mw > boa.pts[0][1]) : false;

  // Ladder bands (step 3+): tinted regions that follow the FPN
  const bands = step >= 2
    ? a.pairs.map((p) => {
        const top: [number, number][] = [];
        const bot: [number, number][] = [];
        for (let tm = 0; tm <= WINDOW_MIN; tm += 0.25) {
          const f = interp(a.fpn, Math.min(tm + 0.01, WINDOW_MIN));
          const hi = Math.min(a.mel, f + Math.max(p.from, p.to));
          const lo = Math.max(a.mil, f + Math.min(p.from, p.to));
          top.push([x(tm), y(Math.max(hi, lo))]);
          bot.push([x(tm), y(lo)]);
        }
        const f0 = interp(a.fpn, 3);
        const labelMW = (Math.min(a.mel, f0 + Math.max(p.from, p.to)) + Math.max(a.mil, f0 + Math.min(p.from, p.to))) / 2;
        return { p, d: `${path(top)} ${path([...bot].reverse()).replace(/^M/, "L")} Z`, labelY: y(labelMW) };
      })
    : [];

  const totals = sim.sps.reduce(
    (acc, r) => ({
      contract: acc.contract + r.contract,
      fpn: acc.fpn + r.fpn,
      boa: acc.boa + r.boa,
      metered: acc.metered + r.metered,
      imbalance: acc.imbalance + r.imbalance,
      bmCash: acc.bmCash + r.bmCash,
      imbCash: acc.imbCash + r.imbCash,
    }),
    { contract: 0, fpn: 0, boa: 0, metered: 0, imbalance: 0, bmCash: 0, imbCash: 0 },
  );
  const deliveryGap = sim.sps.reduce((acc, r) => acc + Math.abs(r.imbalance), 0);
  const socStart = sim.soc ? sim.soc[0] : null;
  const socEnd = sim.soc ? sim.soc[sim.soc.length - 1] : null;

  function pick(id: AssetId) {
    setAssetId(id);
    setDev(false);
  }

  return (
    <figure className="lr-widget lr-bmw">
      <div className="lr-widget-title">{t({ en: "The Balancing Mechanism, step by step", fr: "Le Balancing Mechanism, pas à pas" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "One asset, one hour of evening peak (SP35 and SP36). Each step adds a layer to the same chart. Switch the asset at any point to compare.",
          fr: "Un actif, une heure de pic du soir (SP35 et SP36). Chaque étape ajoute une couche au même graphique. Change d'actif à tout moment pour comparer.",
        })}
      </p>

      <div className="lr-chips">
        {(Object.keys(ASSETS) as AssetId[]).map((id) => (
          <button key={id} className={id === assetId ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => pick(id)}>
            {t(ASSETS[id].label)} <span className="lr-bmw-size">{t(ASSETS[id].size)}</span>
          </button>
        ))}
      </div>

      <ol className="lr-bmw-steps">
        {STEPS.map((st, i) => (
          <li key={i}>
            <button
              className={i === step ? "lr-bmw-step lr-bmw-step-on" : i < step ? "lr-bmw-step lr-bmw-step-done" : "lr-bmw-step"}
              onClick={() => setStep(i)}
            >
              <span className="lr-bmw-step-n">{i + 1}</span>
              <span className="lr-bmw-step-t">{t(st.short)}</span>
            </button>
          </li>
        ))}
      </ol>

      {step >= 3 && (
        <div className="lr-chips lr-bmw-state">
          <button className={state === "short" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setState("short")}>
            {t({ en: "System short (needs energy)", fr: "Système short (manque d'énergie)" })}
          </button>
          <button className={state === "long" ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setState("long")}>
            {t({ en: "System long (too much energy)", fr: "Système long (trop d'énergie)" })}
          </button>
        </div>
      )}

      <svg viewBox={`0 0 ${W} ${H}`} className="lr-bmw-chart" role="img" aria-label={t(s.title)}>
        {/* SP grid */}
        {SP_LABELS.map((lab, i) => (
          <g key={lab}>
            <rect x={x(i * 30)} y={PAD_T} width={x(30) - x(0)} height={PH} className={i === 1 || i === 2 ? "lr-bmw-sp lr-bmw-sp-focus" : "lr-bmw-sp"} />
            <text x={x(i * 30 + 15)} y={H - 6} className="lr-bmw-axis" textAnchor="middle">
              {lab}
            </text>
          </g>
        ))}
        {[0, 30, 60, 90, 120].map((tm) => (
          <text key={tm} x={x(tm)} y={H - 20} className="lr-bmw-axis" textAnchor="middle">
            {clock(tm)}
          </text>
        ))}
        {a.ticks.map((v) => (
          <g key={v}>
            <line x1={PAD_L} x2={W - PAD_R} y1={y(v)} y2={y(v)} className={v === 0 ? "lr-bmw-zero" : "lr-bmw-grid"} />
            <text x={PAD_L - 6} y={y(v) + 4} className="lr-bmw-axis" textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        <text x={PAD_L - 6} y={PAD_T - 8} className="lr-bmw-axis" textAnchor="end">
          MW
        </text>

        {/* Step 2: limits */}
        {step >= 1 && (
          <g>
            <rect x={PAD_L} y={y(a.mel)} width={PW} height={y(a.mil) - y(a.mel)} className="lr-bmw-env" />
            <line x1={PAD_L} x2={W - PAD_R} y1={y(a.mel)} y2={y(a.mel)} className="lr-bmw-limit" />
            <text x={W - PAD_R - 4} y={y(a.mel) - 5} className="lr-bmw-tag" textAnchor="end">
              MEL {a.mel}
            </text>
            {a.mil < 0 && (
              <>
                <line x1={PAD_L} x2={W - PAD_R} y1={y(a.mil)} y2={y(a.mil)} className="lr-bmw-limit" />
                <text x={W - PAD_R - 4} y={y(a.mil) + 14} className="lr-bmw-tag" textAnchor="end">
                  MIL {a.mil}
                </text>
              </>
            )}
            {a.sel > 0 && (
              <>
                <line x1={PAD_L} x2={W - PAD_R} y1={y(a.sel)} y2={y(a.sel)} className="lr-bmw-sel" />
                <text x={W - PAD_R - 4} y={y(a.sel) - 5} className="lr-bmw-tag lr-bmw-tag-warn" textAnchor="end">
                  SEL {a.sel}
                </text>
              </>
            )}
            {weatherPath && <path d={weatherPath} className="lr-bmw-weather" />}
          </g>
        )}

        {/* Step 3: ladder bands */}
        {bands.map(({ p, d }) => (
          <path
            key={p.n}
            d={d}
            className={p.n > 0 ? "lr-bmw-band-offer" : "lr-bmw-band-bid"}
            style={{ opacity: Math.abs(p.n) % 2 === 1 ? 1 : 0.55 }}
          />
        ))}
        {bands.map(({ p, labelY }) => (
          <text key={`l${p.n}`} x={PAD_L + 6} y={labelY + 4} className="lr-bmw-pair">
            {p.n > 0 ? `+${p.n}` : `−${-p.n}`}
          </text>
        ))}

        {/* Step 1: FPN, then contracts drawn on top so both stay visible */}
        <path d={fpnPath} className="lr-bmw-fpn" />
        {contractSegs.map((c, i) => (
          <line key={i} x1={c.x1} x2={c.x2} y1={c.yy} y2={c.yy} className="lr-bmw-contract" />
        ))}

        {/* Step 4: BOA */}
        {boa && (
          <g>
            <line x1={x(boa.issued)} x2={x(boa.issued)} y1={PAD_T} y2={PAD_T + PH} className="lr-bmw-issue" />
            <text x={x(boa.issued) + 4} y={PAD_T + 12} className="lr-bmw-tag lr-bmw-tag-boa">
              BOA {clock(boa.issued)}
            </text>
            <path d={areaPath} className={isOffer ? "lr-bmw-area-offer" : "lr-bmw-area-bid"} />
            <path d={path(boalPts)} className="lr-bmw-boal" />
            {boa.pts.map(([tm, mw], i) => (
              <circle key={i} cx={x(tm)} cy={y(mw)} r={4} className="lr-bmw-spot" />
            ))}
          </g>
        )}

        {/* Step 5: metered */}
        {step >= 4 && <path d={meteredPath} className="lr-bmw-metered" />}
      </svg>

      <div className="lr-bmw-legend">
        <span>
          <i className="lr-key-line lr-bmw-k-fpn" /> FPN
        </span>
        <span>
          <i className="lr-key-line lr-bmw-k-contract" /> {t({ en: "Contracts (avg MW)", fr: "Contrats (MW moyens)" })}
        </span>
        {step >= 1 && (
          <span>
            <i className="lr-key-box lr-bmw-k-env" /> {t({ en: "MIL to MEL", fr: "MIL à MEL" })}
          </span>
        )}
        {step >= 1 && sim.weather && (
          <span>
            <i className="lr-key-line lr-bmw-k-weather" /> {t({ en: "What the wind gives", fr: "Ce que donne le vent" })}
          </span>
        )}
        {step >= 2 && a.pairs.some((p) => p.n > 0) && (
          <span>
            <i className="lr-key-box lr-bmw-k-offer" /> {t({ en: "Offer pairs", fr: "Paires offer" })}
          </span>
        )}
        {step >= 2 && (
          <span>
            <i className="lr-key-box lr-bmw-k-bid" /> {t({ en: "Bid pairs", fr: "Paires bid" })}
          </span>
        )}
        {boa && (
          <span>
            <i className="lr-key-line lr-bmw-k-boal" /> {t({ en: "BOAL (instructed)", fr: "BOAL (instruit)" })}
          </span>
        )}
        {step >= 4 && (
          <span>
            <i className="lr-key-line lr-bmw-k-metered" /> {t({ en: "Metered", fr: "Mesuré" })}
          </span>
        )}
      </div>

      <div className="lr-bmw-panel">
        <div className="lr-bmw-panel-head">
          <strong>
            {step + 1}. {t(s.title)}
          </strong>
          <a className="lr-bmw-more" href={notionHref(s.notion)}>
            {t({ en: "Notion", fr: "Notion" })} : {t(s.notionLabel)} →
          </a>
        </div>
        <p>{t(s.intro)}</p>

        {step === 0 && <p className="lr-bmw-asset">{t(a.text.fpn)}</p>}
        {step === 1 && (
          <>
            <p className="lr-bmw-asset">{t(a.text.limits)}</p>
            {socStart !== null && socEnd !== null && (
              <div className="lr-bmw-soc">
                <span>{t({ en: "State of charge over the window", fr: "État de charge sur la fenêtre" })}</span>
                <span className="lr-bmw-soc-bar">
                  <span style={{ width: `${socEnd}%` }} />
                </span>
                <strong>
                  {Math.round(socStart)} → {Math.round(socEnd)} MWh
                </strong>
              </div>
            )}
          </>
        )}
        {step === 2 && (
          <>
            <p className="lr-bmw-asset">{t(a.text.bod)}</p>
            <div className="lr-table-wrap">
              <table className="lr-table lr-table-dense">
                <thead>
                  <tr>
                    <th>{t({ en: "Pair", fr: "Paire" })}</th>
                    <th>{t({ en: "MW vs FPN", fr: "MW vs FPN" })}</th>
                    <th>Offer (£/MWh)</th>
                    <th>Bid (£/MWh)</th>
                  </tr>
                </thead>
                <tbody>
                  {[...a.pairs]
                    .sort((p, q) => q.n - p.n)
                    .map((p) => (
                      <tr key={p.n}>
                        <td>{p.n > 0 ? `+${p.n}` : `−${-p.n}`}</td>
                        <td>
                          {p.from === 0 ? "0" : p.from > 0 ? `+${p.from}` : `−${-p.from}`} → {p.to > 0 ? `+${p.to}` : `−${-p.to}`}
                        </td>
                        <td className={p.n > 0 ? "lr-bmw-main" : ""}>{p.offer < 0 ? `−£${-p.offer}` : `£${p.offer}`}</td>
                        <td className={p.n < 0 ? "lr-bmw-main" : ""}>{p.bid < 0 ? `−£${-p.bid}` : `£${p.bid}`}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <p className="lr-bmw-small">
              {t({
                en: "In bold, the price used when the pair is accepted. The other one is the price to undo it, and the rule is always offer ≥ bid within a pair.",
                fr: "En gras, le prix utilisé quand la paire est acceptée. L'autre est le prix pour annuler l'action, et la règle est toujours offer ≥ bid dans une même paire.",
              })}
            </p>
          </>
        )}
        {step === 3 && (
          <p className="lr-bmw-asset">{boa ? t(boa.text) : a.noBoa ? t(a.noBoa[state]) : ""}</p>
        )}
        {step === 4 && (
          <>
            <label className="lr-bmw-dev">
              <input type="checkbox" checked={dev} onChange={(e) => setDev(e.target.checked)} /> {t(a.devLabel[state])}
            </label>
            <p className="lr-bmw-asset">
              {deliveryGap === 0
                ? t({
                    en: "Metered output follows the BOAL exactly: the BOA is delivered, nothing goes to cash-out.",
                    fr: "Le compteur suit exactement la BOAL : la BOA est livrée, rien ne part au cash-out.",
                  })
                : t({
                    en: `Metered output leaves the instructed curve: ${deliveryGap.toFixed(1)} MWh of gap in total, settled at cash-out (step 6).`,
                    fr: `Le compteur s'écarte de la courbe instruite : ${deliveryGap.toFixed(1).replace(".", ",")} MWh d'écart au total, réglés au cash-out (étape 6).`,
                  })}
            </p>
            {socStart !== null && socEnd !== null && (
              <div className="lr-bmw-soc">
                <span>{t({ en: "State of charge", fr: "État de charge" })}</span>
                <span className="lr-bmw-soc-bar">
                  <span style={{ width: `${socEnd}%` }} />
                </span>
                <strong>
                  {Math.round(socStart)} → {Math.round(socEnd)} MWh
                </strong>
              </div>
            )}
          </>
        )}
        {step === 5 && (
          <>
            <label className="lr-bmw-dev">
              <input type="checkbox" checked={dev} onChange={(e) => setDev(e.target.checked)} /> {t(a.devLabel[state])}
            </label>
            <div className="lr-table-wrap">
              <table className="lr-table lr-table-dense lr-bmw-money">
                <thead>
                  <tr>
                    <th />
                    {SP_LABELS.map((l) => (
                      <th key={l}>{l}</th>
                    ))}
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{t({ en: "Contracts (MWh)", fr: "Contrats (MWh)" })}</td>
                    {sim.sps.map((r, i) => (
                      <td key={i}>{r.contract}</td>
                    ))}
                    <td>{totals.contract}</td>
                  </tr>
                  <tr>
                    <td>{t({ en: "BOA volume (MWh)", fr: "Volume BOA (MWh)" })}</td>
                    {sim.sps.map((r, i) => (
                      <td key={i}>{fmtMWh(r.boa)}</td>
                    ))}
                    <td>{fmtMWh(totals.boa)}</td>
                  </tr>
                  <tr>
                    <td>{t({ en: "Metered (MWh)", fr: "Mesuré (MWh)" })}</td>
                    {sim.sps.map((r, i) => (
                      <td key={i}>{(Math.round(r.metered * 10) / 10).toFixed(1)}</td>
                    ))}
                    <td>{(Math.round(totals.metered * 10) / 10).toFixed(1)}</td>
                  </tr>
                  <tr className="lr-bmw-row-key">
                    <td>{t({ en: "Imbalance (MWh)", fr: "Imbalance (MWh)" })}</td>
                    {sim.sps.map((r, i) => (
                      <td key={i}>{fmtMWh(r.imbalance)}</td>
                    ))}
                    <td>{fmtMWh(totals.imbalance)}</td>
                  </tr>
                  <tr>
                    <td>{t({ en: "BM payment", fr: "Paiement BM" })}</td>
                    {sim.sps.map((r, i) => (
                      <td key={i}>{fmtGBP(r.bmCash)}</td>
                    ))}
                    <td>{fmtGBP(totals.bmCash)}</td>
                  </tr>
                  <tr>
                    <td>{t({ en: `Cash-out (£${CASH_OUT[state]}/MWh)`, fr: `Cash-out (£${CASH_OUT[state]}/MWh)` })}</td>
                    {sim.sps.map((r, i) => (
                      <td key={i}>{fmtGBP(r.imbCash)}</td>
                    ))}
                    <td>{fmtGBP(totals.imbCash)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="lr-bmw-small">
              {t({
                en: "Sign convention: + received by the asset, − paid by it. Imbalance > 0 = long, < 0 = short. The revenue from the contracts themselves (sold earlier on the wholesale market) is not shown.",
                fr: "Convention : + reçu par l'actif, − payé par lui. Imbalance > 0 = long, < 0 = short. Le revenu des contrats eux-mêmes (vendus plus tôt sur le marché de gros) n'apparaît pas.",
              })}
            </p>
          </>
        )}

        <div className="lr-bmw-nav">
          <button className="lr-chip" disabled={step === 0} onClick={() => setStep(step - 1)}>
            ← {t({ en: "Previous", fr: "Précédent" })}
          </button>
          <span className="lr-bmw-count">
            {step + 1} / {STEPS.length}
          </span>
          <button className="lr-chip lr-chip-on" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}>
            {t({ en: "Next", fr: "Suivant" })} →
          </button>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "Illustrative assets and prices. The mechanics follow the BSC: FPN baseline, up to 5 offer and 5 bid pairs, BOA spot points, pay-as-bid, and imbalance = metered − contracts − BOA volume. Real settlement adds details left out here (losses, non-delivery rules, STOR repricing).",
          fr: "Actifs et prix illustratifs. La mécanique suit la BSC : FPN comme référence, jusqu'à 5 paires offer et 5 paires bid, spot points des BOA, pay-as-bid, et imbalance = mesuré − contrats − volume BOA. Le règlement réel ajoute des détails laissés de côté ici (pertes, règles de non-livraison, repricing STOR).",
        })}
      </figcaption>
    </figure>
  );
}
