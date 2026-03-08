"use client";

import { useEffect, useRef, useState } from "react";

interface Planet {
  name: string;
  color: string;
  glowColor: string;
  orbitRadius: number;
  size: number;
  period: number;
  fun: string;
}

const PLANETS: Planet[] = [
  { name: "Mercury", color: "#b0a090", glowColor: "rgba(176,160,144,0.4)", orbitRadius: 38, size: 3, period: 87.97, fun: "Smallest planet" },
  { name: "Venus", color: "#e8c87a", glowColor: "rgba(232,200,122,0.4)", orbitRadius: 56, size: 4, period: 224.7, fun: "Hottest planet (462C)" },
  { name: "Earth", color: "#4a9eff", glowColor: "rgba(74,158,255,0.5)", orbitRadius: 76, size: 4, period: 365.25, fun: "Our home!" },
  { name: "Mars", color: "#cc2200", glowColor: "rgba(204,34,0,0.4)", orbitRadius: 94, size: 3.5, period: 687.0, fun: "Has the tallest volcano" },
  { name: "Jupiter", color: "#d4a574", glowColor: "rgba(212,165,116,0.4)", orbitRadius: 120, size: 7, period: 4332.6, fun: "1,300 Earths could fit inside" },
  { name: "Saturn", color: "#c5a228", glowColor: "rgba(197,162,40,0.4)", orbitRadius: 148, size: 6.5, period: 10759.2, fun: "Could float in water!" },
  { name: "Uranus", color: "#7de8e8", glowColor: "rgba(125,232,232,0.4)", orbitRadius: 170, size: 5, period: 30688.5, fun: "Rotates on its side" },
  { name: "Neptune", color: "#4466ff", glowColor: "rgba(68,102,255,0.4)", orbitRadius: 190, size: 5, period: 60182, fun: "Windiest planet (2100 km/h)" },
];

function getPlanetAngle(planet: Planet): number {
  const j2000 = new Date("2000-01-01T12:00:00Z").getTime();
  const now = Date.now();
  const daysSinceJ2000 = (now - j2000) / (1000 * 60 * 60 * 24);
  const offsets: Record<string, number> = {
    Mercury: 252.25, Venus: 181.98, Earth: 100.46, Mars: 355.45,
    Jupiter: 34.40, Saturn: 49.94, Uranus: 313.23, Neptune: 304.88,
  };
  const offset = offsets[planet.name] || 0;
  const degreesPerDay = 360 / planet.period;
  const angle = (offset + degreesPerDay * daysSinceJ2000) % 360;
  return (angle * Math.PI) / 180;
}

export default function SolarSystemOrrery() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<Planet | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const planetsRef = useRef<{ planet: Planet; x: number; y: number }[]>([]);
  const starsRef = useRef<{ x: number; y: number; r: number; a: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const dpr = window.devicePixelRatio || 1;

    if (starsRef.current.length === 0) {
      for (let i = 0; i < 120; i++) {
        starsRef.current.push({
          x: Math.random(),
          y: Math.random(),
          r: Math.random() * 1.2 + 0.3,
          a: Math.random() * 0.5 + 0.15,
        });
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const animate = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) / 420;

      // Dark navy background
      ctx.fillStyle = "#0a0c14";
      ctx.fillRect(0, 0, w, h);

      // Draw starfield with warm tint
      for (const star of starsRef.current) {
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 200, 160, ${star.a})`;
        ctx.fill();
      }

      // Draw orbit rings — Soviet constructivist dashed style
      for (const planet of PLANETS) {
        const r = planet.orbitRadius * scale;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(197, 162, 40, 0.12)";
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw Sun — Soviet gold
      const sunGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 16 * scale);
      sunGrad.addColorStop(0, "#fff8e0");
      sunGrad.addColorStop(0.3, "#c5a228");
      sunGrad.addColorStop(0.6, "#cc2200");
      sunGrad.addColorStop(1, "rgba(204,34,0,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 16 * scale, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = "#fff8e0";
      ctx.fill();

      // Draw planets
      const positions: { planet: Planet; x: number; y: number }[] = [];
      for (const planet of PLANETS) {
        const angle = getPlanetAngle(planet);
        const r = planet.orbitRadius * scale;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        positions.push({ planet, x: px, y: py });

        // Glow
        const glow = ctx.createRadialGradient(px, py, 0, px, py, planet.size * scale * 3);
        glow.addColorStop(0, planet.glowColor);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(px, py, planet.size * scale * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Planet body
        ctx.beginPath();
        ctx.arc(px, py, planet.size * scale, 0, Math.PI * 2);
        ctx.fillStyle = planet.color;
        ctx.fill();

        // Saturn's ring
        if (planet.name === "Saturn") {
          ctx.beginPath();
          ctx.ellipse(px, py, planet.size * scale * 2.2, planet.size * scale * 0.6, -0.3, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(197,162,40,0.5)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Planet name label — monospace uppercase
        ctx.fillStyle = planet.color;
        ctx.font = `${Math.max(7, 8 * scale)}px monospace`;
        ctx.textAlign = "center";
        ctx.fillText(planet.name.toUpperCase(), px, py - planet.size * scale - 5);
      }
      planetsRef.current = positions;

      animId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

    let found: Planet | null = null;
    const dpr = window.devicePixelRatio || 1;
    const scale = Math.min(canvas.width / dpr, canvas.height / dpr) / 420;
    for (const { planet, x, y } of planetsRef.current) {
      const hitRadius = Math.max(planet.size * scale * 3, 14);
      const dist = Math.sqrt((mx - x) ** 2 + (my - y) ** 2);
      if (dist < hitRadius) {
        found = planet;
        break;
      }
    }
    setHovered(found);
  };

  return (
    <div className="soviet-panel flex flex-col" style={{ background: '#0a0c14' }}>
      <div className="soviet-panel-header">
        <h2>Solar System — Live Positions</h2>
      </div>
      <div className="relative flex-1 min-h-[260px]">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-crosshair"
          style={{ minHeight: 260 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(null)}
        />
        {hovered && (
          <div
            className="absolute pointer-events-none bg-[#111320]/95 border border-[#2a2535] px-3 py-2 text-sm z-10"
            style={{
              left: Math.min(mousePos.x + 12, 250),
              top: mousePos.y - 40,
              boxShadow: '0 0 10px rgba(204, 34, 0, 0.15)',
            }}
          >
            <p className="font-[family-name:var(--font-display-face)] font-semibold uppercase tracking-wider" style={{ color: hovered.color }}>
              {hovered.name}
            </p>
            <p className="text-[#e8dcc8]/60 text-xs font-mono">{hovered.fun}</p>
            <p className="text-[#6b5f4e] text-xs font-mono">
              ORBIT: {hovered.period < 365
                ? `${Math.round(hovered.period)} DAYS`
                : `${(hovered.period / 365.25).toFixed(1)} YEARS`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
