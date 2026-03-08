"use client";

import { useState, useEffect } from "react";

function getMoonPhaseData(date: Date) {
  const knownNew = new Date("2000-01-06T18:14:00Z").getTime();
  const synodicMonth = 29.53059;
  const daysSince = (date.getTime() - knownNew) / (1000 * 60 * 60 * 24);
  const phase = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const illumination = (1 - Math.cos((phase / synodicMonth) * 2 * Math.PI)) / 2;

  let name: string;
  let icon: string;
  if (phase < 1.85) { name = "New Moon"; icon = ""; }
  else if (phase < 7.38) { name = "Waxing Crescent"; icon = ""; }
  else if (phase < 9.23) { name = "First Quarter"; icon = ""; }
  else if (phase < 14.76) { name = "Waxing Gibbous"; icon = ""; }
  else if (phase < 16.61) { name = "Full Moon"; icon = ""; }
  else if (phase < 22.14) { name = "Waning Gibbous"; icon = ""; }
  else if (phase < 23.99) { name = "Last Quarter"; icon = ""; }
  else if (phase < 27.67) { name = "Waning Crescent"; icon = ""; }
  else { name = "New Moon"; icon = ""; }

  const daysToFull = phase < 14.76
    ? 14.76 - phase
    : synodicMonth - phase + 14.76;

  return {
    phase,
    illumination,
    name,
    icon,
    daysToFull: Math.round(daysToFull),
    synodicMonth,
  };
}

export default function MoonPhase() {
  const [moon, setMoon] = useState<ReturnType<typeof getMoonPhaseData> | null>(null);

  useEffect(() => {
    setMoon(getMoonPhaseData(new Date()));
  }, []);

  if (!moon) {
    return (
      <div className="soviet-panel">
        <div className="soviet-panel-header">
          <h2>Moon Phase</h2>
        </div>
        <div className="soviet-panel-body flex justify-center">
          <div className="animate-pulse bg-[#1a1530] rounded-full w-[120px] h-[120px] border border-[#2a2535]" />
        </div>
      </div>
    );
  }

  const fraction = moon.phase / moon.synodicMonth;
  const isWaxing = fraction < 0.5;
  const t = isWaxing ? fraction * 2 : (1 - fraction) * 2;
  const curveX = (1 - t * 2) * 50;

  return (
    <div className="soviet-panel h-full flex flex-col">
      <div className="soviet-panel-header">
        <h2>Moon Phase</h2>
      </div>
      <div className="soviet-panel-body flex-1 flex flex-col items-center justify-center gap-3">
        <div className="relative">
          <svg width="120" height="120" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(197,162,40,0.1)" />
                <stop offset="100%" stopColor="rgba(197,162,40,0)" />
              </radialGradient>
              <radialGradient id="moonSurface" cx="40%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#e8dcc8" />
                <stop offset="50%" stopColor="#d0c8b0" />
                <stop offset="100%" stopColor="#a8a090" />
              </radialGradient>
              <clipPath id="moonClip">
                <circle cx="50" cy="50" r="38" />
              </clipPath>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#moonGlow)" />
            <circle cx="50" cy="50" r="38" fill="url(#moonSurface)" />
            <g clipPath="url(#moonClip)" opacity="0.15">
              <circle cx="35" cy="35" r="6" fill="#888" />
              <circle cx="55" cy="28" r="4" fill="#888" />
              <circle cx="62" cy="50" r="7" fill="#888" />
              <circle cx="40" cy="60" r="5" fill="#888" />
              <circle cx="55" cy="68" r="3" fill="#888" />
              <circle cx="30" cy="48" r="3.5" fill="#888" />
              <circle cx="70" cy="38" r="2.5" fill="#888" />
            </g>
            <g clipPath="url(#moonClip)">
              {isWaxing ? (
                <path
                  d={`M 50 12 A 38 38 0 0 0 50 88 A ${curveX} 38 0 0 ${curveX > 0 ? 0 : 1} 50 12`}
                  fill="rgba(10,12,20,0.92)"
                />
              ) : (
                <path
                  d={`M 50 12 A 38 38 0 0 1 50 88 A ${-curveX} 38 0 0 ${-curveX > 0 ? 1 : 0} 50 12`}
                  fill="rgba(10,12,20,0.92)"
                />
              )}
            </g>
          </svg>
        </div>
        <div className="text-center space-y-1">
          <p className="text-lg font-[family-name:var(--font-display-face)] font-semibold text-[#c5a228] uppercase tracking-wider">{moon.name}</p>
          <p className="text-sm text-[#e8dcc8]/60 font-mono">
            {Math.round(moon.illumination * 100)}% ILLUMINATED
          </p>
          <p className="text-xs text-[#6b5f4e] font-mono">
            {moon.daysToFull === 0
              ? "FULL MOON TONIGHT"
              : `${moon.daysToFull} DAYS UNTIL FULL MOON`}
          </p>
        </div>
      </div>
    </div>
  );
}
