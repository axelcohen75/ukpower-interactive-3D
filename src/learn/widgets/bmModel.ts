// Data and simulation behind the "BM step by step" widget.
// Illustrative assets and prices: the mechanics follow the BSC/Grid Code
// logic (FPN baseline, BOD pairs, BOA spot points, pay-as-bid, imbalance =
// metered − contracts − accepted BM volume); the numbers are made up.
import type { L } from "../prefs";

export type AssetId = "battery" | "wind" | "ccgt";
export type SysState = "short" | "long";
/** [minute since 16:30, MW]. Export is positive, import (charging) negative. */
export type Pt = [number, number];

export const WINDOW_MIN = 120; // 16:30 → 18:30
export const SP_LABELS = ["SP34", "SP35", "SP36", "SP37"];
export const START_MIN_OF_DAY = 16 * 60 + 30;

export interface Pair {
  /** Pair number: +1..+5 above the FPN, −1..−5 below. */
  n: number;
  /** MW range relative to the FPN (from is closer to the FPN). */
  from: number;
  to: number;
  offer: number;
  bid: number;
}

export interface BoaSpec {
  issued: number;
  pts: Pt[];
  text: L;
}

export interface Asset {
  id: AssetId;
  label: L;
  size: L;
  mel: number;
  mil: number; // ≤ 0
  sel: number;
  ramp: number; // MW/min declared
  devRamp?: number; // MW/min actually achieved in the "deviation" case
  yMin: number;
  yMax: number;
  ticks: number[];
  capacityMWh?: number;
  soc0?: number;
  devSoc0?: Record<SysState, number>;
  fpn: Pt[];
  contract: number[]; // MWh per SP
  weather?: (t: number, dev: boolean) => number;
  pairs: Pair[];
  boa: Record<SysState, BoaSpec | null>;
  noBoa?: Record<SysState, L>;
  devLabel: Record<SysState, L>;
  text: { fpn: L; limits: L; bod: L };
}

export const CASH_OUT: Record<SysState, number> = { short: 150, long: 30 };

