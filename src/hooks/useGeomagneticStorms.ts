"use client";

import { usePolling } from "./usePolling";
import type { GeomagneticStorm } from "@/lib/types";

export function useGeomagneticStorms() {
  const result = usePolling<GeomagneticStorm[]>(
    "/api/geomagnetic-storms",
    300000
  );
  const sorted = result.data
    ? [...result.data].sort(
        (a, b) =>
          new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
      )
    : null;
  return { ...result, data: sorted };
}
