import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(
      "https://services.swpc.noaa.gov/products/solar-wind/plasma-2-hour.json",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`NOAA Solar Wind API error: ${res.status}`);
    const raw: string[][] = await res.json();
    // First row is headers: ["time_tag","density","speed","temperature"]
    // Get the last 60 valid entries
    const entries = raw
      .slice(1)
      .filter((row) => row[1] && row[2] && row[1] !== "-999.9")
      .slice(-60)
      .map((row) => ({
        time: row[0],
        density: parseFloat(row[1]),
        speed: parseFloat(row[2]),
        temperature: parseFloat(row[3]),
      }));

    const latest = entries[entries.length - 1] || null;
    return NextResponse.json({ latest, history: entries });
  } catch (error) {
    console.error("Solar wind fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch solar wind data" },
      { status: 500 }
    );
  }
}
