"use client";

import type { SolarWindEntry } from "@/hooks/useSolarWind";

interface SolarWindGaugeProps {
  data: { latest: SolarWindEntry | null; history: SolarWindEntry[] } | null;
  loading: boolean;
  error: string | null;
}

function getSpeedColor(speed: number): string {
  if (speed >= 700) return "#cc2200";
  if (speed >= 600) return "#b85c00";
  if (speed >= 500) return "#c5a228";
  if (speed >= 400) return "#4a8a4a";
  return "#3a6a9a";
}

function getSpeedLabel(speed: number): string {
  if (speed >= 700) return "CRITICAL";
  if (speed >= 600) return "VERY HIGH";
  if (speed >= 500) return "ELEVATED";
  if (speed >= 400) return "MODERATE";
  return "NOMINAL";
}

export default function SolarWindGauge({ data, loading, error }: SolarWindGaugeProps) {
  const latest = data?.latest;
  const history = data?.history || [];

  const speed = latest?.speed || 0;
  const minSpeed = 200;
  const maxSpeed = 900;
  const normalized = Math.min(Math.max((speed - minSpeed) / (maxSpeed - minSpeed), 0), 1);
  const angleDeg = -135 + normalized * 270;
  const angleRad = (angleDeg * Math.PI) / 180;

  const sparklinePoints = history.map((entry, i) => {
    const x = (i / Math.max(history.length - 1, 1)) * 100;
    const y = 100 - ((entry.speed - 200) / 700) * 100;
    return `${x},${Math.max(0, Math.min(100, y))}`;
  }).join(" ");

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header">
        <h2>Solar Wind — Live</h2>
      </div>
      <div className="soviet-panel-body">
        {loading && !latest && (
          <div className="animate-pulse flex flex-col items-center gap-3">
            <div className="bg-[#1a1530] rounded-full w-40 h-40 border border-[#2a2535]" />
            <div className="bg-[#1a1530] h-4 w-24" />
          </div>
        )}
        {error && !latest && (
          <p className="text-[#cc2200] text-sm text-center py-4 font-mono">TELEMETRY LOST</p>
        )}
        {latest && (
          <div className="flex flex-col items-center gap-2">
            <div className="relative w-48 h-28">
              <svg viewBox="0 0 200 120" className="w-full h-full">
                <path
                  d="M 25 105 A 80 80 0 0 1 175 105"
                  fill="none"
                  stroke="#2a2535"
                  strokeWidth="12"
                  strokeLinecap="butt"
                />
                <path
                  d="M 25 105 A 80 80 0 0 1 175 105"
                  fill="none"
                  stroke={getSpeedColor(speed)}
                  strokeWidth="12"
                  strokeLinecap="butt"
                  strokeDasharray={`${normalized * 251.3} 251.3`}
                  style={{ filter: `drop-shadow(0 0 6px ${getSpeedColor(speed)})` }}
                />
                <line
                  x1="100"
                  y1="105"
                  x2={100 + Math.cos(angleRad) * 65}
                  y2={105 + Math.sin(angleRad) * 65}
                  stroke="#c5a228"
                  strokeWidth="2"
                  strokeLinecap="butt"
                />
                <circle cx="100" cy="105" r="4" fill="#c5a228" />
                <text x="20" y="118" fill="#6b5f4e" fontSize="10" textAnchor="middle" fontFamily="monospace">200</text>
                <text x="100" y="15" fill="#6b5f4e" fontSize="10" textAnchor="middle" fontFamily="monospace">550</text>
                <text x="180" y="118" fill="#6b5f4e" fontSize="10" textAnchor="middle" fontFamily="monospace">900</text>
              </svg>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                <p className="text-2xl font-bold font-mono soviet-readout" style={{ color: getSpeedColor(speed) }}>
                  {Math.round(speed)}
                </p>
                <p className="text-[10px] text-[#6b5f4e] -mt-1 font-mono">KM/S</p>
              </div>
            </div>

            <p className="text-xs font-mono font-medium tracking-widest uppercase" style={{ color: getSpeedColor(speed) }}>
              {getSpeedLabel(speed)}
            </p>

            <div className="flex gap-4 text-center mt-1">
              <div>
                <p className="text-lg font-mono font-bold soviet-readout">
                  {latest.density.toFixed(1)}
                </p>
                <p className="text-[10px] text-[#6b5f4e] font-mono">P/CM3</p>
              </div>
              <div>
                <p className="text-lg font-mono font-bold soviet-readout">
                  {(latest.temperature / 1000).toFixed(0)}K
                </p>
                <p className="text-[10px] text-[#6b5f4e] font-mono">TEMP (x1000)</p>
              </div>
            </div>

            {history.length > 2 && (
              <div className="w-full mt-2">
                <svg viewBox="0 0 100 40" className="w-full h-8" preserveAspectRatio="none">
                  <polyline
                    points={sparklinePoints}
                    fill="none"
                    stroke={getSpeedColor(speed)}
                    strokeWidth="1.5"
                    opacity="0.6"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <p className="text-[10px] text-[#6b5f4e] text-center font-mono">VELOCITY (LAST 2H)</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
