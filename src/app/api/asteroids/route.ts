import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  const today = new Date().toISOString().split("T")[0];
  try {
    const res = await fetch(
      `https://api.nasa.gov/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${apiKey}`,
      { next: { revalidate: 600 } }
    );
    if (!res.ok) throw new Error(`NeoWs API error: ${res.status}`);
    const data = await res.json();
    const neos = data.near_earth_objects[today] || [];

    interface NeoRaw {
      id: string;
      name: string;
      estimated_diameter: {
        meters: {
          estimated_diameter_min: number;
          estimated_diameter_max: number;
        };
      };
      is_potentially_hazardous_asteroid: boolean;
      close_approach_data: {
        close_approach_date_full: string;
        miss_distance: { kilometers: string };
        relative_velocity: { kilometers_per_hour: string };
      }[];
    }

    const asteroids = neos
      .map((neo: NeoRaw) => ({
        id: neo.id,
        name: neo.name.replace(/[()]/g, "").trim(),
        diameter_min: Math.round(neo.estimated_diameter.meters.estimated_diameter_min),
        diameter_max: Math.round(neo.estimated_diameter.meters.estimated_diameter_max),
        is_hazardous: neo.is_potentially_hazardous_asteroid,
        close_approach_time: neo.close_approach_data[0]?.close_approach_date_full || "",
        miss_distance_km: Math.round(
          parseFloat(neo.close_approach_data[0]?.miss_distance.kilometers || "0")
        ),
        velocity_kmh: Math.round(
          parseFloat(
            neo.close_approach_data[0]?.relative_velocity.kilometers_per_hour || "0"
          )
        ),
      }))
      .sort(
        (a: { miss_distance_km: number }, b: { miss_distance_km: number }) =>
          a.miss_distance_km - b.miss_distance_km
      );

    return NextResponse.json({
      count: asteroids.length,
      date: today,
      asteroids,
    });
  } catch (error) {
    console.error("Asteroid fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch asteroid data" },
      { status: 500 }
    );
  }
}
