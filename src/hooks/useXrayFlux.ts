"use client";

import { usePolling } from "./usePolling";

export interface XrayEntry {
  time: string;
  flux: number;
}

interface XrayFluxResponse {
  entries: XrayEntry[];
  flareClass: string;
  latest: XrayEntry | null;
}

export function useXrayFlux() {
  return usePolling<XrayFluxResponse>("/api/xray-flux", 60000);
}
