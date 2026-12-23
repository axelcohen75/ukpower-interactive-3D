import { useState } from "react";
import { useT, type L } from "../prefs";
import { MiniChart, type XY } from "./MiniChart";
import { hhmm } from "./time";

// The wind farm example from the BOA notes: FPN flat at 100 MW, BOA 1 to
// 80 MW from 17:05, BOA 2 (issued 17:10) replacing it with 60 MW from 17:15
// to 17:40. Ramps ignored, as in the notes.
const T0 = 17 * 60;
const FPN = 100;
const BID = -65; // £/MWh, illustrative curtailment bid
const CASH_OUT = 100; // £/MWh, illustrative

function boal(tm: number, boa2: boolean) {
  if (boa2 && tm >= T0 + 15 && tm < T0 + 40) return 60;
  if (tm >= T0 + 5 && tm < T0 + 40) return 80;
  return FPN;
}
function wind(tm: number, drop: boolean) {
  return drop && tm >= T0 + 20 && tm < T0 + 30 ? 50 : FPN;
}

const SEGMENTS: [number, number][] = [
  [0, 5],
  [5, 15],
  [15, 20],
  [20, 30],
  [30, 40],
  [40, 60],
];

export function BoaWidget() {
  const t = useT();
  const [boa2, setBoa2] = useState(true);
  const [drop, setDrop] = useState(true);

  const step: XY[] = [];
  const met: XY[] = [];
  for (let tm = T0; tm <= T0 + 60; tm += 0.25) {
    step.push([tm, boal(tm, boa2)]);
    met.push([tm, Math.min(boal(tm, boa2), wind(tm, drop))]);
  }
  const sps = [0, 1].map((i) => {
    let boaVol = 0;
    let gap = 0;
    let metered = 0;
    for (let m = 0; m < 30; m++) {
      const tm = T0 + i * 30 + m + 0.5;
      const b = boal(tm, boa2);
      const me = Math.min(b, wind(tm, drop));
      boaVol += (b - FPN) / 60;
      gap += (me - b) / 60;
      metered += me / 60;
    }
    return { boaVol, gap, metered, bm: boaVol * BID, co: gap * CASH_OUT };
  });

  const reading = (a: number, b: number): L => {
    const mid = T0 + (a + b) / 2;
    const bl = boal(mid, boa2);
    const me = Math.min(bl, wind(mid, drop));
    if (me < bl) return { en: `Wind drops: ${bl - me} MW short of the BOAL, to cash-out`, fr: `Le vent tombe : ${bl - me} MW sous la BOAL, au cash-out` };
    if (bl === FPN) return a >= 40 ? { en: "Back to the FPN", fr: "Retour au FPN" } : { en: "No instruction", fr: "Pas d'instruction" };
    if (bl === 60 && a === 15) return { en: "BOA 2 replaces BOA 1", fr: "BOA 2 remplace BOA 1" };
    if (a >= 30) return { en: `Instruction carries on into SP36`, fr: "L'instruction continue sur SP36" };
    return bl === 80 ? { en: "BOA 1 delivered", fr: "BOA 1 livrée" } : { en: "BOA 2 delivered", fr: "BOA 2 livrée" };
  };
  const f1 = (v: number) => {
    const r = Math.round(v * 100) / 100;
    return r === 0 ? "0" : `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(2)}`;
  };
  const gbp = (v: number) => (Math.round(v) === 0 ? "£0" : `${v > 0 ? "+" : "−"}£${Math.abs(Math.round(v)).toLocaleString("en-GB")}`);

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Two BOAs on a wind farm", fr: "Deux BOA sur un parc éolien" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "FPN flat at 100 MW. At 17:02 NESO sends BOA 1 (80 MW from 17:05). At 17:10 it sends BOA 2 (60 MW from 17:15 to 17:40), which replaces BOA 1. Switch BOA 2 or the wind drop on and off.",
          fr: "FPN plat à 100 MW. À 17:02, NESO envoie la BOA 1 (80 MW à partir de 17:05). À 17:10, elle envoie la BOA 2 (60 MW de 17:15 à 17:40), qui remplace la BOA 1. Active ou coupe la BOA 2 et la chute de vent.",
        })}
      </p>
      <div className="lr-chips">
        <button className={boa2 ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setBoa2(!boa2)}>
          {t({ en: "BOA 2 issued", fr: "BOA 2 émise" })}
        </button>
        <button className={drop ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setDrop(!drop)}>
          {t({ en: "Wind drops to 50 MW (17:20 to 17:30)", fr: "Vent à 50 MW (17:20 à 17:30)" })}
        </button>
      </div>
      <MiniChart
        label={t({ en: "FPN, BOAL and metered output", fr: "FPN, BOAL et production mesurée" })}
        xMin={T0}
        xMax={T0 + 60}
        yMin={0}
        yMax={120}
        xTicks={[0, 10, 20, 30, 40, 50, 60].map((m) => ({ x: T0 + m, label: hhmm(T0 + m) }))}
        yTicks={[0, 50, 100]}
        vbands={[
          { x0: T0, x1: T0 + 30, label: "SP35", className: "lr-mc-sp" },
          { x0: T0 + 30, x1: T0 + 60, label: "SP36", className: "lr-mc-sp lr-mc-sp-alt" },
        ]}
        areas={[{ top: step.map(([x]) => [x, FPN] as XY), bottom: step, className: "lr-mc-area-bid" }]}
        series={[
          { pts: [[T0, FPN], [T0 + 60, FPN]], className: "lr-mc-fpn" },
          { pts: step, className: "lr-mc-boal" },
          { pts: met, className: "lr-mc-metered" },
        ]}
        markers={[
          { x: T0 + 5, y: 80, className: "lr-mc-spot" },
          ...(boa2 ? [{ x: T0 + 15, y: 60, className: "lr-mc-spot" }] : []),
          { x: T0 + 40, y: FPN, className: "lr-mc-spot" },
        ]}
      />
      <div className="lr-legend">
        <span>
          <i className="lr-key-line lr-mc-k-fpn" /> FPN
        </span>
        <span>
          <i className="lr-key-line lr-mc-k-boal" /> BOAL
        </span>
        <span>
          <i className="lr-key-line lr-mc-k-metered" /> {t({ en: "Metered", fr: "Mesuré" })}
        </span>
        <span>
          <i className="lr-key-box lr-mc-k-bid" /> {t({ en: "BOA volume (bid)", fr: "Volume BOA (bid)" })}
        </span>
      </div>
      <div className="lr-table-wrap">
        <table className="lr-table lr-table-dense">
          <thead>
            <tr>
              <th>{t({ en: "Time", fr: "Heure" })}</th>
              <th>FPN</th>
              <th>BOAL</th>
              <th>{t({ en: "Metered", fr: "Mesuré" })}</th>
              <th>{t({ en: "Reading", fr: "Lecture" })}</th>
            </tr>
          </thead>
          <tbody>
            {SEGMENTS.map(([a, b]) => {
              const mid = T0 + (a + b) / 2;
              const bl = boal(mid, boa2);
              return (
                <tr key={a}>
                  <td>
                    {hhmm(T0 + a)}–{hhmm(T0 + b)}
                  </td>
                  <td>{FPN}</td>
                  <td>
                    <b>{bl}</b>
                  </td>
                  <td>{Math.min(bl, wind(mid, drop))}</td>
                  <td>{t(reading(a, b))}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="lr-table-wrap">
        <table className="lr-table lr-table-dense lr-num-table">
          <thead>
            <tr>
              <th />
              <th>SP35</th>
              <th>SP36</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t({ en: "BOA volume (MWh)", fr: "Volume BOA (MWh)" })}</td>
              <td>{f1(sps[0].boaVol)}</td>
              <td>{f1(sps[1].boaVol)}</td>
            </tr>
            <tr>
              <td>{t({ en: `BM payment at bid −£${-BID}`, fr: `Paiement BM au bid −£${-BID}` })}</td>
              <td>{gbp(sps[0].bm)}</td>
              <td>{gbp(sps[1].bm)}</td>
            </tr>
            <tr>
              <td>{t({ en: "Gap to BOAL (MWh)", fr: "Écart à la BOAL (MWh)" })}</td>
              <td>{f1(sps[0].gap)}</td>
              <td>{f1(sps[1].gap)}</td>
            </tr>
            <tr>
              <td>{t({ en: `Cash-out at £${CASH_OUT}`, fr: `Cash-out à £${CASH_OUT}` })}</td>
              <td>{gbp(sps[0].co)}</td>
              <td>{gbp(sps[1].co)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption className="lr-widget-note">
        {t({
          en: "Contracts are assumed equal to the FPN, so the only imbalance is the gap between metered output and the BOAL. Bid and cash-out prices are illustrative.",
          fr: "On suppose les contrats égaux au FPN : la seule imbalance est donc l'écart entre la production mesurée et la BOAL. Prix du bid et du cash-out illustratifs.",
        })}
      </figcaption>
    </figure>
  );
}
