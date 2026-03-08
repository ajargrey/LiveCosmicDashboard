export interface APODData {
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: "image" | "video";
  date: string;
  copyright?: string;
}

export interface ISSPosition {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface SolarFlare {
  flrID: string;
  beginTime: string;
  peakTime: string;
  endTime: string | null;
  classType: string;
  sourceLocation: string;
  activeRegionNum: number | null;
  link: string;
}

export interface GeomagneticStorm {
  gstID: string;
  startTime: string;
  link: string;
  allKpIndex: KpIndex[];
}

export interface KpIndex {
  observedTime: string;
  kpIndex: number;
  source: string;
}