export const ASSETS: Record<AssetId, Asset> = {
  battery: {
    id: "battery",
    label: { en: "Battery", fr: "Batterie" },
    size: { en: "50 MW / 100 MWh", fr: "50 MW / 100 MWh" },
    mel: 50,
    mil: -50,
    sel: 0,
    ramp: 50,
    yMin: -60,
    yMax: 60,
    ticks: [-50, -25, 0, 25, 50],
    capacityMWh: 100,
    soc0: 70,
    devSoc0: { short: 35, long: 90 },
    fpn: [
      [0, 0],
      [30, 0],
      [30, 40],
      [90, 40],
      [90, 0],
      [120, 0],
    ],
    contract: [0, 20, 20, 0],
    pairs: [
      { n: 1, from: 0, to: 10, offer: 120, bid: 100 },
      { n: -1, from: 0, to: -40, offer: 90, bid: 75 },
      { n: -2, from: -40, to: -90, offer: 60, bid: 45 },
    ],
    boa: {
      short: {
        issued: 22,
        pts: [
          [35, 40],
          [36, 50],
          [75, 50],
          [76, 40],
        ],
        text: {
          en: "16:52, the system is short (wind under-delivers). NESO accepts the battery's offer: spot points say 50 MW at 17:06, hold until 17:45, back to the FPN at 17:46. Only pair +1 is used: 10 MW above the FPN, paid £120/MWh.",
          fr: "16:52, le système est short (le vent livre moins que prévu). NESO accepte l'offer de la batterie : spot points à 50 MW à 17:06, tenu jusqu'à 17:45, retour au FPN à 17:46. Seule la paire +1 sert : 10 MW au-dessus du FPN, payés £120/MWh.",
        },
      },
      long: {
        issued: 24,
        pts: [
          [35, 40],
          [37, -30],
          [75, -30],
          [77, 40],
        ],
        text: {
          en: "16:54, the system is long. NESO accepts the battery's bids: it stops discharging and charges at 30 MW from 17:07 to 17:45. One BOA moves it from +40 to −30 MW, so 70 MW of bids: 40 MW on pair −1 (£75) and 30 MW on pair −2 (£45). The battery pays, but ends up with more energy stored.",
          fr: "16:54, le système est long. NESO accepte les bids de la batterie : elle arrête de décharger et charge à 30 MW de 17:07 à 17:45. Une seule BOA la fait passer de +40 à −30 MW, soit 70 MW de bids : 40 MW sur la paire −1 (£75) et 30 MW sur la paire −2 (£45). La batterie paie, mais finit avec plus d'énergie en stock.",
        },
      },
    },
    devLabel: {
      short: { en: "State of charge lower than planned (35 MWh)", fr: "État de charge plus bas que prévu (35 MWh)" },
      long: { en: "State of charge higher than planned (90 MWh)", fr: "État de charge plus haut que prévu (90 MWh)" },
    },
    text: {
      fpn: {
        en: "The battery sold 20 MWh in SP35 and SP36 (the evening peak). Its FPN: discharge at 40 MW from 17:00 to 18:00, zero otherwise. Contracts and FPN line up here.",
        fr: "La batterie a vendu 20 MWh sur SP35 et SP36 (le pic du soir). Son FPN : décharger à 40 MW de 17:00 à 18:00, zéro le reste du temps. Ici, contrats et FPN sont alignés.",
      },
      limits: {
        en: "50 MW both ways: MEL +50, MIL −50 (charging means importing), switched in seconds, no SEL. Its real limit is hidden: the state of charge. A 100 MWh battery discharging 40 MW for an hour uses 40 MWh, and the FPN says nothing about the energy left. The operator has to redeclare its limits as it empties or fills.",
        fr: "50 MW dans les deux sens : MEL +50, MIL −50 (charger, c'est importer), en quelques secondes, pas de SEL. Sa vraie limite est cachée : l'état de charge (SoC). Une batterie de 100 MWh qui décharge 40 MW pendant une heure consomme 40 MWh, et le FPN ne dit rien de l'énergie restante. L'opérateur doit redéclarer ses limites quand elle se vide ou se remplit.",
      },
      bod: {
        en: "Pair +1 (up to +10 MW): offer £120. Pair −1 (stop discharging): bid £75. Pair −2 (start charging): bid £45. An accepted bid leaves more energy in the battery: it pays the bid but keeps MWh it will sell later, so its bid sits below what it expects to get for that energy. Its offer sits above it, since a MWh sold now can't be sold later.",
        fr: "Paire +1 (jusqu'à +10 MW) : offer £120. Paire −1 (arrêter de décharger) : bid £75. Paire −2 (se mettre à charger) : bid £45. Un bid accepté laisse plus d'énergie dans la batterie : elle paie le bid mais garde des MWh qu'elle revendra plus tard, donc son bid est sous la valeur qu'elle attend de cette énergie. Son offer est au-dessus : un MWh vendu maintenant ne pourra plus l'être plus tard.",
      },
    },
  },
  wind: {
    id: "wind",
    label: { en: "Wind farm", fr: "Parc éolien" },
    size: { en: "200 MW", fr: "200 MW" },
    mel: 200,
    mil: 0,
    sel: 0,
    ramp: 200,
    yMin: 0,
    yMax: 220,
    ticks: [0, 50, 100, 150, 200],
    fpn: [
      [0, 150],
      [120, 150],
    ],
    contract: [75, 75, 75, 75],
    weather: (t, dev) => (dev && t >= 50 && t < 60 ? 50 : 150),
    pairs: [{ n: -1, from: 0, to: -150, offer: -50, bid: -65 }],
    boa: {
      short: null,
      long: {
        issued: 28,
        pts: [
          [35, 150],
          [40, 60],
          [70, 60],
          [75, 150],
        ],
        text: {
          en: "16:58, too much wind behind a congested line (or simply a long system). NESO accepts the bid: down to 60 MW by 17:10, held until 17:40, back to 150 MW by 17:45. With a bid at −£65, NESO pays the farm to produce less.",
          fr: "16:58, trop de vent derrière une ligne saturée (ou simplement un système long). NESO accepte le bid : descente à 60 MW à 17:10, tenu jusqu'à 17:40, retour à 150 MW à 17:45. Avec un bid à −£65, c'est NESO qui paie le parc pour produire moins.",
        },
      },
    },
    noBoa: {
      short: {
        en: "The system is short, but a wind farm can't produce more than the wind gives: no offer, no BOA. NESO goes to a battery or a gas plant instead.",
        fr: "Le système est short, mais un éolien ne peut pas produire plus que le vent : pas d'offer, pas de BOA. NESO va chercher une batterie ou une centrale gaz.",
      },
      long: { en: "", fr: "" },
    },
    devLabel: {
      short: { en: "Wind drops to 50 MW (17:20 to 17:30)", fr: "Le vent tombe à 50 MW (17:20 à 17:30)" },
      long: { en: "Wind drops to 50 MW (17:20 to 17:30)", fr: "Le vent tombe à 50 MW (17:20 à 17:30)" },
    },
    text: {
      fpn: {
        en: "The farm expects 150 MW (its weather forecast) and sold 75 MWh per SP. For wind, the FPN should match the forecast: it is also the baseline for any curtailment payment.",
        fr: "Le parc prévoit 150 MW (sa prévision météo) et a vendu 75 MWh par SP. Pour un éolien, le FPN doit coller à la prévision : c'est aussi la base de calcul de tout paiement de curtailment.",
      },
      limits: {
        en: "MEL = 200 MW of turbines available, but the wind only gives 150 (the weather line). Above the FPN the room is fictional: no wind, no extra MW. Below, anything down to zero works (SEL = 0), which makes wind easy to curtail.",
        fr: "MEL = 200 MW de turbines disponibles, mais le vent n'en donne que 150 (la ligne météo). Au-dessus du FPN, la marge est fictive : pas de vent, pas de MW en plus. En dessous, tout est possible jusqu'à zéro (SEL = 0), ce qui rend l'éolien facile à curtailer.",
      },
      bod: {
        en: "No offers: the farm can't beat the weather. One bid pair at −£65/MWh: producing less saves no fuel and loses the support tied to each MWh (ROCs, REGOs: about £65/MWh here, illustrative). So the farm asks to be paid to curtail: a negative bid.",
        fr: "Pas d'offer : le parc ne peut pas battre la météo. Une paire de bid à −£65/MWh : produire moins n'économise aucun combustible et fait perdre le soutien lié à chaque MWh (ROC, REGO : environ £65/MWh ici, illustratif). Le parc demande donc à être payé pour réduire : un bid négatif.",
      },
    },
  },
  ccgt: {
    id: "ccgt",
    label: { en: "Gas CCGT", fr: "CCGT gaz" },
    size: { en: "800 MW", fr: "800 MW" },
    mel: 800,
    mil: 0,
    sel: 300,
    ramp: 15,
    devRamp: 10,
    yMin: 0,
    yMax: 880,
    ticks: [0, 200, 400, 600, 800],
    fpn: [
      [0, 600],
      [120, 600],
    ],
    contract: [300, 300, 300, 300],
    pairs: [
      { n: 1, from: 0, to: 200, offer: 95, bid: 85 },
      { n: -1, from: 0, to: -300, offer: 80, bid: 70 },
      { n: -2, from: -300, to: -600, offer: 120, bid: 30 },
    ],
    boa: {
      short: {
        issued: 20,
        pts: [
          [35, 600],
          [49, 800],
          [75, 800],
          [89, 600],
        ],
        text: {
          en: "16:50, the system is short. NESO accepts the offer: up to 800 MW, but at 15 MW/min that takes 14 minutes (17:05 to 17:19). Held until 17:45, back to the FPN at 17:59. Slow but large: that is the CCGT's trade-off next to a battery.",
          fr: "16:50, le système est short. NESO accepte l'offer : montée à 800 MW, mais à 15 MW/min il faut 14 minutes (17:05 à 17:19). Tenu jusqu'à 17:45, retour au FPN à 17:59. Lent mais massif : c'est le compromis de la CCGT face à une batterie.",
        },
      },
      long: {
        issued: 22,
        pts: [
          [35, 600],
          [55, 300],
          [75, 300],
          [95, 600],
        ],
        text: {
          en: "16:52, the system is long. NESO accepts the bid down to SEL (300 MW), not below: stopping would trigger pair −2 and a long restart. The ramp back up runs into SP37, so the BOA volume is split across three SPs.",
          fr: "16:52, le système est long. NESO accepte le bid jusqu'au SEL (300 MW), pas en dessous : s'arrêter activerait la paire −2 et un long redémarrage. La remontée déborde sur SP37 : le volume de la BOA est réparti sur trois SPs.",
        },
      },
    },
    devLabel: {
      short: { en: "Real ramp 10 MW/min instead of 15", fr: "Rampe réelle 10 MW/min au lieu de 15" },
      long: { en: "Real ramp 10 MW/min instead of 15", fr: "Rampe réelle 10 MW/min au lieu de 15" },
    },
    text: {
      fpn: {
        en: "The CCGT runs at 600 MW and sold 300 MWh per SP: FPN and contracts line up.",
        fr: "La CCGT tourne à 600 MW et a vendu 300 MWh par SP : FPN et contrats sont alignés.",
      },
      limits: {
        en: "MEL 800 MW, SEL 300 MW: below 300 the turbine can't run stably, so it is zero or at least 300. Declared ramp 15 MW/min: +200 MW takes about 13 minutes. Notice times (NDZ, NTO, NTB) also tell NESO how early it must warn the plant.",
        fr: "MEL 800 MW, SEL 300 MW : sous 300 MW, la turbine ne tient pas de façon stable, c'est zéro ou au moins 300. Rampe déclarée 15 MW/min : +200 MW prennent environ 13 minutes. Les délais de préavis (NDZ, NTO, NTB) disent aussi à NESO combien de temps à l'avance prévenir la centrale.",
      },
      bod: {
        en: "SRMC about £78/MWh. Offer +1 at £95, above the cost of producing more. Bid −1 at £70, below the cost it saves: when bid down it pays £70 but saves £78 of gas and carbon, +£8/MWh. Going below SEL means shutting down: pair −2 has a much lower bid (£30), because a restart is costly.",
        fr: "SRMC environ £78/MWh. Offer +1 à £95, au-dessus du coût de produire plus. Bid −1 à £70, sous le coût économisé : en baissant, elle paie £70 mais économise £78 de gaz et de carbone, +£8/MWh. Descendre sous le SEL veut dire s'arrêter : la paire −2 a un bid bien plus bas (£30), parce qu'un redémarrage coûte cher.",
      },
    },
  },
};

