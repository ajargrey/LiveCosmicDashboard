"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { ISSPosition } from "@/lib/types";

const issIcon = new L.Icon({
  iconUrl: "/iss-icon.svg",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

function MapUpdater({ position }: { position: ISSPosition }) {
  const map = useMap();
  useEffect(() => {
    map.panTo([position.latitude, position.longitude], { animate: true, duration: 1 });
  }, [map, position.latitude, position.longitude]);
  return null;
}

interface ISSMapProps {
  position: ISSPosition | null;
  loading: boolean;
  error: string | null;
}

export default function ISSMap({ position, loading, error }: ISSMapProps) {
  const trailRef = useRef<[number, number][]>([]);

  useEffect(() => {
    if (position) {
      trailRef.current = [
        ...trailRef.current.slice(-49),
        [position.latitude, position.longitude],
      ];
    }
  }, [position]);

  return (
    <div className="soviet-panel flex flex-col">
      <div className="soviet-panel-header flex items-center justify-between">
        <h2>ISS Live Tracker</h2>
        {position && (
          <span className="text-xs font-mono soviet-readout">
            {position.latitude.toFixed(4)}, {position.longitude.toFixed(4)}
          </span>
        )}
      </div>
      <div className="relative h-[350px] sm:h-[400px]">
        {loading && !position && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0a0c14] z-10">
            <div className="animate-pulse text-[#6b5f4e] text-sm font-mono uppercase">
              Acquiring ISS Position...
            </div>
          </div>
        )}
        {error && !position && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0a0c14] z-10">
            <p className="text-[#cc2200] text-sm font-mono">TRACKING SIGNAL LOST</p>
          </div>
        )}
        <MapContainer
          center={position ? [position.latitude, position.longitude] : [0, 0]}
          zoom={3}
          className="h-full w-full"
          zoomControl={true}
          attributionControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {position && (
            <>
              <Marker
                position={[position.latitude, position.longitude]}
                icon={issIcon}
              />
              <MapUpdater position={position} />
            </>
          )}
          {trailRef.current.length > 1 && (
            <Polyline
              positions={trailRef.current}
              pathOptions={{
                color: "#cc2200",
                weight: 2,
                dashArray: "8 4",
                opacity: 0.6,
              }}
            />
          )}
        </MapContainer>
      </div>
    </div>
  );
}
