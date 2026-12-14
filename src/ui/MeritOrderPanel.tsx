import { GENERATORS, TOTAL_CAPACITY_MW } from "../sim/generators";
import { useSimStore } from "../sim/store";
import { FUEL_COLOR, FUEL_LABEL } from "../sim/dispatch";

const UNITS = GENERATORS.filter((g) => g.type !== "battery");

export function MeritOrderPanel() {
  const generators = useSimStore((s) => s.generators);
  const srmc = useSimStore((s) => s.srmc);
  const cost = (id: string) => srmc[id];
  // Re-sorted live: gas units move up or down the stack with gas and carbon prices.
  const ORDERED = [...UNITS].sort((a, b) => cost(a.id) - cost(b.id));
  const demandMW = useSimStore((s) => s.demandMW);
  const effectiveDemandMW = useSimStore((s) => s.effectiveDemandMW);
  const activeLfddStages = useSimStore((s) => s.activeLfddStages);
  const clearingPrice = useSimStore((s) => s.clearingPriceGBPPerMWh);
  const marginalId = useSimStore((s) => s.marginalGeneratorId);

  const demandMarkerPct = Math.min(100, (effectiveDemandMW / TOTAL_CAPACITY_MW) * 100);
  const shedMW = demandMW - effectiveDemandMW;

  return (
    <div className="panel">
      <div className="panel-title">
        Merit order <span className="hint">· NESO calls the cheapest generator first</span>
      </div>
      <div className="merit-bar-wrap">
        <div className="merit-bar">
          {ORDERED.map((g) => {
            const widthPct = (g.capacityMW / TOTAL_CAPACITY_MW) * 100;
            const dispatchedFrac = Math.min(
              1,
              (generators[g.id]?.actualMW ?? 0) / g.capacityMW,
            );
            const isMarginal = marginalId === g.id;
            return (
              <div
                key={g.id}
                className={isMarginal ? "merit-seg merit-seg-marginal" : "merit-seg"}
                style={{ width: `${widthPct}%` }}
                title={`${g.name} · £${cost(g.id)}/MWh · ${g.capacityMW.toLocaleString()} MW capacity`}
              >
                <div
                  className="merit-seg-fill"
                  style={{
                    width: `${dispatchedFrac * 100}%`,
                    background: FUEL_COLOR[g.type],
                  }}
                />
                <div className="merit-seg-bg" style={{ background: FUEL_COLOR[g.type] }} />
              </div>
            );
          })}
          <div className="demand-marker" style={{ left: `${demandMarkerPct}%` }}>
            <div
              className="demand-marker-label"
              style={
                demandMarkerPct > 60
                  ? { left: "auto", right: 4, textAlign: "right" }
                  : undefined
              }
            >
              demand{activeLfddStages > 0 ? " (after shedding)" : ""}
            </div>
          </div>
        </div>
      </div>

      {activeLfddStages > 0 && (
        <div className="lfdd-note">
          LFDD stage {activeLfddStages}/9 active, {Math.round(shedMW).toLocaleString()} MW of demand
          disconnected so generation doesn't have to cover it.
        </div>
      )}

      <div className="clearing-price">
        Clearing price:{" "}
        <strong>£{clearingPrice.toFixed(0)}/MWh</strong>
        {marginalId && (
          <span className="hint">
            {" "}
            · set by the marginal unit, {FUEL_LABEL[GENERATORS.find((g) => g.id === marginalId)!.type]}
          </span>
        )}
      </div>

      <table className="merit-table">
        <tbody>
          {ORDERED.map((g) => (
            <tr key={g.id} className={marginalId === g.id ? "marginal-row" : ""}>
              <td>
                <span className="dot" style={{ background: FUEL_COLOR[g.type] }} />
                {g.name}
              </td>
              <td>£{cost(g.id)}/MWh</td>
              <td>
                {Math.round(generators[g.id]?.actualMW ?? 0).toLocaleString()} /{" "}
                {g.capacityMW.toLocaleString()} MW
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
