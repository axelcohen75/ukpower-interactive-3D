import { chapterById } from "../catalog";
import { NOTIONS } from "../notions";

/** Written vs listed pages across a set of chapters. */
export function partProgress(chapterIds: string[]) {
  const slugs = chapterIds.flatMap((id) => chapterById(id)?.notions.map((n) => n.slug) ?? []);
  return { ready: slugs.filter((s) => s in NOTIONS).length, total: slugs.length };
}
