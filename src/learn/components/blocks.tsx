import { useState, type ReactNode } from "react";
import { findNotion } from "../catalog";
import { usePrefs, useT } from "../prefs";
import { notionHref } from "../router";
import type { Pitfall, QuizItem } from "../notions/types";

/** Inline link to another notion, e.g. <NL slug="capacity-market">Capacity Market</NL>. */
export function NL({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <a className="lr-nl" href={notionHref(slug)}>
      {children}
    </a>
  );
}

/** A short redirect to another notion: says how it connects to the current
 *  one, and links there, instead of re-explaining it here. */
export function Related({ slug, children }: { slug: string; children: ReactNode }) {
  const t = useT();
  const found = findNotion(slug);
  if (!found) return null;
  return (
    <a className="lr-related" href={notionHref(slug)}>
      <span className="lr-related-head">
        <span className="lr-related-label">{t({ en: "Linked notion", fr: "Lien avec" })}</span>
        <span className="lr-related-title">{t(found.notion.title)}</span>
        <span className="lr-related-ch">
          {t({ en: "Ch.", fr: "Ch." })} {found.chapterNumber}
        </span>
      </span>
      <span className="lr-related-why">{children}</span>
      <span className="lr-related-go">→</span>
    </a>
  );
}

export function Analogy({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <aside className="lr-callout lr-callout-analogy">
      <div className="lr-callout-label">{t({ en: "Think of it like this", fr: "Pour te le représenter" })}</div>
      {children}
    </aside>
  );
}

export function KeyIdea({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <aside className="lr-callout lr-callout-key">
      <div className="lr-callout-label">{t({ en: "Key idea", fr: "L'idée clé" })}</div>
      {children}
    </aside>
  );
}

/** A real event or real market data that illustrates the notion. */
export function RealWorld({ title, children }: { title: string; children: ReactNode }) {
  const t = useT();
  return (
    <aside className="lr-callout lr-callout-real">
      <div className="lr-callout-label">{t({ en: "In real life", fr: "Dans la vraie vie" })}</div>
      <div className="lr-real-title">{title}</div>
      {children}
    </aside>
  );
}

/** A collapsible "did you know" bubble: general knowledge around the notion,
 *  hidden by default so it never slows down the main read. */
export function Fact({ title, children }: { title: string; children: ReactNode }) {
  const t = useT();
  return (
    <details className="lr-fact">
      <summary>
        <span className="lr-fact-tag">{t({ en: "Did you know?", fr: "Le saviez-vous ?" })}</span>
        <span className="lr-fact-title">{title}</span>
      </summary>
      <div className="lr-fact-body">{children}</div>
    </details>
  );
}

export interface TimelineStep {
  when: string;
  what: string;
  detail: string;
  /** Highlight the steps that lock something (gate closure, deadlines). */
  key?: boolean;
}

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="lr-timeline">
      {steps.map((s, i) => (
        <li key={i} className={s.key ? "lr-tl-key" : undefined}>
          <div className="lr-tl-when">{s.when}</div>
          <div>
            <div className="lr-tl-what">{s.what}</div>
            <div className="lr-tl-detail">{s.detail}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export interface SourceLink {
  label: string;
  url: string;
}

export function Sources({ items }: { items: SourceLink[] }) {
  const t = useT();
  return (
    <section className="lr-sources">
      <h2>{t({ en: "Sources & further reading", fr: "Sources & pour aller plus loin" })}</h2>
      <ul>
        {items.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Warning({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="lr-callout lr-callout-warn">
      <div className="lr-callout-label">{title}</div>
      {children}
    </aside>
  );
}

export function Pitfalls({ items }: { items: Pitfall[] }) {
  const t = useT();
  return (
    <section className="lr-section">
      <h2>{t({ en: "Where people go wrong", fr: "Les pièges classiques" })}</h2>
      <ol className="lr-pitfalls">
        {items.map((p, i) => (
          <li key={i}>
            <div className="lr-myth">{t(p.myth)}</div>
            <div className="lr-truth">{t(p.truth)}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function QuizQuestion({ item, index }: { item: QuizItem; index: number }) {
  const [open, setOpen] = useState(false);
  const t = useT();
  return (
    <li className="lr-quiz-item">
      <div className="lr-quiz-q">
        <span className="lr-quiz-num">{index + 1}</span>
        {t(item.q)}
      </div>
      {open ? (
        <div className="lr-quiz-a">{t(item.a)}</div>
      ) : (
        <button className="lr-btn-ghost" onClick={() => setOpen(true)}>
          {t({ en: "Show the answer", fr: "Voir la réponse" })}
        </button>
      )}
    </li>
  );
}

export function Quiz({ items }: { items: QuizItem[] }) {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  return (
    <section className="lr-section">
      <h2>{t({ en: "Test yourself", fr: "Teste-toi" })}</h2>
      {/* keyed by language so revealed answers reset cleanly when switching */}
      <ol className="lr-quiz" key={lang}>
        {items.map((item, i) => (
          <QuizQuestion key={i} item={item} index={i} />
        ))}
      </ol>
    </section>
  );
}
