"use client";

import { usePolling } from "./usePolling";

export interface Asteroid {
  id: string;
  name: string;
  diameter_min: number;
  diameter_max: number;
  is_hazardous: boolean;
  close_approach_time: string;
  miss_distance_km: number;
  velocity_kmh: number;
}

interface AsteroidResponse {
  count: number;
  date: string;
  asteroids: Asteroid[];
}

export function useAsteroids() {
  return usePolling<AsteroidResponse>("/api/asteroids", 600000, 3000); // 10 min, 3s delay
}
