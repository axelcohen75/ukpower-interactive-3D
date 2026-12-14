import { useMemo, useState } from "react";
import { useT, type L } from "../prefs";
import { efaDayCells, type DayKind, type SpCell } from "./efa";

type ProductId = "baseload" | "peak" | "overnight" | "block";

const DAY_KINDS: { id: DayKind; label: L }[] = [
  { id: "normal", label: { en: "Normal day", fr: "Jour normal" } },
  { id: "spring", label: { en: "Spring clock change", fr: "Passage à l'heure d'été" } },
  { id: "autumn", label: { en: "Autumn clock change", fr: "Passage à l'heure d'hiver" } },
];

const PRODUCTS: { id: ProductId; label: L }[] = [
  { id: "baseload", label: { en: "Baseload", fr: "Baseload" } },
  { id: "peak", label: { en: "Peak (EFA 3–5)", fr: "Peak (EFA 3–5)" } },
  { id: "overnight", label: { en: "Overnight (EFA 1–2)", fr: "Overnight (EFA 1–2)" } },
  { id: "block", label: { en: "Single EFA block", fr: "Un EFA block" } },
];

function spRange(cells: SpCell[], prevLabel: string) {
  const prev = cells.filter((c) => c.day === "prev");
  const today = cells.filter((c) => c.day === "today");
  const part = (xs: SpCell[]) => (xs.length === 1 ? `SP${xs[0].sp}` : `SP${xs[0].sp}–${xs[xs.length - 1].sp}`);
  return [prev.length ? `${part(prev)} (${prevLabel})` : null, today.length ? part(today) : null].filter(Boolean).join(" + ");
}

