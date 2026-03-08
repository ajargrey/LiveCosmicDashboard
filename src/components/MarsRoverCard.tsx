"use client";

import { useState } from "react";
import type { MarsPhoto } from "@/hooks/useMarsRover";

interface MarsRoverCardProps {
  data: MarsPhoto[] | null;
  loading: boolean;
  error: string | null;
}

export default function MarsRoverCard({ data, loading, error }: MarsRoverCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const photo = data?.[selectedIdx];

  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>Mars Rover — Latest Photos</h2>
        {photo && (
          <span className="soviet-badge">
            SOL {photo.sol}
          </span>
        )}
      </div>
      <div className="soviet-panel-body flex-1">
        {loading && (
          <div className="animate-pulse space-y-3">
            <div className="bg-[#1a1530] h-48 border border-[#2a2535]" />
            <div className="bg-[#1a1530] h-4 w-1/2" />
          </div>
        )}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-2">
            <div className="text-4xl opacity-60">&#9888;</div>
            <p className="text-sm text-[#e8dcc8]/60 font-mono">MARS ROVER DATA TEMPORARILY UNAVAILABLE</p>
            <p className="text-xs text-[#6b5f4e] font-mono">NASA API MAY BE RATE-LIMITED</p>
          </div>
        )}
        {data && !loading && data.length === 0 && (
          <p className="text-[#6b5f4e] text-sm text-center py-8 font-mono uppercase">
            No recent Mars rover photos available
          </p>
        )}
        {photo && !loading && (
          <div className="space-y-3">
            <div className="relative w-full aspect-video overflow-hidden bg-[#0a0c14] border border-[#2a2535]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.img_src}
                alt={`Mars surface from ${photo.camera.full_name}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0c14]/90 to-transparent px-3 py-2">
                <p className="text-xs text-[#cc2200] font-mono font-medium uppercase">
                  {photo.camera.full_name}
                </p>
                <p className="text-xs text-[#6b5f4e] font-mono">
                  {photo.earth_date} &middot; {photo.rover.name}
                </p>
              </div>
            </div>
            {data.length > 1 && (
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {data.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedIdx(i)}
                    className={`shrink-0 w-14 h-14 overflow-hidden border-2 transition-all ${
                      i === selectedIdx
                        ? "border-[#cc2200] opacity-100"
                        : "border-[#2a2535] opacity-50 hover:opacity-80 hover:border-[#c5a228]/30"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.img_src}
                      alt={`Mars thumbnail ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
