import { CHAPTERS, PARTS, chapterById } from "../catalog";
import { NOTIONS } from "../notions";
import { useT } from "../prefs";
import { labHref, partHref } from "../router";
import { MarketMap } from "./MarketMap";
import { partProgress } from "./progress";

export function Home() {
  const t = useT();
  const readyCount = Object.keys(NOTIONS).length;
  const total = CHAPTERS.reduce((sum, c) => sum + c.notions.length, 0);

  return (
    <>
      <section className="lr-hero">
        <h1>{t({ en: "The GB power market, from physics to cash-out", fr: "Le marché électrique GB, de la physique au cash-out" })}</h1>
        <p>
          {t({
            en: "Five parts, built from course notes and checked against Elexon, NESO and the exchanges. Every page has something to play with.",
            fr: "Cinq parties, construites à partir de notes de cours et vérifiées auprès d'Elexon, de NESO et des exchanges. Chaque page a un widget à manipuler.",
          })}
        </p>
        <div className="lr-hero-meta">
          {t({ en: `${readyCount} of ${total} pages written`, fr: `${readyCount} pages rédigées sur ${total}` })}
        </div>
      </section>

      <h2 className="lr-section-title">
        <span className="lr-section-kicker">{t({ en: "The big picture", fr: "La vue d'ensemble" })}</span>
        {t({ en: "The journey of a MWh", fr: "Le parcours d'un MWh" })}
      </h2>
      <MarketMap />

      <h2 className="lr-section-title">
        <span className="lr-section-kicker">{t({ en: "The course", fr: "Le cours" })}</span>
        {t({ en: "Five parts", fr: "Cinq parties" })}
      </h2>
      <div className="lr-parts">
        {PARTS.map((p) => {
          const { ready, total: tot } = partProgress(p.chapters);
          return (
            <a key={p.id} href={partHref(p.id)} className={`lr-part lr-part-${p.id}`}>
              <span className="lr-part-roman">{p.roman}</span>
              <span className="lr-part-title">{t(p.title)}</span>
              <span className="lr-part-tagline">{t(p.tagline)}</span>
              <span className="lr-part-chapters">
                {p.chapters.map((id) => {
                  const c = chapterById(id);
                  return c ? <span key={id}>{t(c.title)}</span> : null;
                })}
              </span>
              <span className="lr-part-progress">
                <span className="lr-part-bar">
                  <span style={{ width: `${(100 * ready) / Math.max(tot, 1)}%` }} />
                </span>
                {ready}/{tot}
              </span>
            </a>
          );
        })}
        <a className="lr-part lr-part-lab" href={labHref()}>
          <span className="lr-part-roman">3D</span>
          <span className="lr-part-title">{t({ en: "The Lab", fr: "Le Lab" })}</span>
          <span className="lr-part-tagline">
            {t({
              en: "A playable GB grid: merit order, frequency, LFDD and weather scenarios.",
              fr: "Un réseau GB jouable : merit order, fréquence, LFDD et scénarios météo.",
            })}
          </span>
          <span className="lr-part-cta">{t({ en: "Open the Lab →", fr: "Ouvrir le Lab →" })}</span>
        </a>
      </div>
    </>
  );
}