/** Linear interpolation through spot points; a repeated x is a step. */
export function interp(pts: Pt[], t: number): number {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    if (x1 > x0 && t >= x0 && t < x1) return y0 + ((t - x0) / (x1 - x0)) * (y1 - y0);
  }
  return pts[pts.length - 1][1];
}

export function boalAt(a: Asset, boa: BoaSpec | null, t: number): number {
  if (boa && t >= boa.pts[0][0] && t <= boa.pts[boa.pts.length - 1][0]) return interp(boa.pts, t);
  return interp(a.fpn, t);
}

/** £ cash flow to the unit for one minute at a given deviation from the FPN (pay-as-bid, pair by pair). */
function bmCashPerMinute(a: Asset, delta: number): number {
  let cash = 0;
  for (const p of a.pairs) {
    if (delta > 0 && p.n > 0) {
      const mw = Math.max(0, Math.min(delta, p.to) - p.from);
      cash += (mw * p.offer) / 60;
    } else if (delta < 0 && p.n < 0) {
      const mw = Math.max(0, Math.min(-delta, -p.to) - -p.from);
      cash -= (mw * p.bid) / 60;
    }
  }
  return cash;
}

export interface SpRow {
  contract: number;
  fpn: number;
  boa: number;
  metered: number;
  imbalance: number;
  bmCash: number;
  imbCash: number;
}

