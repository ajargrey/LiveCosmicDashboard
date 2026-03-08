import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  try {
    const res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error(`NASA APOD API error: ${res.status}`);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("APOD fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch APOD data" },
      { status: 500 }
    );
  }
}
