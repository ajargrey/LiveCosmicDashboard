"use client";

import { useState } from "react";

interface ImageConfig {
  id: string;
  label: string;
  url: string;
  description: string;
}

const SWPC_IMAGES: ImageConfig[] = [
  {
    id: "ovation",
    label: "Aurora",
    url: "https://services.swpc.noaa.gov/images/animations/ovation/north/latest.jpg",
    description: "OVATION AURORA OVAL — NORTHERN HEMISPHERE",
  },
  {
    id: "suvi",
    label: "SUVI EUV",
    url: "https://services.swpc.noaa.gov/images/animations/suvi/primary/195/latest.png",
    description: "GOES-16 SUVI 195A EXTREME ULTRAVIOLET",
  },
  {
    id: "lasco",
    label: "Coronagraph",
    url: "https://services.swpc.noaa.gov/images/animations/lasco-c3/latest.jpg",
    description: "SOHO LASCO C3 — CORONA & CME DETECTION",
  },
  {
    id: "enlil",
    label: "Solar Wind",
    url: "https://services.swpc.noaa.gov/images/animations/enlil/latest.jpg",
    description: "WSA-ENLIL SOLAR WIND PROPAGATION MODEL",
  },
  {
    id: "glotec",
    label: "Ionosphere",
    url: "https://services.swpc.noaa.gov/images/animations/glotec/100cus_urt/latest.png",
    description: "GLOBAL TOTAL ELECTRON CONTENT",
  },
  {
    id: "drap",
    label: "D-RAP HF",
    url: "https://services.swpc.noaa.gov/images/animations/d-rap/global/latest.png",
    description: "D REGION ABSORPTION PREDICTION — HF RADIO",
  },
];

export default function SWPCImagePanel() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selected = SWPC_IMAGES[selectedIdx];

  return (
    <div className="soviet-panel">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>{selected.label}</h2>
        <span className="text-[10px] text-[#6b5f4e] font-mono">NOAA/SWPC</span>
      </div>
      <div className="soviet-panel-body space-y-3">
        <div className="relative w-full aspect-square max-h-[400px] bg-[#0a0c14] overflow-hidden border border-[#2a2535]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selected.url}
            alt={selected.label}
            className="w-full h-full object-contain"
            key={selected.id}
          />
        </div>
        <p className="text-xs text-[#6b5f4e] text-center font-mono">{selected.description}</p>

        <div className="flex flex-wrap gap-1 justify-center">
          {SWPC_IMAGES.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelectedIdx(i)}
              className={`px-2 py-1 text-[10px] font-mono transition-all ${
                i === selectedIdx
                  ? "soviet-btn-active"
                  : "soviet-btn"
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
