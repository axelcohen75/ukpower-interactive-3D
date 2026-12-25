import { PARTS, chapterById } from "../catalog";
import { NOTIONS } from "../notions";
import { useT } from "../prefs";
import { notionHref, partHref } from "../router";
import { partProgress } from "./progress";
import { MarketMap } from "./MarketMap";

export function PartPage({ id }: { id: string }) {
  const t = useT();
  const idx = PARTS.findIndex((p) => p.id === id);
  const part = PARTS[idx];
  if (!part) {
    return (
      <div className="lr-empty">
        <p>{t({ en: "This part doesn't exist.", fr: "Cette partie n'existe pas." })}</p>
        <a href="#/">← {t({ en: "Home", fr: "Accueil" })}</a>
      </div>
    );
  }
  const prev = PARTS[idx - 1];
  const next = PARTS[idx + 1];
  const { ready, total } = partProgress(part.chapters);

  return (
    <div className={`lr-partpage lr-part-${part.id}`}>
      <a className="lr-crumb" href="#/">
        ← {t({ en: "Home", fr: "Accueil" })}
      </a>
      <header className="lr-partpage-head">
        <span className="lr-part-roman">{part.roman}</span>
        <div>
          <h1>{t(part.title)}</h1>
          <p>{t(part.tagline)}</p>
          <div className="lr-hero-meta">
            {t({ en: `${ready} of ${total} pages written`, fr: `${ready} pages rédigées sur ${total}` })}
          </div>
        </div>
      </header>

      {part.id === "journey" && <MarketMap />}

      {part.chapters.map((cid) => {
        const c = chapterById(cid);
        if (!c) return null;
        const written = c.notions.filter((n) => n.slug in NOTIONS);
        const soon = c.notions.filter((n) => !(n.slug in NOTIONS));
        return (
          <section key={cid} className="lr-partchap">
            <h2>{t(c.title)}</h2>
            <p className="lr-partchap-blurb">{t(c.blurb)}</p>
            {written.length > 0 && (
              <div className="lr-cards">
                {written.map((n) => {
                  const content = NOTIONS[n.slug];
                  return (
                    <a key={n.slug} href={notionHref(n.slug)} className="lr-card">
                      <span className="lr-card-title">{t(n.title)}</span>
                      <span className="lr-card-lede">{t(content.lede)}</span>
                      <span className="lr-card-meta">
                        {content.minutes} min · {t({ en: "interactive", fr: "interactif" })}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
            {soon.length > 0 && (
              <ul className="lr-soonlist">
                {soon.map((n) => (
                  <li key={n.slug}>
                    {n.lab ? <a href={notionHref(n.slug)}>{t(n.title)}</a> : t(n.title)}
                    <span className="lr-soon">{t({ en: "soon", fr: "bientôt" })}</span>
                    {n.lab && <span className="lr-badge lr-badge-lab">{t({ en: "Lab scenario", fr: "Scénario Lab" })}</span>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      <nav className="lr-prevnext">
        {prev ? (
          <a href={partHref(prev.id)}>
            <span>
              ← {t({ en: "Part", fr: "Partie" })} {prev.roman}
            </span>
            <strong>{t(prev.title)}</strong>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a href={partHref(next.id)} className="lr-next">
            <span>
              {t({ en: "Part", fr: "Partie" })} {next.roman} →
            </span>
            <strong>{t(next.title)}</strong>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
