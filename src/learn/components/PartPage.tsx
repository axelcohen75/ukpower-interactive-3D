import { PARTS, chapterById } from "../catalog";
import { NOTIONS } from "../notions";
import { useT } from "../prefs";
import { notionHref, partHref } from "../router";
import { MarketMap } from "./MarketMap";
import { partProgress } from "./progress";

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
          <p>{t(part.intro)}</p>
          <div className="lr-hero-meta">
            {t({ en: `${ready} of ${total} page${total > 1 ? "s" : ""} written`, fr: `${ready} page${ready > 1 ? "s" : ""} rédigée${ready > 1 ? "s" : ""} sur ${total}` })}
          </div>
        </div>
      </header>

      {part.id === "journey" && (
        <>
          <h2 className="lr-section-title">
            <span className="lr-section-kicker">{t({ en: "The big picture", fr: "La vue d'ensemble" })}</span>
            {t({ en: "The journey of a MWh", fr: "Le parcours d'un MWh" })}
          </h2>
          <MarketMap />
        </>
      )}

      {part.chapters.map((cid, ci) => {
        const c = chapterById(cid);
        if (!c) return null;
        return (
          <section key={cid} className="lr-partchap">
            <h2>
              <span className="lr-partchap-num">{ci + 1}</span>
              {t(c.title)}
            </h2>
            <p className="lr-partchap-blurb">{t(c.blurb)}</p>
            <ol className="lr-steps">
              {c.notions.map((n, ni) => {
                const content = NOTIONS[n.slug];
                const num = `${ci + 1}.${ni + 1}`;
                if (content) {
                  return (
                    <li key={n.slug} className="lr-step">
                      <a href={notionHref(n.slug)} className="lr-step-link">
                        <span className="lr-step-num">{num}</span>
                        <span className="lr-step-main">
                          <span className="lr-step-title">{t(n.title)}</span>
                          <span className="lr-step-lede">{t(content.lede)}</span>
                        </span>
                        <span className="lr-step-meta">{content.minutes} min</span>
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={n.slug} className="lr-step lr-step-soon">
                    <a href={notionHref(n.slug)} className="lr-step-link">
                      <span className="lr-step-num">{num}</span>
                      <span className="lr-step-main">
                        <span className="lr-step-title">{t(n.title)}</span>
                      </span>
                      <span className="lr-step-meta">
                        {n.lab ? t({ en: "Lab only for now", fr: "Lab pour l'instant" }) : t({ en: "coming", fr: "à venir" })}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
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
