export function hhmm(minOfDay: number): string {
  const m = Math.round(minOfDay);
  return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
