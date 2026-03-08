import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const startDate = thirtyDaysAgo.toISOString().split("T")[0];
  const endDate = now.toISOString().split("T")[0];

  try {
    const res = await fetch(
      `https://kauai.ccmc.gsfc.nasa.gov/DONKI/WS/get/GST?startDate=${startDate}&endDate=${endDate}`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) throw new Error(`DONKI GST API error: ${res.status}`);
    const text = await res.text();
    const data = text ? JSON.parse(text) : [];
    return NextResponse.json(data);
  } catch (error) {
    console.error("Geomagnetic storm fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch geomagnetic storm data" },
      { status: 500 }
    );
  }
}
