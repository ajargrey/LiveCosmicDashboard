"use client";

import type { XrayEntry } from "@/hooks/useXrayFlux";

interface XrayFluxChartProps {
  data: { entries: XrayEntry[]; flareClass: string; latest: XrayEntry | null } | null;
  loading: boolean;
  error: string | null;
}

function getFlareClassColor(cls: string): string {
  switch (cls) {
    case "X": return "#cc2200";
    case "M": return "#b85c00";
    case "C": return "#c5a228";
    case "B": return "#4a8a4a";
    default: return "#3a6a9a";
  }
}

function fluxToY(flux: number, height: number): number {
  const logMin = -9;
  const logMax = -3;
  const logFlux = Math.log10(Math.max(flux, 1e-9));
  const normalized = (logFlux - logMin) / (logMax - logMin);
  return height - normalized * height;
}

export default function XrayFluxChart({ data, loading, error }: XrayFluxChartProps) {
  const entries = data?.entries || [];
  const latest = data?.latest;
  const flareClass = data?.flareClass || "A";

  const chartW = 400;
  const chartH = 120;

  let pathD = "";
  if (entries.length > 1) {
    entries.forEach((entry, i) => {
      const x = (i / (entries.length - 1)) * chartW;
      const y = fluxToY(entry.flux, chartH);
      if (i === 0) pathD += `M ${x} ${y}`;
      else pathD += ` L ${x} ${y}`;
    });
  }

  const thresholds = [
    { label: "X", flux: 1e-4, color: "#cc2200" },
    { label: "M", flux: 1e-5, color: "#b85c00" },
    { label: "C", flux: 1e-6, color: "#c5a228" },
    { label: "B", flux: 1e-7, color: "#4a8a4a" },
    { label: "A", flux: 1e-8, color: "#3a6a9a" },
  ];

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>GOES X-Ray Flux (1-8 A)</h2>
        {latest && (
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-bold font-mono px-1.5 py-0.5"
              style={{
                color: getFlareClassColor(flareClass),
                background: `${getFlareClassColor(flareClass)}20`,
                border: `1px solid ${getFlareClassColor(flareClass)}40`,
              }}
            >
              {flareClass}-CLASS
            </span>
            <span className="text-[10px] font-mono text-[#6b5f4e]">
              {latest.flux.toExponential(1)} W/m2
            </span>
          </div>
        )}
      </div>
      <div className="soviet-panel-body">
        {loading && entries.length === 0 && (
          <div className="animate-pulse bg-[#1a1530] h-32 border border-[#2a2535]" />
        )}
        {error && entries.length === 0 && (
          <p className="text-[#cc2200] text-sm text-center py-4 font-mono">DATA LINK FAILURE</p>
        )}
        {entries.length > 0 && (
          <div className="relative">
            <svg
              viewBox={`-30 -5 ${chartW + 40} ${chartH + 20}`}
              className="w-full"
              preserveAspectRatio="none"
              style={{ height: 140 }}
            >
              {thresholds.map((t) => {
                const y = fluxToY(t.flux, chartH);
                return (
                  <g key={t.label}>
                    <line
                      x1={0} y1={y} x2={chartW} y2={y}
                      stroke={t.color}
                      strokeWidth="0.5"
                      opacity="0.3"
                      strokeDasharray="4 4"
                    />
                    <text x={-5} y={y + 3} fill={t.color} fontSize="8" textAnchor="end" opacity="0.7" fontFamily="monospace">
                      {t.label}
                    </text>
                  </g>
                );
              })}
              <defs>
                <linearGradient id="xrayGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={getFlareClassColor(flareClass)} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={getFlareClassColor(flareClass)} stopOpacity="0" />
                </linearGradient>
              </defs>
              {pathD && (
                <>
                  <path
                    d={`${pathD} L ${chartW} ${chartH} L 0 ${chartH} Z`}
                    fill="url(#xrayGrad)"
                  />
                  <path
                    d={pathD}
                    fill="none"
                    stroke={getFlareClassColor(flareClass)}
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                </>
              )}
            </svg>
            <div className="flex justify-between mt-1">
              <span className="text-[9px] text-[#6b5f4e] font-mono">24H AGO</span>
              <span className="text-[9px] text-[#6b5f4e] font-mono">NOW</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
