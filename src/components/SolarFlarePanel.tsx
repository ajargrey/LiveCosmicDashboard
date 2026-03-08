"use client";

import type { SolarFlare } from "@/lib/types";
import {
  getFlareColor,
  getFlareTextColor,
  formatDateTime,
} from "@/utils/flareClassification";

interface SolarFlarePanelProps {
  data: SolarFlare[] | null;
  loading: boolean;
  error: string | null;
}

export default function SolarFlarePanel({
  data,
  loading,
  error,
}: SolarFlarePanelProps) {
  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header">
        <h2>Solar Flare Activity (7 Days)</h2>
      </div>
      <div className="flex-1 soviet-panel-body overflow-y-auto max-h-80">
        {loading && (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#1a1530] h-16 border border-[#2a2535]" />
            ))}
          </div>
        )}
        {error && (
          <p className="text-[#cc2200] text-sm font-mono">
            TRANSMISSION ERROR: {error}
          </p>
        )}
        {data && !loading && data.length === 0 && (
          <p className="text-[#6b5f4e] text-sm text-center py-8 font-mono uppercase">
            No solar flare activity detected
          </p>
        )}
        {data && !loading && data.length > 0 && (
          <div className="space-y-2">
            {data.map((flare) => (
              <div
                key={flare.flrID}
                className="flex items-center gap-3 p-3 bg-[#111320]/80 border border-[#2a2535] hover:border-[#cc2200]/30 transition-colors"
              >
                <span
                  className={`inline-flex items-center justify-center w-12 h-8 text-xs font-bold text-white font-mono ${getFlareColor(
                    flare.classType
                  )}`}
                >
                  {flare.classType}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-semibold font-mono ${getFlareTextColor(
                      flare.classType
                    )}`}
                  >
                    PEAK: {formatDateTime(flare.peakTime)}
                  </p>
                  <p className="text-xs text-[#6b5f4e] truncate font-mono">
                    {flare.sourceLocation || "UNKNOWN LOCATION"}
                    {flare.activeRegionNum
                      ? ` | AR ${flare.activeRegionNum}`
                      : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
