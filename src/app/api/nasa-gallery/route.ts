import { NextResponse } from "next/server";

const COSMIC_SEARCHES = [
  "nebula", "galaxy", "supernova", "pillars of creation",
  "crab nebula", "andromeda galaxy", "orion nebula", "hubble deep field",
  "saturn rings", "jupiter aurora", "eagle nebula", "helix nebula",
  "sombrero galaxy", "whirlpool galaxy", "horsehead nebula",
];

export async function GET() {
  try {
    // Pick a random search term for variety
    const query =
      COSMIC_SEARCHES[Math.floor(Math.random() * COSMIC_SEARCHES.length)];
    const res = await fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page_size=12`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error(`NASA Images API error: ${res.status}`);
    const data = await res.json();

    const items = data.collection.items
      .filter(
        (item: { links?: { href: string }[] }) =>
          item.links && item.links[0]?.href
      )
      .slice(0, 12)
      .map(
        (item: {
          data: { title: string; description?: string; nasa_id: string }[];
          links: { href: string }[];
        }) => ({
          id: item.data[0].nasa_id,
          title: item.data[0].title,
          description: item.data[0].description?.slice(0, 200) || "",
          imageUrl: item.links[0].href,
        })
      );

    return NextResponse.json({ query, items });
  } catch (error) {
    console.error("NASA gallery fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch NASA gallery" },
      { status: 500 }
    );
  }
}
