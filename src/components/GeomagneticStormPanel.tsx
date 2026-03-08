"use client";

import type { GeomagneticStorm } from "@/lib/types";
import {
  getKpColor,
  getKpLabel,
  formatDateTime,
} from "@/utils/flareClassification";

interface GeomagneticStormPanelProps {
  data: GeomagneticStorm[] | null;
  loading: boolean;
  error: string | null;
}

export default function GeomagneticStormPanel({
  data,
  loading,
  error,
}: GeomagneticStormPanelProps) {
  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header">
        <h2>Geomagnetic Storms (30 Days)</h2>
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
            No geomagnetic storm activity detected
          </p>
        )}
        {data && !loading && data.length > 0 && (
          <div className="space-y-4">
            {data.map((storm) => (
              <div
                key={storm.gstID}
                className="p-3 bg-[#111320]/80 border border-[#2a2535] space-y-2"
              >
                <p className="text-xs text-[#6b5f4e] font-mono uppercase">
                  INITIATED: {formatDateTime(storm.startTime)}
                </p>
                <div className="space-y-1.5">
                  {storm.allKpIndex.map((kp, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-xs text-[#6b5f4e] w-10 text-right font-mono">
                        Kp {kp.kpIndex}
                      </span>
                      <div className="flex-1 bg-[#1a1530] h-4 overflow-hidden border border-[#2a2535]">
                        <div
                          className={`h-full ${getKpColor(
                            kp.kpIndex
                          )} transition-all duration-500`}
                          style={{
                            width: `${(kp.kpIndex / 9) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-[#e8dcc8]/60 w-16 font-mono">
                        {getKpLabel(kp.kpIndex)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
