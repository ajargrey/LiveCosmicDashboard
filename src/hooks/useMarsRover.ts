"use client";

import { usePolling } from "./usePolling";

interface MarsPhoto {
  id: number;
  sol: number;
  img_src: string;
  earth_date: string;
  camera: {
    name: string;
    full_name: string;
  };
  rover: {
    name: string;
    status: string;
  };
}

interface MarsRoverResponse {
  latest_photos: MarsPhoto[];
}

export type { MarsPhoto };

export function useMarsRover() {
  const result = usePolling<MarsRoverResponse>("/api/mars-rover", 3600000, 9000); // 9s delay
  return {
    ...result,
    data: result.data?.latest_photos?.slice(0, 6) ?? null,
  };
}
