"use client";

import type { MagEntry } from "@/hooks/useSolarWindMag";

interface BzChartProps {
  data: { entries: MagEntry[]; latest: MagEntry | null } | null;
  loading: boolean;
  error: string | null;
}

function getBzColor(bz: number): string {
  if (bz <= -10) return "#cc2200";
  if (bz <= -5) return "#b85c00";
  if (bz < 0) return "#c5a228";
  return "#4a8a4a";
}

function getBzStatus(bz: number): string {
  if (bz <= -10) return "STRONG SOUTHWARD — STORM PROBABLE";
  if (bz <= -5) return "MODERATE SOUTHWARD";
  if (bz < 0) return "SLIGHTLY SOUTHWARD";
  if (bz >= 5) return "STRONG NORTHWARD — QUIET";
  return "NORTHWARD — QUIET";
}

export default function BzChart({ data, loading, error }: BzChartProps) {
  const entries = data?.entries || [];
  const latest = data?.latest;

  const chartW = 300;
  const chartH = 80;
  const bzRange = 30;

  let pathD = "";
  if (entries.length > 1) {
    entries.forEach((entry, i) => {
      const x = (i / (entries.length - 1)) * chartW;
      const y = ((bzRange - entry.bz) / (bzRange * 2)) * chartH;
      if (i === 0) pathD += `M ${x} ${y}`;
      else pathD += ` L ${x} ${y}`;
    });
  }

  const zeroY = chartH / 2;

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>IMF Bz (Magnetic Field)</h2>
        {latest && (
          <span
            className="text-xs font-bold font-mono soviet-readout"
            style={{ color: getBzColor(latest.bz) }}
          >
            {latest.bz > 0 ? "+" : ""}{latest.bz.toFixed(1)} nT
          </span>
        )}
      </div>
      <div className="soviet-panel-body">
        {loading && entries.length === 0 && (
          <div className="animate-pulse bg-[#1a1530] h-24 border border-[#2a2535]" />
        )}
        {error && entries.length === 0 && (
          <p className="text-[#cc2200] text-sm text-center py-4 font-mono">DATA LINK FAILURE</p>
        )}
        {latest && (
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wide" style={{ color: getBzColor(latest.bz) }}>
              {getBzStatus(latest.bz)}
            </p>
            {entries.length > 1 && (
              <div className="relative">
                <svg
                  viewBox={`-25 0 ${chartW + 30} ${chartH}`}
                  className="w-full"
                  style={{ height: 100 }}
                >
                  <line
                    x1={0} y1={zeroY} x2={chartW} y2={zeroY}
                    stroke="#2a2535" strokeWidth="0.5" strokeDasharray="4 2"
                  />
                  <text x={-5} y={zeroY + 3} fill="#6b5f4e" fontSize="7" textAnchor="end" fontFamily="monospace">0</text>
                  <text x={-5} y={10} fill="#6b5f4e" fontSize="7" textAnchor="end" fontFamily="monospace">+{bzRange}</text>
                  <text x={-5} y={chartH - 2} fill="#6b5f4e" fontSize="7" textAnchor="end" fontFamily="monospace">-{bzRange}</text>

                  <rect x={0} y={zeroY} width={chartW} height={zeroY} fill="rgba(204,34,0,0.04)" />
                  <rect x={0} y={0} width={chartW} height={zeroY} fill="rgba(74,138,74,0.04)" />

                  <text x={chartW + 3} y={zeroY - 5} fill="#4a8a4a" fontSize="6" opacity="0.5" fontFamily="monospace">N</text>
                  <text x={chartW + 3} y={zeroY + 10} fill="#cc2200" fontSize="6" opacity="0.5" fontFamily="monospace">S</text>

                  <path
                    d={pathD}
                    fill="none"
                    stroke={getBzColor(latest.bz)}
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <div className="flex justify-between">
                  <span className="text-[9px] text-[#6b5f4e] font-mono">2H AGO</span>
                  <span className="text-[9px] text-[#6b5f4e] font-mono">NOW</span>
                </div>
              </div>
            )}
            <p className="text-[10px] text-[#6b5f4e] font-mono">
              SOUTHWARD Bz (&lt;0) OPENS EARTH&apos;S MAGNETOSPHERE TO SOLAR WIND
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
