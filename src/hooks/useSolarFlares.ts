"use client";

import { usePolling } from "./usePolling";
import type { SolarFlare } from "@/lib/types";

export function useSolarFlares() {
  const result = usePolling<SolarFlare[]>("/api/solar-flares", 300000);
  const sorted = result.data
    ? [...result.data].sort(
        (a, b) =>
          new Date(b.peakTime).getTime() - new Date(a.peakTime).getTime()
      )
    : null;
  return { ...result, data: sorted };
}
