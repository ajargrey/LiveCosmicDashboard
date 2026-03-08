"use client";

import { useState, useEffect, useCallback } from "react";
import type { EpicImage } from "@/hooks/useEpicEarth";

interface EpicEarthViewerProps {
  data: { images: EpicImage[] } | null;
  loading: boolean;
  error: string | null;
}

export default function EpicEarthViewer({ data, loading, error }: EpicEarthViewerProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = data?.images || [];
  const current = images[currentIdx];

  const goNext = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIdx((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(goNext, 4000);
    return () => clearInterval(id);
  }, [images.length, goNext]);

  return (
    <div className="soviet-panel h-full flex flex-col">
      <div className="soviet-panel-header">
        <h2>Earth from 1 Million Miles</h2>
      </div>
      <div className="soviet-panel-body flex-1 flex flex-col justify-center">
        {loading && (
          <div className="animate-pulse flex flex-col items-center gap-3">
            <div className="bg-[#1a1530] rounded-full w-48 h-48 border border-[#2a2535]" />
            <div className="bg-[#1a1530] h-4 w-32" />
          </div>
        )}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-2">
            <div className="relative w-32 h-32">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#1a2a4a] to-[#1a3a2a] opacity-40" />
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#1a2a4a]/20 to-[#1a3a2a]/20 border border-[#2a2535]" />
            </div>
            <p className="text-sm text-[#e8dcc8]/60 font-mono">EARTH IMAGES TEMPORARILY UNAVAILABLE</p>
            <p className="text-xs text-[#6b5f4e] font-mono">NASA API MAY BE RATE-LIMITED</p>
          </div>
        )}
        {current && !loading && (
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="absolute inset-2 rounded-full blur-xl opacity-20 bg-[#3a6a9a]" />
              <div className="relative w-44 h-44 rounded-full overflow-hidden ring-2 ring-[#c5a228]/20 bg-[#0a0c14]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.url}
                  alt="Earth from DSCOVR EPIC"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              <p className="text-xs text-[#c5a228] font-mono">
                DSCOVR/EPIC &middot; {new Date(current.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "UTC",
                })} UTC
              </p>
              <p className="text-[10px] text-[#6b5f4e] mt-1 font-mono uppercase">
                Captured from the L1 Lagrange Point
              </p>
            </div>

            {images.length > 1 && (
              <div className="flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIdx(i)}
                    className={`h-1.5 transition-all ${
                      i === currentIdx
                        ? "bg-[#cc2200] w-3"
                        : "bg-[#2a2535] w-1.5 hover:bg-[#c5a228]/50"
                    }`}
                    style={{ clipPath: i === currentIdx ? 'none' : 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
                    aria-label={`Earth photo ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
