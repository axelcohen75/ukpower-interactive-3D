import { CHAPTERS, findNotion } from "../catalog";
import { NOTIONS } from "../notions";
import { usePrefs, useT } from "../prefs";
import { labHref, notionHref } from "../router";
import { Pitfalls, Quiz } from "./blocks";

const READY_ORDER = CHAPTERS.flatMap((c) => c.notions.map((n) => n.slug)).filter((slug) => slug in NOTIONS);

function LabButton({ scenario }: { scenario: string }) {
  const t = useT();
  return (
    <a className="lr-lab-btn" href={labHref(scenario)}>
      {t({ en: "Play this scenario in the 3D Lab →", fr: "Jouer ce scénario dans le Lab 3D →" })}
    </a>
  );
}

function Prereqs({ slugs }: { slugs: string[] }) {
  const t = useT();
  if (slugs.length === 0) return null;
  return (
    <div className="lr-prereqs">
      <span className="lr-prereqs-label">{t({ en: "Prerequisites", fr: "Prérequis" })}</span>
      {slugs.map((slug) => {
        const p = findNotion(slug);
        if (!p) return null;
        const ready = slug in NOTIONS;
        return (
          <a key={slug} href={notionHref(slug)} className={ready ? "lr-prereq" : "lr-prereq lr-prereq-soon"}>
            {t(p.notion.title)}
            {!ready && <span className="lr-soon">{t({ en: "soon", fr: "bientôt" })}</span>}
          </a>
        );
      })}
    </div>
  );
}

export function NotionPage({ slug }: { slug: string }) {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const depth = usePrefs((s) => s.depth);
  const setDepth = usePrefs((s) => s.setDepth);

  const found = findNotion(slug);
  const content = NOTIONS[slug];

  if (!found) {
    return (
      <div className="lr-empty">
        <p>{t({ en: "This notion doesn't exist.", fr: "Cette notion n'existe pas." })}</p>
        <a href="#/">← {t({ en: "All chapters", fr: "Tous les chapitres" })}</a>
      </div>
    );
  }

  const { chapter, chapterNumber, notion } = found;

  if (!content) {
    return (
      <div className="lr-empty">
        <a className="lr-crumb" href="#/">
          {t({ en: "Chapter", fr: "Chapitre" })} {chapterNumber} · {t(chapter.title)}
        </a>
        <h1>{t(notion.title)}</h1>
        <p className="lr-empty-text">
          {t({
            en: "This page is still being written from the notes.",
            fr: "Cette page est encore en cours de rédaction à partir des notes.",
          })}
          {notion.lab &&
            t({
              en: " In the meantime, the scenario is already playable in the 3D Lab.",
              fr: " En attendant, le scénario est déjà jouable dans le Lab 3D.",
            })}
        </p>
        {notion.lab && <LabButton scenario={notion.lab} />}
        <p>
          <a href="#/">← {t({ en: "All chapters", fr: "Tous les chapitres" })}</a>
        </p>
      </div>
    );
  }

  const idx = READY_ORDER.indexOf(slug);
  const prev = idx > 0 ? findNotion(READY_ORDER[idx - 1]) : null;
  const next = idx < READY_ORDER.length - 1 ? findNotion(READY_ORDER[idx + 1]) : null;
  const Body = depth === "simple" ? content.Simple : content.Detailed;

  return (
    <article className="lr-article">
      <a className="lr-crumb" href="#/">
        {t({ en: "Chapter", fr: "Chapitre" })} {chapterNumber} · {t(chapter.title)}
      </a>
      <h1>{t(notion.title)}</h1>
      <blockquote className="lr-keyline">{t(content.lede)}</blockquote>
      <Prereqs slugs={content.prereqs} />

      <div className="lr-depth-row">
        <div className="lr-depth" role="group" aria-label={t({ en: "Explanation depth", fr: "Niveau d'explication" })}>
          <button className={depth === "simple" ? "lr-depth-on" : ""} onClick={() => setDepth("simple")}>
            {t({ en: "Simple", fr: "Simple" })}
          </button>
          <button className={depth === "detailed" ? "lr-depth-on" : ""} onClick={() => setDepth("detailed")}>
            {t({ en: "Detailed", fr: "Détaillé" })}
          </button>
        </div>
        <span className="lr-minutes">
          {content.minutes} min {t({ en: "read", fr: "de lecture" })}
        </span>
      </div>

      <div className="lr-body">
        <Body lang={lang} />
      </div>

      {notion.lab && <LabButton scenario={notion.lab} />}

      {depth === "simple" && (
        <button
          className="lr-upsell"
          onClick={() => {
            setDepth("detailed");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span>
            <strong>{t({ en: "Ready for the full picture?", fr: "Prêt pour la version complète ?" })}</strong>
            <br />
            {t({
              en: "The detailed version goes step by step, with the edge cases and the simplifications spelled out.",
              fr: "La version détaillée avance pas à pas, avec les cas limites et les simplifications expliqués.",
            })}
          </span>
          <span className="lr-upsell-cta">{t({ en: "Read the detailed version →", fr: "Lire la version détaillée →" })}</span>
        </button>
      )}

      <Pitfalls items={content.pitfalls} />
      <Quiz items={content.quiz} />

      <nav className="lr-prevnext">
        {prev ? (
          <a href={notionHref(prev.notion.slug)}>
            <span>← {t({ en: "Previous", fr: "Précédent" })}</span>
            <strong>{t(prev.notion.title)}</strong>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a href={notionHref(next.notion.slug)} className="lr-next">
            <span>{t({ en: "Next", fr: "Suivant" })} →</span>
            <strong>{t(next.notion.title)}</strong>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
