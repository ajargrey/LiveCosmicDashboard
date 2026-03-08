"use client";

import type { NoaaScalesResponse } from "@/hooks/useNoaaScales";

interface NoaaScalesProps {
  data: NoaaScalesResponse | null;
  loading: boolean;
  error: string | null;
}

function getScaleColor(scale: number | string): string {
  const n = typeof scale === "string" ? parseInt(scale) : scale;
  if (n >= 5) return "bg-[#cc2200] text-white";
  if (n >= 4) return "bg-[#cc2200]/80 text-white";
  if (n >= 3) return "bg-[#b85c00] text-white";
  if (n >= 2) return "bg-[#c5a228] text-[#0d0f1a]";
  if (n >= 1) return "bg-[#c5a228]/70 text-[#0d0f1a]";
  return "bg-[#2a5a2a] text-[#c5a228]";
}

function getScaleBorder(scale: number | string): string {
  const n = typeof scale === "string" ? parseInt(scale) : scale;
  if (n >= 4) return "border-[#cc2200]/50";
  if (n >= 3) return "border-[#b85c00]/50";
  if (n >= 1) return "border-[#c5a228]/30";
  return "border-[#2a2535]";
}

function getScaleGlow(scale: number | string): string {
  const n = typeof scale === "string" ? parseInt(scale) : scale;
  if (n >= 4) return "shadow-[0_0_15px_rgba(204,34,0,0.3)]";
  if (n >= 3) return "shadow-[0_0_15px_rgba(184,92,0,0.3)]";
  if (n >= 1) return "shadow-[0_0_10px_rgba(197,162,40,0.2)]";
  return "";
}

interface ScaleCardProps {
  label: string;
  code: string;
  scale: number | string;
  text: string;
  description: string;
  probabilities?: { label: string; value: string }[];
}

function ScaleCard({ label, code, scale, text, description, probabilities }: ScaleCardProps) {
  const n = typeof scale === "string" ? parseInt(scale) : scale;
  return (
    <div
      className={`border p-3 ${getScaleBorder(scale)} ${getScaleGlow(scale)} bg-[#111320]/80 transition-all`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center justify-center w-10 h-10 text-lg font-bold font-mono ${getScaleColor(scale)}`}
          >
            {code}{n}
          </span>
          <div>
            <p className="text-xs font-[family-name:var(--font-display-face)] font-semibold text-[#e8dcc8] uppercase tracking-wide">{label}</p>
            <p className="text-[10px] text-[#6b5f4e]">{description}</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-[#e8dcc8]/60 font-mono">{text || "NOMINAL"}</p>
      {probabilities && probabilities.length > 0 && (
        <div className="flex gap-3 mt-2">
          {probabilities.map((p) => (
            <div key={p.label} className="text-center">
              <p className="text-xs font-mono soviet-readout">{p.value}%</p>
              <p className="text-[9px] text-[#6b5f4e] uppercase">{p.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function NoaaScales({ data, loading, error }: NoaaScalesProps) {
  const current = data?.["-1"];
  const today = data?.["0"];

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>NOAA Space Weather Scales</h2>
        {current && (
          <span className="text-[10px] text-[#6b5f4e] font-mono">
            {current.DateStamp} {current.TimeStamp}
          </span>
        )}
      </div>
      <div className="soviet-panel-body">
        {loading && !current && (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#1a1530] h-20 border border-[#2a2535]" />
            ))}
          </div>
        )}
        {error && !current && (
          <p className="text-[#cc2200] text-sm text-center py-4 font-mono">DATA LINK FAILURE</p>
        )}
        {current && (
          <div className="space-y-3">
            <ScaleCard
              label="Radio Blackouts"
              code="R"
              scale={current.R.Scale}
              text={current.R.Text}
              description="HF radio disruption"
              probabilities={
                today
                  ? [
                      { label: "Minor", value: today.R.MinorProb || "0" },
                      { label: "Major", value: today.R.MajorProb || "0" },
                    ]
                  : undefined
              }
            />
            <ScaleCard
              label="Solar Radiation Storms"
              code="S"
              scale={current.S.Scale}
              text={current.S.Text}
              description="Energetic particle flux"
              probabilities={
                today
                  ? [{ label: "S1+", value: today.S.Prob || "0" }]
                  : undefined
              }
            />
            <ScaleCard
              label="Geomagnetic Storms"
              code="G"
              scale={current.G.Scale}
              text={current.G.Text}
              description="Geomagnetic disturbance"
            />
          </div>
        )}
      </div>
    </div>
  );
}
