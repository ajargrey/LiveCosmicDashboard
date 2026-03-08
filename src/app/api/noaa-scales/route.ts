import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(
      "https://services.swpc.noaa.gov/products/noaa-scales.json",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`NOAA Scales API error: ${res.status}`);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("NOAA scales fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch NOAA scales" }, { status: 500 });
  }
}
