"use client";

import { usePolling } from "./usePolling";
import type { ISSPosition } from "@/lib/types";

export function useISSPosition() {
  return usePolling<ISSPosition>("/api/iss-position", 5000);
}
