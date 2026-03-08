"use client";

import { usePolling } from "./usePolling";
import type { APODData } from "@/lib/types";

export function useAPOD() {
  return usePolling<APODData>("/api/apod", 3600000);
}
