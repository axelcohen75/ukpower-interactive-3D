import { useEffect, type ReactNode } from "react";
import { usePrefs } from "../prefs";
import { labHref } from "../router";

export function Layout({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  const lang = usePrefs((s) => s.lang);
  const setLang = usePrefs((s) => s.setLang);
  const theme = usePrefs((s) => s.theme);
  const setTheme = usePrefs((s) => s.setTheme);
  const fr = lang === "fr";

  // Paint the page behind the app too, so overscroll doesn't flash white in dark mode.
  useEffect(() => {
    document.documentElement.dataset.lrTheme = theme;
  }, [theme]);

  return (
    <div className="lr" data-theme={theme}>
      <header className="lr-header">
        <div className="lr-header-inner">
          <a className="lr-brand" href="#/">
            <span className="lr-brand-mark">⚡</span> UK Power
          </a>
          <nav className="lr-nav">
            <a href="#/">{fr ? "Cours" : "Learn"}</a>
            <a href={labHref()}>Lab 3D</a>
            <button
              className="lr-theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? (fr ? "Passer en mode jour" : "Switch to light mode") : fr ? "Passer en mode nuit" : "Switch to dark mode"}
              title={theme === "dark" ? (fr ? "Mode jour" : "Light mode") : fr ? "Mode nuit" : "Dark mode"}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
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
      <main className={wide ? "lr-main lr-main-wide" : "lr-main"}>{children}</main>
      <footer className="lr-footer">
        {fr
          ? "Notes personnelles sur le marché électrique GB, à but pédagogique. Pas un conseil."
          : "Personal notes on the GB power market, for learning. Not advice."}
      </footer>
    </div>
  );
}
