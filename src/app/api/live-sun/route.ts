import { NextResponse } from "next/server";

export async function GET() {
  // SDO publishes latest images at predictable URLs
  // Multiple wavelengths show different solar features
  const wavelengths = [
    { id: "0171", name: "171 A (Coronal Loops)", color: "#ffaa00" },
    { id: "0193", name: "193 A (Corona & Flares)", color: "#ff6600" },
    { id: "0304", name: "304 A (Chromosphere)", color: "#ff2200" },
    { id: "0131", name: "131 A (Hot Flares)", color: "#00ccff" },
    { id: "HMIIF", name: "Intensitygram (Visible)", color: "#ffffff" },
  ];

  const images = wavelengths.map((w) => ({
    ...w,
    url: `https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_${w.id}.jpg`,
  }));

  return NextResponse.json({ images, timestamp: new Date().toISOString() });
}
