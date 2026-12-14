export type DayKind = "normal" | "spring" | "autumn";

export interface SpCell {
  /** Calendar day the SP is numbered in: the EFA day starts on the evening before. */
  day: "prev" | "today";
  sp: number;
  start: string;
  end: string;
  /** Only set on the repeated 01:00 hour of the autumn clock change. */
  zone?: "BST" | "GMT";
  efa: number;
  sub: "A" | "B";
  /** Local clock hour the SP starts in (0-23). */
  hour: number;
}

const BLOCK_START = [23, 3, 7, 11, 15, 19];

function efaBlock(hour: number): number {
  if (hour === 23 || hour < 3) return 1;
  return Math.floor((hour - 3) / 4) + 2;
}

function subBlock(hour: number, efa: number): "A" | "B" {
  const offset = (hour - BLOCK_START[efa - 1] + 24) % 24;
  return offset < 2 ? "A" : "B";
}

const fmt = (h: number, m: number) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

/**
 * Every Settlement Period of one EFA day (23:00 the evening before → 23:00),
 * in local time. On the spring clock change 01:00-02:00 never happens (46 SPs,
 * EFA 1 lasts 3h); in autumn it happens twice, once in BST then once in GMT
 * (50 SPs, EFA 1 lasts 5h).
 */
export function efaDayCells(kind: DayKind): SpCell[] {
  const slots: { hour: number; minute: number; zone?: "BST" | "GMT" }[] = [];
  const hours = [23, ...Array.from({ length: 23 }, (_, i) => i)];
  for (const hour of hours) {
    if (kind === "spring" && hour === 1) continue;
    const passes: ("BST" | "GMT" | undefined)[] = kind === "autumn" && hour === 1 ? ["BST", "GMT"] : [undefined];
    for (const zone of passes) {
      slots.push({ hour, minute: 0, zone });
      slots.push({ hour, minute: 30, zone });
    }
  }

  let todaySp = 0;
  return slots.map((slot, i) => {
    const next = slots[i + 1];
    const day = slot.hour === 23 && i < 2 ? "prev" : "today";
    const sp = day === "prev" ? 47 + i : ++todaySp;
    const efa = efaBlock(slot.hour);
    return {
      day,
      sp,
      start: fmt(slot.hour, slot.minute),
      end: next ? fmt(next.hour, next.minute) : "23:00",
      zone: slot.zone,
      efa,
      sub: subBlock(slot.hour, efa),
      hour: slot.hour,
    };
  });
}
