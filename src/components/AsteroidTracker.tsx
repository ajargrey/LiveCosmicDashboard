"use client";

import type { Asteroid } from "@/hooks/useAsteroids";

interface AsteroidTrackerProps {
  data: { count: number; date: string; asteroids: Asteroid[] } | null;
  loading: boolean;
  error: string | null;
}

function getSizeComparison(diameterMax: number): string {
  if (diameterMax >= 1000) return "Skyscraper-sized";
  if (diameterMax >= 500) return "Stadium-sized";
  if (diameterMax >= 100) return "Football field";
  if (diameterMax >= 50) return "House-sized";
  if (diameterMax >= 10) return "Bus-sized";
  return "Car-sized";
}

function formatDistance(km: number): string {
  if (km >= 1e6) return `${(km / 1e6).toFixed(1)}M km`;
  if (km >= 1e3) return `${(km / 1e3).toFixed(0)}K km`;
  return `${km} km`;
}

function getMoonDistances(km: number): string {
  const lunarDist = 384400;
  const moons = km / lunarDist;
  return `${moons.toFixed(1)}x Moon dist.`;
}

export default function AsteroidTracker({ data, loading, error }: AsteroidTrackerProps) {
  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>Near-Earth Asteroids — Today</h2>
        {data && (
          <span className="soviet-badge">
            {data.count} OBJECTS
          </span>
        )}
      </div>
      <div className="flex-1 soviet-panel-body overflow-y-auto max-h-[420px]">
        {loading && (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#1a1530] h-20 border border-[#2a2535]" />
            ))}
          </div>
        )}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-2">
            <div className="text-3xl opacity-60">&#9888;</div>
            <p className="text-sm text-[#e8dcc8]/60 font-mono">ASTEROID DATA TEMPORARILY UNAVAILABLE</p>
            <p className="text-xs text-[#6b5f4e] font-mono">NASA API MAY BE RATE-LIMITED</p>
          </div>
        )}
        {data && !loading && data.asteroids.length === 0 && (
          <p className="text-[#6b5f4e] text-sm text-center py-8 font-mono uppercase">
            No near-Earth asteroids tracked today
          </p>
        )}
        {data && !loading && data.asteroids.length > 0 && (
          <div className="space-y-2">
            {data.asteroids.map((asteroid) => (
              <div
                key={asteroid.id}
                className={`p-3 border transition-colors ${
                  asteroid.is_hazardous
                    ? "bg-[#1a0a0a] border-[#cc2200]/30 hover:border-[#cc2200]/60"
                    : "bg-[#111320]/80 border-[#2a2535] hover:border-[#c5a228]/30"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#e8dcc8] truncate font-mono">
                        {asteroid.name}
                      </p>
                      {asteroid.is_hazardous && (
                        <span className="shrink-0 text-[10px] bg-[#cc2200]/20 text-[#cc2200] px-1.5 py-0.5 border border-[#cc2200]/40 font-mono font-bold tracking-wider">
                          HAZARDOUS
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6b5f4e] mt-0.5 font-mono">
                      {asteroid.diameter_min}–{asteroid.diameter_max}m &middot;{" "}
                      {getSizeComparison(asteroid.diameter_max)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-mono soviet-readout">
                      {formatDistance(asteroid.miss_distance_km)}
                    </p>
                    <p className="text-[10px] text-[#6b5f4e] font-mono">
                      {getMoonDistances(asteroid.miss_distance_km)}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] text-[#3a6a9a] font-mono">EARTH</span>
                  <div className="flex-1 bg-[#1a1530] h-1.5 relative border border-[#2a2535]">
                    <div
                      className={`absolute left-0 top-0 h-full ${
                        asteroid.is_hazardous ? "bg-[#cc2200]" : "bg-[#c5a228]"
                      }`}
                      style={{
                        width: `${Math.min((asteroid.miss_distance_km / 50000000) * 100, 100)}%`,
                        minWidth: "4px",
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-[#6b5f4e] font-mono">
                    {(asteroid.velocity_kmh / 1000).toFixed(0)}K KM/H
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
