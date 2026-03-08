"use client";

import { usePolling } from "./usePolling";

export interface ScaleData {
  Scale: number | string;
  Text: string;
  MinorProb?: string;
  MajorProb?: string;
  Prob?: string;
}

export interface NoaaScalesData {
  DateStamp: string;
  TimeStamp: string;
  R: ScaleData;
  S: ScaleData;
  G: ScaleData;
}

// The JSON has keys: "-1" (current), "0" (today), "1", "2", "3" (forecast days)
export type NoaaScalesResponse = Record<string, NoaaScalesData>;

export function useNoaaScales() {
  return usePolling<NoaaScalesResponse>("/api/noaa-scales", 60000);
}
