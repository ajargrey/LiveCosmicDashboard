"use client";

import { usePolling } from "./usePolling";

export interface EpicImage {
  id: string;
  caption: string;
  image: string;
  date: string;
  url: string;
}

interface EpicResponse {
  images: EpicImage[];
}

export function useEpicEarth() {
  return usePolling<EpicResponse>("/api/epic-earth", 3600000, 6000); // 1 hr, 6s delay
}
