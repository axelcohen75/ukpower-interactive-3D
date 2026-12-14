import { GENERATORS } from "./generators";

// Same SRMC formula as the learn site's calculator (Setting the electricity
// price): fuel ÷ efficiency + carbon × emission factor ÷ efficiency + O&M.
const KWH_PER_THERM = 29.3071;
const TCO2_PER_MWH_GAS = 0.184; // gross CV basis, matches HMRC's CPS gas rate
export const CARBON_PRICE_SUPPORT = 18; // £/tCO2 on top of the UK ETS
const VARIABLE_OM = 3; // £/MWh

export const DEFAULT_GAS_P_THERM = 90;
export const DEFAULT_UK_ETS = 40;

/** Electrical efficiency of each gas unit; the older CCGT and the open-cycle
 *  peakers burn more gas per MWh, which is what ranks them higher. */
export const GAS_EFFICIENCY: Record<string, number> = {
  "ccgt-a": 0.55,
  "ccgt-b": 0.48,
  peaker: 0.35,
};

export function gasSrmc(efficiency: number, gasPTherm: number, ukEts: number) {
  const gasPerMwh = (gasPTherm / 100 / KWH_PER_THERM) * 1000;
  const carbon = (ukEts + CARBON_PRICE_SUPPORT) * TCO2_PER_MWH_GAS;
  return (gasPerMwh + carbon) / efficiency + VARIABLE_OM;
}

/** Current SRMC of every unit: gas units follow gas and carbon prices, the rest
 *  keep their fixed value. */
export function srmcMap(gasPTherm: number, ukEts: number): Record<string, number> {
  const out: Record<string, number> = {};
  for (const g of GENERATORS) {
    const eff = GAS_EFFICIENCY[g.id];
    out[g.id] = eff ? Math.round(gasSrmc(eff, gasPTherm, ukEts)) : g.srmc;
  }
  return out;
}

export const DEFAULT_SRMC = srmcMap(DEFAULT_GAS_P_THERM, DEFAULT_UK_ETS);