export function EfaDayWidget() {
  const t = useT();
  const [kind, setKind] = useState<DayKind>("normal");
  const [product, setProduct] = useState<ProductId>("block");
  const [block, setBlock] = useState(1);
  const [sub, setSub] = useState<"full" | "A" | "B">("full");
  const [picked, setPicked] = useState(0);

  const cells = useMemo(() => efaDayCells(kind), [kind]);

  const inProduct = (c: SpCell) => {
    if (product === "baseload") return true;
    if (product === "peak") return c.efa >= 3 && c.efa <= 5;
    if (product === "overnight") return c.efa <= 2;
    return c.efa === block && (sub === "full" || c.sub === sub);
  };

  const selected = cells.filter(inProduct);
  const hours = selected.length / 2;
  const pickedCell = cells[Math.min(picked, cells.length - 1)];
  const prevLabel = t({ en: "previous day", fr: "veille" });

  const blocks = [1, 2, 3, 4, 5, 6].map((b) => {
    const bc = cells.filter((c) => c.efa === b);
    return { b, count: bc.length, start: bc[0].start, end: bc[bc.length - 1].end, on: bc.some(inProduct) };
  });

  // clock labels: one per local hour actually lived (01 appears twice in autumn)
  const hourMarks = cells.filter((c) => c.start.endsWith(":00"));

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Two clocks, one day", fr: "Deux horloges, une journée" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "Pick a product: it's traded as EFA blocks, but delivered and settled as half-hour Settlement Periods. Click any half-hour to see exactly which SP it is.",
          fr: "Choisis un produit : il se trade en EFA blocks, mais se livre et se règle en Settlement Periods d'une demi-heure. Clique sur n'importe quelle demi-heure pour voir de quel SP il s'agit.",
        })}
      </p>

      <div className="lr-chips" role="group" aria-label={t({ en: "Day type", fr: "Type de jour" })}>
        {DAY_KINDS.map((d) => (
          <button key={d.id} className={kind === d.id ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => { setKind(d.id); setPicked(0); }}>
            {t(d.label)}
          </button>
        ))}
      </div>
      <div className="lr-chips" role="group" aria-label={t({ en: "Product", fr: "Produit" })}>
        {PRODUCTS.map((p) => (
          <button key={p.id} className={product === p.id ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setProduct(p.id)}>
            {t(p.label)}
          </button>
        ))}
      </div>
      {product === "block" && (
        <div className="lr-chips lr-chips-sub">
          {[1, 2, 3, 4, 5, 6].map((b) => (
            <button key={b} className={block === b ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setBlock(b)}>
              EFA {b}
            </button>
          ))}
          <span className="lr-chips-sep" />
          {(["full", "A", "B"] as const).map((s) => (
            <button key={s} className={sub === s ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setSub(s)}>
              {s === "full" ? t({ en: "Whole block", fr: "Bloc entier" }) : `${block}${s}`}
            </button>
          ))}
        </div>
      )}

      <div className="lr-efa">
        <div className="lr-efa-row-label">{t({ en: "Traded in", fr: "Tradé en" })}</div>
        <div className="lr-efa-blocks">
          {blocks.map((b) => (
            <div
              key={b.b}
              className={`lr-efa-block${b.count !== 8 ? " lr-efa-block-odd" : ""}${b.on ? " lr-efa-block-on" : ""}`}
              style={{ flexGrow: b.count }}
            >
              <strong>EFA {b.b}</strong>
              <span>
                {b.start}–{b.end}
              </span>
            </div>
          ))}
        </div>

        <div className="lr-efa-row-label">{t({ en: "Settled in", fr: "Réglé en" })}</div>
        <div className="lr-efa-sps">
          {cells.map((c, i) => (
            <button
              key={i}
              className={[
                "lr-sp",
                inProduct(c) ? "lr-sp-on" : "",
                i === picked ? "lr-sp-picked" : "",
                c.day === "prev" ? "lr-sp-prev" : "",
                i === 2 ? "lr-sp-midnight" : "",
              ].join(" ")}
              onClick={() => setPicked(i)}
              title={`${c.day === "prev" ? `${prevLabel} · ` : ""}SP${c.sp} · ${c.start}–${c.end}`}
              aria-label={`SP${c.sp} ${c.start}`}
            />
          ))}
        </div>
        <div className="lr-efa-hours">
          {hourMarks.map((c, i) => (
            <span key={i} style={{ flexGrow: 1 }}>
              {c.start.slice(0, 2)}
              {c.zone ? <sub>{c.zone}</sub> : null}
            </span>
          ))}
        </div>
        <div className="lr-efa-daymark">
          <span>← {t({ en: "previous day", fr: "veille" })}</span>
          <span>{t({ en: "midnight: calendar day changes, SP numbering restarts at 1", fr: "minuit : le jour calendaire change, la numérotation repart à SP1" })} →</span>
        </div>
      </div>

      <div className="lr-stats">
        <div>
          <div className="lr-stat-label">{t({ en: "Delivery per 1 MW traded", fr: "Livraison pour 1 MW tradé" })}</div>
          <div className="lr-stat-big">{hours} MWh</div>
        </div>
        <div className="lr-stat-right">
          <div className="lr-stat-label">{t({ en: "Settlement Periods", fr: "Settlement Periods" })}</div>
          <div className="lr-stat-mid">{selected.length} SPs</div>
        </div>
      </div>
      <div className="lr-stats-grid">
        <div>
          <div className="lr-stat-label">{t({ en: "Local time", fr: "Heure locale" })}</div>
          <div className="lr-stat-small">
            {selected[0].start} → {selected[selected.length - 1].end} · {hours}h
          </div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Which SPs", fr: "Quels SP" })}</div>
          <div className="lr-stat-small">{spRange(selected, prevLabel)}</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Clicked half-hour", fr: "Demi-heure cliquée" })}</div>
          <div className="lr-stat-small">
            SP{pickedCell.sp}
            {pickedCell.day === "prev" ? ` (${prevLabel})` : ""} · {pickedCell.start}–{pickedCell.end}
            {pickedCell.zone ? ` ${pickedCell.zone}` : ""} · EFA {pickedCell.efa}
            {pickedCell.sub}
          </div>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: "Select EFA 1 on a normal day: 4 hours, starting with SP47 and SP48 of the previous day. Switch to the autumn clock change: same block, 5 hours, because the hour from 01:00 to 02:00 happens twice. Then pick Peak on both clock-change days: always 07:00 to 19:00, but the SP numbers shift.",
          fr: "Sélectionne EFA 1 un jour normal : 4 heures, qui commencent par les SP47 et SP48 de la veille. Passe au changement d'heure d'automne : même bloc, 5 heures, parce que l'heure de 01:00 à 02:00 se produit deux fois. Puis choisis Peak les deux jours de changement d'heure : toujours de 07:00 à 19:00, mais les numéros de SP se décalent.",
        })}
      </figcaption>
    </figure>
  );
}
