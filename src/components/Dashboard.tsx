"use client";

import Header from "./Header";
import ShootingStars from "./ShootingStars";
import ISSMapWrapper from "./ISSMapWrapper";
import SolarSystemOrrery from "./SolarSystemOrrery";
import LiveSunViewer from "./LiveSunViewer";
import SolarWindGauge from "./SolarWindGauge";
import AsteroidTracker from "./AsteroidTracker";
import EpicEarthViewer from "./EpicEarthViewer";
import AuroraForecast from "./AuroraForecast";
import NoaaScales from "./NoaaScales";
import XrayFluxChart from "./XrayFluxChart";
import BzChart from "./BzChart";
import SWPCImagePanel from "./SWPCImagePanel";
import APODCard from "./APODCard";
import MarsRoverCard from "./MarsRoverCard";
import CosmicGallery from "./CosmicGallery";
import MoonPhase from "./MoonPhase";
import SolarFlarePanel from "./SolarFlarePanel";
import GeomagneticStormPanel from "./GeomagneticStormPanel";
import SpaceFactsTicker from "./SpaceFactsTicker";
import { useISSPosition } from "@/hooks/useISSPosition";
import { useAPOD } from "@/hooks/useAPOD";
import { useSolarFlares } from "@/hooks/useSolarFlares";
import { useGeomagneticStorms } from "@/hooks/useGeomagneticStorms";
import { useMarsRover } from "@/hooks/useMarsRover";
import { useNasaGallery } from "@/hooks/useNasaGallery";
import { useSolarWind } from "@/hooks/useSolarWind";
import { useLiveSun } from "@/hooks/useLiveSun";
import { useAsteroids } from "@/hooks/useAsteroids";
import { useEpicEarth } from "@/hooks/useEpicEarth";
import { useAurora } from "@/hooks/useAurora";
import { useNoaaScales } from "@/hooks/useNoaaScales";
import { useXrayFlux } from "@/hooks/useXrayFlux";
import { useSolarWindMag } from "@/hooks/useSolarWindMag";

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="soviet-divider">
      <div className="soviet-divider-line" />
      <h3 className="soviet-divider-title">
        {title}
      </h3>
      <div className="soviet-divider-line" />
    </div>
  );
}

export default function Dashboard() {
  const iss = useISSPosition();
  const apod = useAPOD();
  const flares = useSolarFlares();
  const storms = useGeomagneticStorms();
  const mars = useMarsRover();
  const gallery = useNasaGallery();
  const solarWind = useSolarWind();
  const liveSun = useLiveSun();
  const asteroids = useAsteroids();
  const epicEarth = useEpicEarth();
  const aurora = useAurora();
  const noaaScales = useNoaaScales();
  const xrayFlux = useXrayFlux();
  const solarWindMag = useSolarWindMag();

  const isOnline = !iss.error;

  return (
    <>
      <ShootingStars />
      <div className="relative z-10 min-h-screen p-4 sm:p-6 max-w-[1200px] mx-auto">
        <Header isOnline={isOnline} />

        <div className="mt-4">
          <SpaceFactsTicker />
        </div>

        <div className="mt-4">
          <APODCard data={apod.data} loading={apod.loading} error={apod.error} />
        </div>

        <SectionDivider title="The Sun & Space Weather" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <LiveSunViewer
            data={liveSun.data}
            loading={liveSun.loading}
            error={liveSun.error}
          />
          <NoaaScales
            data={noaaScales.data}
            loading={noaaScales.loading}
            error={noaaScales.error}
          />
          <AuroraForecast
            data={aurora.data}
            loading={aurora.loading}
            error={aurora.error}
          />
        </div>

        <SectionDivider title="Solar Monitoring" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <XrayFluxChart
            data={xrayFlux.data}
            loading={xrayFlux.loading}
            error={xrayFlux.error}
          />
          <BzChart
            data={solarWindMag.data}
            loading={solarWindMag.loading}
            error={solarWindMag.error}
          />
          <SolarWindGauge
            data={solarWind.data}
            loading={solarWind.loading}
            error={solarWind.error}
          />
        </div>

        <SectionDivider title="Solar Imagery & Events" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SWPCImagePanel />
          <div className="space-y-4">
            <SolarFlarePanel
              data={flares.data}
              loading={flares.loading}
              error={flares.error}
            />
            <GeomagneticStormPanel
              data={storms.data}
              loading={storms.loading}
              error={storms.error}
            />
          </div>
        </div>

        <SectionDivider title="Earth & ISS" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3">
            <ISSMapWrapper
              position={iss.data}
              loading={iss.loading}
              error={iss.error}
            />
          </div>
          <div className="lg:col-span-2">
            <EpicEarthViewer
              data={epicEarth.data}
              loading={epicEarth.loading}
              error={epicEarth.error}
            />
          </div>
        </div>

        <SectionDivider title="Near Space" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AsteroidTracker
            data={asteroids.data}
            loading={asteroids.loading}
            error={asteroids.error}
          />
          <MoonPhase />
        </div>

        <SectionDivider title="Solar System & Cosmos" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SolarSystemOrrery />
          <CosmicGallery
            data={gallery.data}
            query={gallery.query}
            loading={gallery.loading}
            error={gallery.error}
          />
        </div>

        <SectionDivider title="Mars Exploration" />
        <MarsRoverCard
          data={mars.data}
          loading={mars.loading}
          error={mars.error}
        />

        {/* Footer banner */}
        <footer className="mt-12 mb-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#cc2200] to-transparent" />
          <div className="flex items-center justify-center gap-3 py-4">
            <span className="text-[#c5a228]/30 font-mono text-[10px] tracking-[0.3em]">&#9644;&#9644;&#9644;</span>
            <p className="font-[family-name:var(--font-display-face)] text-[11px] uppercase tracking-[0.25em] text-[#6b5f4e]">
              Designed &amp; Engineered by{" "}
              <span className="text-[#c5a228]">Varun Chauhan</span>
            </p>
            <span className="text-[#c5a228]/30 font-mono text-[10px] tracking-[0.3em]">&#9644;&#9644;&#9644;</span>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-[#cc2200] to-transparent" />
        </footer>
      </div>
    </>
  );
}
