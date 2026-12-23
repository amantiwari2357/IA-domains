"use client";

import indiaMap from "@svg-maps/india";
import { useMemo } from "react";

type MapLocation = {
  id: string;
  name: string;
  path: string;
};

export type MapRegion = {
  name: string;
  count: number;
};

/** State ids from @svg-maps/india linked to region pills */
const REGION_STATE_IDS: Record<string, string[]> = {
  Maharashtra: ["mh"],
  Karnataka: ["ka"],
  Telangana: ["tg"],
};

const HIGHLIGHT_STATE_IDS = ["mh", "ka", "tg"];

const MARKERS = [
  { id: "mumbai", label: "Mumbai", x: 145, y: 310, regions: ["Maharashtra"] },
  { id: "pune", label: "Pune", x: 165, y: 325, regions: ["Maharashtra"] },
  { id: "bengaluru", label: "Bengaluru", x: 195, y: 390, regions: ["Karnataka"] },
];

type IndiaMapProps = {
  regions: MapRegion[];
  activeRegion: string | null;
  onRegionSelect: (name: string) => void;
};

export default function IndiaMap({ regions, activeRegion, onRegionSelect }: IndiaMapProps) {
  const highlightedIds = useMemo(() => {
    if (!activeRegion) return new Set(HIGHLIGHT_STATE_IDS);
    return new Set(REGION_STATE_IDS[activeRegion] ?? []);
  }, [activeRegion]);

  const visibleMarkers = useMemo(() => {
    if (!activeRegion) return MARKERS;
    return MARKERS.filter((m) => m.regions.includes(activeRegion));
  }, [activeRegion]);

  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] flex items-center justify-center p-2 sm:p-6">
      <svg
        viewBox={indiaMap.viewBox}
        className="w-full max-w-xl h-auto"
        role="img"
        aria-label="Map of India showing Lodha project locations"
      >
        {(indiaMap.locations as MapLocation[]).map((location) => {
          const isHighlight = HIGHLIGHT_STATE_IDS.includes(location.id);
          const isActive = highlightedIds.has(location.id);
          const dimmed = activeRegion !== null && isHighlight && !isActive;

          return (
            <path
              key={location.id}
              id={location.id}
              d={location.path}
              aria-label={location.name}
              className={`transition-all duration-300 ${
                isHighlight ? "cursor-pointer" : ""
              }`}
              fill={
                isActive && isHighlight
                  ? "rgba(212, 175, 55, 0.14)"
                  : isHighlight
                    ? "rgba(255, 255, 255, 0.04)"
                    : "rgba(255, 255, 255, 0.02)"
              }
              stroke={
                isActive && isHighlight
                  ? "rgba(212, 175, 55, 0.75)"
                  : isHighlight
                    ? "rgba(212, 175, 55, 0.4)"
                    : "rgba(212, 175, 55, 0.18)"
              }
              strokeWidth={isActive && isHighlight ? 1.2 : 0.8}
              opacity={dimmed ? 0.35 : 1}
              onClick={() => {
                const region = regions.find((r) =>
                  REGION_STATE_IDS[r.name]?.includes(location.id),
                );
                if (region) onRegionSelect(region.name);
              }}
            />
          );
        })}

        {visibleMarkers.map((marker) => (
          <g key={marker.id} className="pointer-events-none">
            <circle
              cx={marker.x}
              cy={marker.y}
              r={14}
              fill="rgba(212, 175, 55, 0.25)"
              className="animate-pulse"
            />
            <circle cx={marker.x} cy={marker.y} r={6} fill="#d4af37" />
            <circle cx={marker.x} cy={marker.y} r={3} fill="#f5e6a8" />
          </g>
        ))}
      </svg>
    </div>
  );
}
