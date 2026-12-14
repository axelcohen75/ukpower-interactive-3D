import { create } from "zustand";

export type Lang = "en" | "fr";
export type Depth = "simple" | "detailed";
/** A value available in both site languages. */
export type L<T = string> = { en: T; fr: T };

function load<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    if (v && (allowed as readonly string[]).includes(v)) return v as T;
  } catch {
    // storage blocked (private mode, sandbox) — fall back to the default
  }
  return fallback;
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // non-critical: the preference just won't survive a reload
  }
}

const browserLang: Lang =
  typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";

export type Theme = "light" | "dark";

const systemTheme: Theme =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

interface PrefsState {
  lang: Lang;
  depth: Depth;
  theme: Theme;
  setLang: (lang: Lang) => void;
  setDepth: (depth: Depth) => void;
  setTheme: (theme: Theme) => void;
}

export const usePrefs = create<PrefsState>((set) => ({
  lang: load("lr-lang", ["en", "fr"] as const, browserLang),
  depth: load("lr-depth", ["simple", "detailed"] as const, "simple"),
  theme: load("lr-theme", ["light", "dark"] as const, systemTheme),
  setTheme: (theme) => {
    save("lr-theme", theme);
    set({ theme });
  },
  setLang: (lang) => {
    save("lr-lang", lang);
    set({ lang });
  },
  setDepth: (depth) => {
    save("lr-depth", depth);
    set({ depth });
  },
}));

/** Pick the current-language variant of a bilingual value. */
export function useT() {
  const lang = usePrefs((s) => s.lang);
  return <T,>(value: L<T>): T => value[lang];
}
