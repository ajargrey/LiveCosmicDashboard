import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(
      "https://services.swpc.noaa.gov/products/solar-wind/mag-2-hour.json",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`Solar wind mag API error: ${res.status}`);
    const raw: string[][] = await res.json();
    // Headers: time_tag, bx_gsm, by_gsm, bz_gsm, lon_gsm, lat_gsm, bt
    const entries = raw.slice(1).map((row) => ({
      time: row[0],
      bz: parseFloat(row[3]),
      bt: parseFloat(row[6]),
    }));

    const latest = entries[entries.length - 1] || null;
    return NextResponse.json({ entries, latest });
  } catch (error) {
    console.error("Solar wind mag fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch Bz data" }, { status: 500 });
  }
}
