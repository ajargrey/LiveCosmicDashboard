import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  try {
    // Try latest_photos first
    const res = await fetch(
      `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/latest_photos?api_key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    const contentType = res.headers.get("content-type") || "";
    if (!res.ok || !contentType.includes("application/json")) {
      // Fallback: try a specific recent sol
      const fallback = await fetch(
        `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=4100&page=1&api_key=${apiKey}`,
        { next: { revalidate: 3600 } }
      );
      const fbContentType = fallback.headers.get("content-type") || "";
      if (!fallback.ok || !fbContentType.includes("application/json")) {
        throw new Error("Mars Rover API unavailable");
      }
      const fbData = await fallback.json();
      return NextResponse.json({ latest_photos: fbData.photos || [] });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Mars rover fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch Mars rover photos" },
      { status: 500 }
    );
  }
}
