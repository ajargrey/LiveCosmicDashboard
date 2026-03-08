import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // NOAA planetary K-index with real-time estimate
    const res = await fetch(
      "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`NOAA Kp API error: ${res.status}`);
    const raw: string[][] = await res.json();
    // Headers: ["time_tag","Kp","Kp_fraction","a_running","station_count"]
    const entries = raw.slice(1).map((row) => ({
      time: row[0],
      kp: parseFloat(row[1]),
      kpFraction: parseFloat(row[2]),
    }));

    const latest = entries[entries.length - 1] || null;
    const last24 = entries.slice(-8); // 3-hour intervals, last 24h

    // Aurora visibility estimate based on Kp
    let visibility = "Not visible at most locations";
    let level = "quiet";
    if (latest) {
      if (latest.kp >= 8) { visibility = "Visible at mid-latitudes and beyond"; level = "extreme"; }
      else if (latest.kp >= 6) { visibility = "Visible at mid-latitudes (40-50 N/S)"; level = "strong"; }
      else if (latest.kp >= 5) { visibility = "Visible at high latitudes (50-60 N/S)"; level = "moderate"; }
      else if (latest.kp >= 4) { visibility = "Visible near Arctic/Antarctic circles"; level = "minor"; }
      else if (latest.kp >= 3) { visibility = "Faintly visible at very high latitudes"; level = "low"; }
    }

    return NextResponse.json({
      latest,
      history: last24,
      visibility,
      level,
    });
  } catch (error) {
    console.error("Aurora fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch aurora data" },
      { status: 500 }
    );
  }
}
