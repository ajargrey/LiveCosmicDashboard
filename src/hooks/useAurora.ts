"use client";

import { usePolling } from "./usePolling";

export interface KpEntry {
  time: string;
  kp: number;
  kpFraction: number;
}

interface AuroraResponse {
  latest: KpEntry | null;
  history: KpEntry[];
  visibility: string;
  level: string;
}

export function useAurora() {
  return usePolling<AuroraResponse>("/api/aurora", 180000); // 3 min
}