export interface SimResult {
  minutes: number[];
  fpn: number[];
  boal: number[];
  metered: number[];
  weather: number[] | null;
  soc: number[] | null;
  sps: SpRow[];
}

export function simulate(a: Asset, state: SysState, dev: boolean, withBoa = true): SimResult {
  const boa = withBoa ? a.boa[state] : null;
  const ramp = dev && a.devRamp ? a.devRamp : a.ramp;
  let soc = a.capacityMWh ? (dev && a.devSoc0 ? a.devSoc0[state] : (a.soc0 ?? 0)) : 0;
  let m = interp(a.fpn, 0.5);
  const out: SimResult = {
    minutes: [],
    fpn: [],
    boal: [],
    metered: [],
    weather: a.weather ? [] : null,
    soc: a.capacityMWh ? [soc] : null,
    sps: SP_LABELS.map((_, i) => ({ contract: a.contract[i], fpn: 0, boa: 0, metered: 0, imbalance: 0, bmCash: 0, imbCash: 0 })),
  };
  for (let t = 0; t < WINDOW_MIN; t++) {
    const mid = t + 0.5;
    const f = interp(a.fpn, mid);
    const b = boalAt(a, boa, mid);
    let target = b;
    const w = a.weather ? a.weather(mid, dev) : null;
    if (w !== null) target = Math.min(target, w);
    m = m + Math.max(-ramp, Math.min(ramp, target - m));
    if (a.capacityMWh) {
      if (m > 0 && soc - m / 60 < 0) m = Math.max(0, soc * 60);
      if (m < 0 && soc - m / 60 > a.capacityMWh) m = Math.min(0, -(a.capacityMWh - soc) * 60);
      soc -= m / 60;
      out.soc!.push(soc);
    }
    out.minutes.push(mid);
    out.fpn.push(f);
    out.boal.push(b);
    out.metered.push(m);
    if (out.weather && w !== null) out.weather.push(w);
    const row = out.sps[Math.floor(t / 30)];
    row.fpn += f / 60;
    row.boa += (b - f) / 60;
    row.metered += m / 60;
    row.bmCash += bmCashPerMinute(a, b - f);
  }
  for (const r of out.sps) {
    r.imbalance = r.metered - r.contract - r.boa;
    if (Math.abs(r.imbalance) < 0.005) r.imbalance = 0;
    r.imbCash = r.imbalance * CASH_OUT[state];
  }
  return out;
}

export function clock(min: number): string {
  const total = START_MIN_OF_DAY + Math.round(min);
  const h = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}
