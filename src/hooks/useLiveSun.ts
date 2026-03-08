"use client";

import { usePolling } from "./usePolling";

export interface SunWavelength {
  id: string;
  name: string;
  color: string;
  url: string;
}

interface LiveSunResponse {
  images: SunWavelength[];
  timestamp: string;
}

export function useLiveSun() {
  return usePolling<LiveSunResponse>("/api/live-sun", 900000); // 15 min
}
