import type { ReactNode } from "react";
import { usePrefs } from "../prefs";
import { labHref } from "../router";

export function Layout({ children }: { children: ReactNode }) {
  const lang = usePrefs((s) => s.lang);
  const setLang = usePrefs((s) => s.setLang);

  return (
    <div className="lr">
      <header className="lr-header">
        <div className="lr-header-inner">
          <a className="lr-brand" href="#/">
            <span className="lr-brand-mark">⚡</span> UK Power
          </a>
          <nav className="lr-nav">
            <a href="#/">{lang === "fr" ? "Cours" : "Learn"}</a>
            <a href={labHref()}>Lab 3D</a>
            <div className="lr-lang" role="group" aria-label="Language">
              {(["en", "fr"] as const).map((l) => (
                <button key={l} className={lang === l ? "lr-lang-on" : ""} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>
      <main className="lr-main">{children}</main>
      <footer className="lr-footer">
        {lang === "fr"
          ? "Notes personnelles sur le marché électrique GB — à but pédagogique, pas un conseil."
          : "Personal notes on the GB power market — for learning, not advice."}
      </footer>
    </div>
  );
}
