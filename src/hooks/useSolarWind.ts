"use client";

import { usePolling } from "./usePolling";

export interface SolarWindEntry {
  time: string;
  density: number;
  speed: number;
  temperature: number;
}

interface SolarWindResponse {
  latest: SolarWindEntry | null;
  history: SolarWindEntry[];
}

export function useSolarWind() {
  return usePolling<SolarWindResponse>("/api/solar-wind", 60000);
}
