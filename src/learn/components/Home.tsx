import { CHAPTERS, PARTS, chapterById } from "../catalog";
import { NOTIONS } from "../notions";
import { useT } from "../prefs";
import { partHref } from "../router";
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
            en: "Five parts to read in order: each one builds on the previous. Built from course notes, checked against Elexon, NESO and the exchanges, with something to play with on every page.",
            fr: "Cinq parties à lire dans l'ordre : chacune s'appuie sur la précédente. Construites à partir de notes de cours, vérifiées auprès d'Elexon, de NESO et des exchanges, avec un widget à manipuler sur chaque page.",
          })}
        </p>
        <div className="lr-hero-meta">
          {t({ en: `${readyCount} of ${total} pages written`, fr: `${readyCount} page${readyCount > 1 ? "s" : ""} rédigée${readyCount > 1 ? "s" : ""} sur ${total}` })}
        </div>
      </section>

      <ol className="lr-path">
        {PARTS.map((p) => {
          const { ready, total: tot } = partProgress(p.chapters);
          return (
            <li key={p.id} className={`lr-path-step lr-part-${p.id}`}>
              <div className="lr-path-marker" aria-hidden="true">
                <span className="lr-part-roman">{p.roman}</span>
              </div>
              <div className="lr-path-body">
                <a href={partHref(p.id)} className="lr-path-title">
                  {t(p.title)}
                </a>
                <p className="lr-path-tagline">{t(p.tagline)}</p>
                <p className="lr-path-intro">{t(p.intro)}</p>

                <div className="lr-path-cols">
                  <div>
                    <div className="lr-path-label">{t({ en: "In order", fr: "Dans l'ordre" })}</div>
                    <ol className="lr-path-chapters">
                      {p.chapters.map((id) => {
                        const c = chapterById(id);
                        if (!c) return null;
                        const done = c.notions.filter((n) => n.slug in NOTIONS).length;
                        return (
                          <li key={id}>
                            <span className="lr-path-chapter-title">{t(c.title)}</span>
                            <span className="lr-path-chapter-count">
                              {done}/{c.notions.length}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                  <div>
                    <div className="lr-path-label">{t({ en: "You'll be able to answer", fr: "Tu sauras répondre à" })}</div>
                    <ul className="lr-path-questions">
                      {p.questions.map((q, i) => (
                        <li key={i}>{t(q)}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lr-path-foot">
                  <span className="lr-part-progress">
                    <span className="lr-part-bar">
                      <span style={{ width: `${(100 * ready) / Math.max(tot, 1)}%` }} />
                    </span>
                    {t({ en: `${ready}/${tot} pages`, fr: `${ready}/${tot} pages` })}
                  </span>
                  <a href={partHref(p.id)} className="lr-path-cta">
                    {t({ en: `Open part ${p.roman} →`, fr: `Ouvrir la partie ${p.roman} →` })}
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
