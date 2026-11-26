import firmJson from "@/content/firm.json";
import type { AdvisoryPillar, FirmContent, FirmValue } from "@/types/content";

const firmContentData = firmJson as FirmContent;

export function getFirmContent(): FirmContent {
  return firmContentData;
}

export function getAdvisoryPillars(): AdvisoryPillar[] {
  return firmContentData.advisoryPillars;
}

export function getFirmValues(): FirmValue[] {
  return firmContentData.values;
}
