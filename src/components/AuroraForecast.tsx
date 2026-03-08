"use client";

import type { KpEntry } from "@/hooks/useAurora";

interface AuroraForecastProps {
  data: {
    latest: KpEntry | null;
    history: KpEntry[];
    visibility: string;
    level: string;
  } | null;
  loading: boolean;
  error: string | null;
}

function getLevelColor(level: string): string {
  switch (level) {
    case "extreme": return "text-[#cc2200]";
    case "strong": return "text-[#b85c00]";
    case "moderate": return "text-[#c5a228]";
    case "minor": return "text-[#4a8a4a]";
    case "low": return "text-[#3a7a5a]";
    default: return "text-[#6b5f4e]";
  }
}

function getLevelBg(level: string): string {
  switch (level) {
    case "extreme": return "from-[#cc2200]/20";
    case "strong": return "from-[#b85c00]/20";
    case "moderate": return "from-[#c5a228]/20";
    case "minor": return "from-[#4a8a4a]/20";
    case "low": return "from-[#3a7a5a]/20";
    default: return "from-[#2a2535]/20";
  }
}

function getBarColor(kp: number): string {
  if (kp >= 7) return "bg-[#cc2200]";
  if (kp >= 5) return "bg-[#b85c00]";
  if (kp >= 4) return "bg-[#c5a228]";
  if (kp >= 3) return "bg-[#4a8a4a]";
  return "bg-[#3a7a5a]";
}

export default function AuroraForecast({ data, loading, error }: AuroraForecastProps) {
  const latest = data?.latest;
  const history = data?.history || [];

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header">
        <h2>Aurora Forecast</h2>
      </div>
      <div className="soviet-panel-body">
        {loading && !latest && (
          <div className="animate-pulse space-y-3">
            <div className="bg-[#1a1530] h-20 border border-[#2a2535]" />
            <div className="bg-[#1a1530] h-4 w-3/4" />
          </div>
        )}
        {error && !latest && (
          <p className="text-[#cc2200] text-sm text-center py-4 font-mono">SIGNAL LOST</p>
        )}
        {latest && data && (
          <div className="space-y-3">
            <div className={`bg-gradient-to-r ${getLevelBg(data.level)} to-transparent p-3 border border-[#2a2535]`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#6b5f4e] font-mono uppercase">Current Kp Index</p>
                  <p className={`text-3xl font-bold font-mono soviet-readout ${getLevelColor(data.level)}`}>
                    {latest.kp}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-[family-name:var(--font-display-face)] font-semibold uppercase tracking-wider ${getLevelColor(data.level)}`}>
                    {data.level.charAt(0).toUpperCase() + data.level.slice(1)}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#e8dcc8]/60 mt-2">{data.visibility}</p>
            </div>

            {history.length > 0 && (
              <div>
                <p className="text-[10px] text-[#6b5f4e] mb-1.5 font-mono uppercase">Kp Index (last 24h)</p>
                <div className="flex items-end gap-1 h-16">
                  {history.map((entry, i) => {
                    const height = Math.max((entry.kp / 9) * 100, 5);
                    return (
                      <div
                        key={i}
                        className="flex-1 flex flex-col items-center justify-end"
                        title={`Kp ${entry.kp} at ${entry.time}`}
                      >
                        <div
                          className={`w-full ${getBarColor(entry.kp)} transition-all duration-500`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[9px] text-[#6b5f4e] font-mono">24H AGO</span>
                  <span className="text-[9px] text-[#6b5f4e] font-mono">NOW</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
