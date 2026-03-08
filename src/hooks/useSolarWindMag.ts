"use client";

import { usePolling } from "./usePolling";

export interface MagEntry {
  time: string;
  bz: number;
  bt: number;
}

interface SolarWindMagResponse {
  entries: MagEntry[];
  latest: MagEntry | null;
}

export function useSolarWindMag() {
  return usePolling<SolarWindMagResponse>("/api/solar-wind-mag", 60000);
}
