"use client";

import { useState } from "react";
import type { APODData } from "@/lib/types";

interface APODCardProps {
  data: APODData | null;
  loading: boolean;
  error: string | null;
}

export default function APODCard({ data, loading, error }: APODCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header">
        <h2>Astronomy Picture of the Day</h2>
      </div>
      <div className="soviet-panel-body">
        {loading && (
          <div className="animate-pulse flex gap-4">
            <div className="bg-[#1a1530] rounded h-40 w-64 shrink-0 border border-[#2a2535]" />
            <div className="flex-1 space-y-2">
              <div className="bg-[#1a1530] rounded h-4 w-3/4" />
              <div className="bg-[#1a1530] rounded h-3 w-full" />
              <div className="bg-[#1a1530] rounded h-3 w-full" />
            </div>
          </div>
        )}
        {error && (
          <p className="text-[#cc2200] text-sm font-mono">TRANSMISSION ERROR: {error}</p>
        )}
        {data && !loading && (
          <div className="flex flex-col sm:flex-row gap-4">
            {data.media_type === "video" ? (
              <iframe
                src={data.url}
                title={data.title}
                className="w-full sm:w-80 aspect-video shrink-0 border border-[#2a2535]"
                allowFullScreen
              />
            ) : (
              <div className="relative w-full sm:w-80 aspect-video overflow-hidden shrink-0 border border-[#2a2535]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.url}
                  alt={data.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-[family-name:var(--font-display-face)] font-semibold text-[#c5a228] uppercase tracking-wide">
                {data.title}
              </h3>
              {data.copyright && (
                <p className="text-xs text-[#6b5f4e] mt-1 font-mono">&copy; {data.copyright}</p>
              )}
              <p
                className={`text-sm text-[#e8dcc8]/70 leading-relaxed mt-2 ${
                  !expanded ? "line-clamp-4" : ""
                }`}
              >
                {data.explanation}
              </p>
              <button
                onClick={() => setExpanded(!expanded)}
                className="soviet-btn mt-2"
              >
                {expanded ? "Collapse" : "Expand Report"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
