"use client";

import dynamic from "next/dynamic";
import type { ISSPosition } from "@/lib/types";

const ISSMap = dynamic(() => import("./ISSMap"), {
  ssr: false,
  loading: () => (
    <div className="soviet-panel">
      <div className="soviet-panel-header">
        <h2>ISS Live Tracker</h2>
      </div>
      <div className="h-[350px] sm:h-[400px] flex items-center justify-center">
        <div className="animate-pulse text-[#6b5f4e] text-sm font-mono uppercase">
          Initializing Map...
        </div>
      </div>
    </div>
  ),
});

interface ISSMapWrapperProps {
  position: ISSPosition | null;
  loading: boolean;
  error: string | null;
}

export default function ISSMapWrapper(props: ISSMapWrapperProps) {
  return <ISSMap {...props} />;
}
