import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch("http://api.open-notify.org/iss-now.json", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`ISS API error: ${res.status}`);
    const data = await res.json();
    return NextResponse.json({
      latitude: parseFloat(data.iss_position.latitude),
      longitude: parseFloat(data.iss_position.longitude),
      timestamp: data.timestamp,
    });
  } catch (error) {
    console.error("ISS position fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch ISS position" },
      { status: 500 }
    );
  }
}
