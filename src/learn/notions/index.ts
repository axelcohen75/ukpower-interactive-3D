import { efaDay } from "./efaDay";
import { settingThePrice } from "./settingThePrice";
import type { NotionContent } from "./types";

export const NOTIONS: Record<string, NotionContent> = Object.fromEntries(
  [settingThePrice, efaDay].map((n) => [n.slug, n]),
);
