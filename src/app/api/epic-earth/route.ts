import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  try {
    const res = await fetch(
      `https://api.nasa.gov/EPIC/api/natural?api_key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error(`EPIC API error: ${res.status}`);
    const data = await res.json();

    interface EpicRaw {
      identifier: string;
      caption: string;
      image: string;
      date: string;
    }

    const images = data.slice(0, 6).map((item: EpicRaw) => {
      // Build image URL: archive/natural/YYYY/MM/DD/png/{image}.png
      const date = new Date(item.date);
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return {
        id: item.identifier,
        caption: item.caption,
        image: item.image,
        date: item.date,
        url: `https://api.nasa.gov/EPIC/archive/natural/${y}/${m}/${d}/png/${item.image}.png?api_key=${apiKey}`,
      };
    });

    return NextResponse.json({ images });
  } catch (error) {
    console.error("EPIC Earth fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch Earth images" },
      { status: 500 }
    );
  }
}
