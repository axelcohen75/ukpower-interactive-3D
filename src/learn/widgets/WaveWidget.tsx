import { useEffect, useRef, useState } from "react";
import { useT } from "../prefs";

const RMS = 230; // GB socket voltage
const PEAK = Math.round(RMS * Math.SQRT2); // ≈ 325 V

export function WaveWidget() {
  const t = useT();
  const [hz, setHz] = useState<50 | 60>(50);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const raf = useRef<number | null>(null);

  // Slowed down ×100 so the eye can follow it: real life is far too fast.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((p) => (p + dt * hz * 0.01 * 2 * Math.PI) % (2 * Math.PI));
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [playing, hz]);

  const W = 600;
  const H = 170;
  const mid = H / 2;
  const amp = 64;
  const N = 200;
  const cycles = hz === 50 ? 2.5 : 3; // 50 ms window
  const ac = Array.from({ length: N + 1 }, (_, i) => {
    const x = (i / N) * W;
    const y = mid - Math.sin((i / N) * cycles * 2 * Math.PI - phase) * amp;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const dcY = mid - amp * (RMS / PEAK);
  const nowAc = Math.sin(-phase);
  const direction = nowAc >= 0 ? "→" : "←";

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "AC vs DC on the oscilloscope", fr: "AC vs DC à l'oscilloscope" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "DC holds one direction. AC swings back and forth: in GB, a full cycle every 20 milliseconds. Slowed down 100 times here so you can follow it.",
          fr: "Le DC garde une seule direction. L'AC fait des allers-retours : en GB, un cycle complet toutes les 20 millisecondes. Ralenti 100 fois ici pour que tu puisses suivre.",
        })}
      </p>
      <div className="lr-chips">
        <button className={hz === 50 ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setHz(50)}>
          50 Hz (GB, Europe)
        </button>
        <button className={hz === 60 ? "lr-chip lr-chip-on" : "lr-chip"} onClick={() => setHz(60)}>
          60 Hz ({t({ en: "North America", fr: "Amérique du Nord" })})
        </button>
        <button className="lr-chip" onClick={() => setPlaying((p) => !p)}>
          {playing ? t({ en: "Pause", fr: "Pause" }) : t({ en: "Play", fr: "Lecture" })}
        </button>
      </div>

      <div className="lr-chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="lr-chart" role="img" aria-label="AC and DC waveforms">
          <line x1={0} x2={W} y1={mid} y2={mid} className="lr-grid" />
          <line x1={0} x2={W} y1={mid - amp} y2={mid - amp} className="lr-grid-dash" />
          <line x1={0} x2={W} y1={mid + amp} y2={mid + amp} className="lr-grid-dash" />
          <text x={4} y={mid - amp - 4} className="lr-axis">
            +{PEAK} V
          </text>
          <text x={4} y={mid + amp + 12} className="lr-axis">
            −{PEAK} V
          </text>
          <line x1={0} x2={W} y1={dcY} y2={dcY} className="lr-wave-dc" />
          <path d={ac} className="lr-wave-v" />
          <circle cx={0} cy={mid - nowAc * amp} r={6} className="lr-wave-dot" />
        </svg>
      </div>
      <div className="lr-legend">
        <span>
          <i className="lr-key lr-key-v" /> AC
        </span>
        <span>
          <i className="lr-key lr-key-dc" /> DC ({RMS} V)
        </span>
        <span>
          {t({ en: "current flowing", fr: "sens du courant" })} : <b>{direction}</b>
        </span>
      </div>

      <div className="lr-stats-grid">
        <div>
          <div className="lr-stat-label">{t({ en: "Cycles per second", fr: "Cycles par seconde" })}</div>
          <div className="lr-stat-small">{hz}</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Changes of direction per second", fr: "Changements de sens par seconde" })}</div>
          <div className="lr-stat-small">{hz * 2}</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "One cycle lasts", fr: "Un cycle dure" })}</div>
          <div className="lr-stat-small">{(1000 / hz).toFixed(1)} ms</div>
        </div>
        <div>
          <div className="lr-stat-label">{t({ en: "Peak vs \"230 V\"", fr: "Crête vs « 230 V »" })}</div>
          <div className="lr-stat-small">
            {PEAK} V {t({ en: "peak", fr: "crête" })} = {RMS} V RMS
          </div>
        </div>
      </div>

      <figcaption className="lr-widget-note">
        {t({
          en: `The "230 V" of a GB socket is an RMS value: the DC voltage that would heat a kettle just as much. The AC wave actually peaks at about ${PEAK} V. And 50 Hz means 50 full cycles, so the current changes direction 100 times a second.`,
          fr: `Les « 230 V » d'une prise GB sont une valeur efficace (RMS) : la tension continue qui chaufferait autant une bouilloire. L'onde AC culmine en réalité vers ${PEAK} V. Et 50 Hz, c'est 50 cycles complets, donc le courant change de sens 100 fois par seconde.`,
        })}
      </figcaption>
    </figure>
  );
}
