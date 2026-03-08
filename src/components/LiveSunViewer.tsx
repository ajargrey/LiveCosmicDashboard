"use client";

import { useState } from "react";
import type { SunWavelength } from "@/hooks/useLiveSun";

interface LiveSunViewerProps {
  data: { images: SunWavelength[]; timestamp: string } | null;
  loading: boolean;
  error: string | null;
}

export default function LiveSunViewer({ data, loading, error }: LiveSunViewerProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const images = data?.images || [];
  const selected = images[selectedIdx];

  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header">
        <h2>The Sun — Live from SDO</h2>
      </div>
      <div className="soviet-panel-body">
        {loading && (
          <div className="animate-pulse flex flex-col items-center gap-3">
            <div className="bg-[#1a1530] rounded-full w-48 h-48 border border-[#2a2535]" />
            <div className="bg-[#1a1530] rounded h-4 w-32" />
          </div>
        )}
        {error && (
          <p className="text-[#cc2200] text-sm text-center py-4 font-mono">SIGNAL LOST</p>
        )}
        {selected && !loading && (
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-30"
                style={{ background: selected.color }}
              />
              <div className="relative w-48 h-48 rounded-full overflow-hidden ring-2 ring-[#cc2200]/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.url}
                  alt={selected.name}
                  className="w-full h-full object-cover"
                  key={selected.id}
                />
              </div>
            </div>

            <p className="text-xs text-[#c5a228] font-mono">{selected.name}</p>

            <div className="flex gap-1.5 flex-wrap justify-center">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedIdx(i)}
                  className={`px-2 py-1 text-[10px] font-mono transition-all ${
                    i === selectedIdx
                      ? "soviet-btn-active"
                      : "soviet-btn"
                  }`}
                >
                  {img.id}
                </button>
              ))}
            </div>

            <p className="text-[10px] text-[#6b5f4e] font-mono">
              DATA REFRESH: ~15 MIN INTERVALS / SOLAR DYNAMICS OBSERVATORY
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
