"use client";

type ProjectLocationProps = {
  location: string;
  mapCoords: { lat: number; lng: number };
  /** Prefer project-specific Google embed URL when available */
  mapEmbedUrl?: string;
  className?: string;
};

/** Google Maps iframe from lat/lng (works without API key) */
export function buildGoogleMapsEmbed(lat: number, lng: number, zoom = 15) {
  return `https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&hl=en&output=embed`;
}

export function buildGoogleMapsLink(lat: number, lng: number, label?: string) {
  const query = label?.trim()
    ? `${label} @${lat},${lng}`
    : `${lat},${lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function ProjectLocation({
  location,
  mapCoords,
  mapEmbedUrl,
  className = "",
}: ProjectLocationProps) {
  const mapSrc =
    mapEmbedUrl ?? buildGoogleMapsEmbed(mapCoords.lat, mapCoords.lng);
  const googleMapsUrl = buildGoogleMapsLink(
    mapCoords.lat,
    mapCoords.lng,
    location
  );

  return (
    <div className={className}>
      <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium mb-3 lg:mb-4">
        Location
      </h3>
      <p className="text-white/55 text-sm mb-6 lg:mb-8 flex items-start gap-2">
        <svg
          className="w-4 h-4 mt-0.5 shrink-0 text-gold-light"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        </svg>
        {location}
      </p>

      <div className="relative aspect-square rounded-xl overflow-hidden bg-[#0d0d12] border border-white/10">
        <iframe
          title={`Map showing ${location}`}
          src={mapSrc}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-4 text-gold-light text-sm font-medium hover:text-gold transition-colors"
      >
        Open in Google Maps
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5M10.5 13.5L21 3m0 0h-5.25M21 3v5.25"
          />
        </svg>
      </a>
    </div>
  );
}
