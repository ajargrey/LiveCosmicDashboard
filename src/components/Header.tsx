"use client";

import { useState, useEffect } from "react";
import StatusIndicator from "./StatusIndicator";

interface HeaderProps {
  isOnline: boolean;
}

function CosmicEmblem() {
  return (
    <svg width="52" height="52" viewBox="0 0 100 100" className="shrink-0" aria-hidden="true">
      {/* Outer ring — thick industrial border */}
      <circle cx="50" cy="50" r="47" fill="none" stroke="#c5a228" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="43" fill="none" stroke="#c5a228" strokeWidth="0.5" opacity="0.4" />

      {/* Inner dark fill */}
      <circle cx="50" cy="50" r="42" fill="#0d0f1a" />

      {/* Orbital ellipses — three tilted orbits like an atom / Sputnik trails */}
      <ellipse cx="50" cy="50" rx="34" ry="12" fill="none" stroke="#cc2200" strokeWidth="1.2" transform="rotate(-30 50 50)" opacity="0.7" />
      <ellipse cx="50" cy="50" rx="34" ry="12" fill="none" stroke="#cc2200" strokeWidth="1.2" transform="rotate(30 50 50)" opacity="0.7" />
      <ellipse cx="50" cy="50" rx="34" ry="12" fill="none" stroke="#cc2200" strokeWidth="1.2" transform="rotate(90 50 50)" opacity="0.7" />

      {/* Central globe — Earth silhouette */}
      <circle cx="50" cy="50" r="14" fill="none" stroke="#c5a228" strokeWidth="1.5" />
      {/* Latitude lines on globe */}
      <ellipse cx="50" cy="50" rx="14" ry="5" fill="none" stroke="#c5a228" strokeWidth="0.6" opacity="0.5" />
      <ellipse cx="50" cy="50" rx="14" ry="10" fill="none" stroke="#c5a228" strokeWidth="0.4" opacity="0.3" />
      {/* Meridian */}
      <ellipse cx="50" cy="50" rx="5" ry="14" fill="none" stroke="#c5a228" strokeWidth="0.6" opacity="0.5" />

      {/* Sputnik dot — on the red orbit */}
      <circle cx="76" cy="29" r="2.5" fill="#cc2200" />
      <circle cx="76" cy="29" r="5" fill="none" stroke="#cc2200" strokeWidth="0.5" opacity="0.4" />

      {/* Rocket silhouette going up — simple geometric */}
      <g transform="translate(50, 22) rotate(0)" opacity="0.9">
        <path d="M0,-10 L3,-4 L2,-4 L2,2 L-2,2 L-2,-4 L-3,-4 Z" fill="#c5a228" />
        {/* Exhaust nozzle */}
        <path d="M-2,2 L-3.5,5 L3.5,5 L2,2 Z" fill="#cc2200" opacity="0.8" />
      </g>

      {/* Top banner arc — "LIVE COSMIC" */}
      <defs>
        <path id="topArc" d="M 14,50 A 36,36 0 0,1 86,50" fill="none" />
        <path id="bottomArc" d="M 86,54 A 36,36 0 0,1 14,54" fill="none" />
      </defs>
      <text fill="#c5a228" fontSize="7.5" fontFamily="monospace" fontWeight="bold" letterSpacing="3">
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">LIVE COSMIC</textPath>
      </text>
      <text fill="#c5a228" fontSize="7" fontFamily="monospace" fontWeight="bold" letterSpacing="2.5">
        <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">DASHBOARD</textPath>
      </text>

      {/* Small ticks around the outer ring — like a compass or gauge */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="4"
          x2="50"
          y2={deg % 90 === 0 ? "9" : "7"}
          stroke="#c5a228"
          strokeWidth={deg % 90 === 0 ? "1.2" : "0.6"}
          opacity={deg % 90 === 0 ? "0.8" : "0.4"}
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
    </svg>
  );
}

export default function Header({ isOnline }: HeaderProps) {
  const [utcTime, setUtcTime] = useState("");

  useEffect(() => {
    const update = () => {
      setUtcTime(
        new Date().toLocaleString("en-US", {
          timeZone: "UTC",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }) + " UTC"
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#2a2535]">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#cc2200] to-transparent" />
      <div className="flex items-center gap-4">
        <CosmicEmblem />
        <div className="flex flex-col">
          <h1
            className="font-[family-name:var(--font-display-face)] text-xl sm:text-2xl font-bold uppercase tracking-[0.15em] text-[#c5a228]"
            style={{ textShadow: '0 0 20px rgba(197, 162, 40, 0.3)' }}
          >
            Live Cosmic Dashboard
          </h1>
          <span className="text-[10px] font-mono text-[#6b5f4e] tracking-[0.3em] uppercase mt-0.5">
            Real-Time Space Monitoring System
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <StatusIndicator isOnline={isOnline} />
        <span className="text-sm font-mono text-[#c5a228] soviet-readout">{utcTime}</span>
      </div>
    </header>
  );
}
