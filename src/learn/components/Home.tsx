import { CHAPTERS } from "../catalog";
import { NOTIONS } from "../notions";
import { useT } from "../prefs";
import { labHref, notionHref } from "../router";

export function Home() {
  const t = useT();
  const readyCount = Object.keys(NOTIONS).length;
  const total = CHAPTERS.reduce((sum, c) => sum + c.notions.length, 0);

  return (
    <>
      <section className="lr-hero">
        <h1>{t({ en: "The GB power market, one notion at a time", fr: "Le marché électrique GB, une notion à la fois" })}</h1>
        <p>
          {t({
            en: "From the physics of the grid to the Balancing Mechanism and RES trading. Each notion has a simple explanation, a detailed one and, where it helps, something to play with.",
            fr: "De la physique du réseau au Balancing Mechanism et au RES trading. Chaque notion a une explication simple, une version détaillée et, quand c'est utile, un widget à manipuler.",
          })}
        </p>
        <div className="lr-hero-meta">
          {t({
            en: `${readyCount} of ${total} notions written · ${CHAPTERS.length} chapters`,
            fr: `${readyCount} notions rédigées sur ${total} · ${CHAPTERS.length} chapitres`,
          })}
        </div>
      </section>

      <a className="lr-lab-card" href={labHref()}>
        <div>
          <div className="lr-lab-card-title">{t({ en: "The 3D Lab", fr: "Le Lab 3D" })}</div>
          <div className="lr-lab-card-text">
            {t({
              en: "A playable GB grid with the merit order, frequency, LFDD and named weather scenarios (cold snap, Dunkelflaute, eclipse).",
              fr: "Un réseau GB jouable, avec le merit order, la fréquence, le LFDD et des scénarios météo (vague de froid, Dunkelflaute, éclipse).",
            })}
          </div>
        </div>
        <span className="lr-lab-card-arrow">→</span>
      </a>

      <ol className="lr-chapters">
        {CHAPTERS.map((chapter, ci) => (
          <li key={chapter.id} className="lr-chapter">
            <div className="lr-chapter-head">
              <span className="lr-chapter-num">{ci + 1}</span>
              <div>
                <h2>{t(chapter.title)}</h2>
                <p>{t(chapter.blurb)}</p>
              </div>
            </div>
            <ul className="lr-notion-list">
              {chapter.notions.map((notion) => {
                const ready = notion.slug in NOTIONS;
                if (ready) {
                  return (
                    <li key={notion.slug}>
                      <a href={notionHref(notion.slug)} className="lr-notion-link">
                        {t(notion.title)}
                        <span className="lr-badge">{t({ en: "Interactive", fr: "Interactif" })}</span>
                      </a>
                    </li>
                  );
                }
                if (notion.lab) {
                  // Opens the reading page (with a Lab button on it), not the Lab itself.
                  return (
                    <li key={notion.slug}>
                      <a href={notionHref(notion.slug)} className="lr-notion-link lr-notion-link-soon">
                        {t(notion.title)}
                        <span className="lr-soon">{t({ en: "soon", fr: "bientôt" })}</span>
                        <span className="lr-badge lr-badge-lab">{t({ en: "Lab scenario", fr: "Scénario Lab" })}</span>
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={notion.slug} className="lr-notion-soon">
                    {t(notion.title)}
                    <span className="lr-soon">{t({ en: "soon", fr: "bientôt" })}</span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}
