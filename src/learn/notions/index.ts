import { acVsDc } from "./acVsDc";
import { ancillaryServices } from "./ancillaryServices";
import { frequencyResponse } from "./frequencyResponse";
import { reverseAuction } from "./reverseAuction";
import { bmStepByStep } from "./bmStepByStep";
import { bmConcept } from "./bmConcept";
import { bmUnits } from "./bmUnits";
import { bmuParameters } from "./bmuParameters";
import { boas } from "./boas";
import { contractTypes } from "./contractTypes";
import { bodLadder } from "./bodLadder";
import { fpn } from "./fpn";
import { efaDay } from "./efaDay";
import { howBigIsAMegawatt } from "./howBigIsAMegawatt";
import { metricsRecap } from "./metricsRecap";
import { physics } from "./physics";
import { powerIsDifferent } from "./powerIsDifferent";
import { settingThePrice } from "./settingThePrice";
import type { NotionContent } from "./types";

export const NOTIONS: Record<string, NotionContent> = Object.fromEntries(
  [powerIsDifferent, physics, acVsDc, howBigIsAMegawatt, metricsRecap, settingThePrice, efaDay, bmStepByStep, bmConcept, fpn, bmUnits, bmuParameters, bodLadder, boas, contractTypes, ancillaryServices, reverseAuction, frequencyResponse].map((n) => [n.slug, n]),
);
