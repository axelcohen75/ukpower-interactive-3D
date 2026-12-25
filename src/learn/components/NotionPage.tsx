import { PARTS, chapterById, findNotion } from "../catalog";
import { NOTIONS } from "../notions";
import { usePrefs, useT } from "../prefs";
import { labHref, notionHref, partHref } from "../router";
import { Pitfalls, Quiz } from "./blocks";

// Reading order follows the parts, not the order of the notes.
const READY_ORDER = PARTS.flatMap((p) => p.chapters)
  .flatMap((id) => chapterById(id)?.notions.map((n) => n.slug) ?? [])
  .filter((slug) => slug in NOTIONS);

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

  const found = findNotion(slug);
  const content = NOTIONS[slug];

  if (!found) {
    return (
      <div className="lr-empty">
        <p>{t({ en: "This notion doesn't exist.", fr: "Cette notion n'existe pas." })}</p>
        <a href="#/">← {t({ en: "Home", fr: "Accueil" })}</a>
      </div>
    );
  }

  const { chapter, notion, part } = found;
  const crumb = (
    <a className="lr-crumb" href={part ? partHref(part.id) : "#/"}>
      {part && (
        <>
          {t({ en: "Part", fr: "Partie" })} {part.roman} · {t(part.title)}
          <span className="lr-crumb-sep">›</span>
        </>
      )}
      {t(chapter.title)}
    </a>
  );

  if (!content) {
    return (
      <div className="lr-empty">
        {crumb}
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
          <a href="#/">← {t({ en: "Home", fr: "Accueil" })}</a>
        </p>
      </div>
    );
  }

  const idx = READY_ORDER.indexOf(slug);
  const prev = idx > 0 ? findNotion(READY_ORDER[idx - 1]) : null;
  const next = idx < READY_ORDER.length - 1 ? findNotion(READY_ORDER[idx + 1]) : null;
  const Body = content.Body;

  return (
    <article className="lr-article">
      {crumb}
      <h1>{t(notion.title)}</h1>
      <blockquote className="lr-keyline">{t(content.lede)}</blockquote>
      <Prereqs slugs={content.prereqs} />

      <div className="lr-depth-row">
        <span className="lr-minutes">
          {content.minutes} min {t({ en: "read", fr: "de lecture" })}
        </span>
      </div>

      <div className="lr-body">
        <Body lang={lang} />
      </div>

      {notion.lab && <LabButton scenario={notion.lab} />}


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
