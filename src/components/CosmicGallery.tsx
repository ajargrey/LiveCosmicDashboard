"use client";

import { useState, useEffect, useCallback } from "react";
import type { GalleryItem } from "@/hooks/useNasaGallery";

interface CosmicGalleryProps {
  data: GalleryItem[] | null;
  query: string | null;
  loading: boolean;
  error: string | null;
}

export default function CosmicGallery({
  data,
  query,
  loading,
  error,
}: CosmicGalleryProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [fade, setFade] = useState(true);

  const goToNext = useCallback(() => {
    if (!data || data.length === 0) return;
    setFade(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % data.length);
      setFade(true);
    }, 400);
  }, [data]);

  const goToPrev = useCallback(() => {
    if (!data || data.length === 0) return;
    setFade(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev - 1 + data.length) % data.length);
      setFade(true);
    }, 400);
  }, [data]);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const id = setInterval(goToNext, 10000);
    return () => clearInterval(id);
  }, [data, goToNext]);

  const item = data?.[currentIdx];

  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>Cosmic Wonders</h2>
        {query && (
          <span className="text-xs text-[#6b5f4e] capitalize font-mono">{query}</span>
        )}
      </div>
      <div className="relative flex-1 min-h-[280px]">
        {loading && (
          <div className="p-4 animate-pulse space-y-3">
            <div className="bg-[#1a1530] h-52 border border-[#2a2535]" />
            <div className="bg-[#1a1530] h-4 w-2/3" />
          </div>
        )}
        {error && (
          <div className="p-4">
            <p className="text-[#cc2200] text-sm font-mono">TRANSMISSION ERROR: {error}</p>
          </div>
        )}
        {item && !loading && (
          <>
            <div
              className={`transition-opacity duration-400 ${
                fade ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="relative w-full aspect-[16/10] bg-[#0a0c14]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c14] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-sm font-[family-name:var(--font-display-face)] font-semibold text-[#c5a228] line-clamp-1 uppercase tracking-wide">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-[#e8dcc8]/50 line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 left-2 z-10">
              <button
                onClick={goToPrev}
                className="w-8 h-8 bg-[#0a0c14]/80 border border-[#2a2535] text-[#c5a228] hover:border-[#cc2200] hover:text-[#cc2200] transition-colors flex items-center justify-center text-lg font-mono"
                aria-label="Previous"
              >
                &#8249;
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-2 z-10">
              <button
                onClick={goToNext}
                className="w-8 h-8 bg-[#0a0c14]/80 border border-[#2a2535] text-[#c5a228] hover:border-[#cc2200] hover:text-[#cc2200] transition-colors flex items-center justify-center text-lg font-mono"
                aria-label="Next"
              >
                &#8250;
              </button>
            </div>
            {data && (
              <div className="flex justify-center gap-1.5 py-2 relative z-10">
                {data.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setFade(false);
                      setTimeout(() => {
                        setCurrentIdx(i);
                        setFade(true);
                      }, 400);
                    }}
                    className={`h-1.5 transition-all ${
                      i === currentIdx
                        ? "bg-[#cc2200] w-3"
                        : "bg-[#2a2535] w-1.5 hover:bg-[#c5a228]/50"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
