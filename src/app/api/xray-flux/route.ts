import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(
      "https://services.swpc.noaa.gov/json/goes/primary/xrays-7-day.json",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`GOES X-ray API error: ${res.status}`);
    const raw = await res.json();

    // Filter to 0.1-0.8nm band (the standard flare detection band), last 24h
    const now = Date.now();
    const oneDayAgo = now - 24 * 60 * 60 * 1000;
    const entries = raw
      .filter(
        (d: { energy: string; time_tag: string }) =>
          d.energy === "0.1-0.8nm" &&
          new Date(d.time_tag).getTime() > oneDayAgo
      )
      .map((d: { time_tag: string; flux: number }) => ({
        time: d.time_tag,
        flux: d.flux,
      }));

    // Downsample to ~288 points (every 5 min)
    const sampled = entries.filter((_: unknown, i: number) => i % 5 === 0);

    // Determine current flare class
    const latest = sampled[sampled.length - 1];
    let flareClass = "A";
    if (latest) {
      const f = latest.flux;
      if (f >= 1e-4) flareClass = "X";
      else if (f >= 1e-5) flareClass = "M";
      else if (f >= 1e-6) flareClass = "C";
      else if (f >= 1e-7) flareClass = "B";
    }

    return NextResponse.json({ entries: sampled, flareClass, latest });
  } catch (error) {
    console.error("X-ray flux fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch X-ray flux" }, { status: 500 });
  }
}
