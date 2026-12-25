import type { ComponentType } from "react";
import type { L, Lang } from "../prefs";

export interface QuizItem {
  q: L;
  a: L;
}

export interface Pitfall {
  myth: L;
  truth: L;
}

export interface NotionContent {
  slug: string;
  minutes: number;
  /** One-sentence takeaway shown under the title. */
  lede: L;
  /** Slugs of notions worth reading first (may point to notions not written yet). */
  prereqs: string[];
  /** The page itself: one complete version (no simple/detailed split). */
  Body: ComponentType<{ lang: Lang }>;
  pitfalls: Pitfall[];
  quiz: QuizItem[];
}
