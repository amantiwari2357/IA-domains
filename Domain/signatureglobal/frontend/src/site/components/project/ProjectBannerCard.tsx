import React from "react";

function renderProjectTitle(title: string) {
  if (!title) return null;
  const words = title.trim().split(/\s+/).filter(Boolean);

  if (words.length === 3) {
    return (
      <>
        <span className="block">{words[0]} {words[1]}</span>
        <span className="block">{words[2]}</span>
      </>
    );
  }
  if (words.length >= 4) {
    const mid = Math.ceil(words.length / 2);
    return (
      <>
        <span className="block">{words.slice(0, mid).join(" ")}</span>
        <span className="block">{words.slice(mid).join(" ")}</span>
      </>
    );
  }
  return <span className="block">{title}</span>;
}

export default function ProjectBannerCard({
  project,
  displayTitle,
}: {
  project: any;
  displayTitle: string;
}) {
  const developerName = project.developer || "SIGNATURE GLOBAL";
  const locationText = project.location
    ? `${project.location}, ${project.city || "Gurugram"}`
    : project.city || "Gurugram";

  return (
    <div className="absolute bottom-6 sm:bottom-8 lg:bottom-10 left-4 sm:left-8 lg:left-14 z-20">
      <div
        className="banner-content-card px-5 py-4 sm:px-6 sm:py-5 md:px-7 md:py-5 rounded-lg w-fit max-w-[92vw] sm:max-w-xl md:max-w-2xl shadow-2xl animate-fadeIn"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.22)",
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.35)",
        }}
      >
        {/* Subtitle: SIGNATURE GLOBAL */}
        <p className="sub-title text-white text-xs sm:text-sm md:text-[0.95rem] font-semibold tracking-wider uppercase mb-1 sm:mb-1.5 opacity-95">
          {developerName}
        </p>

        {/* Title: 2 Rows if long (e.g. TONINO LAMBORGHINI / RESIDENCES), 1 Row if short */}
        <h1 className="title text-xl sm:text-2xl md:text-[2rem] font-semibold uppercase leading-[1.18] text-[#acd58c] mb-1.5 sm:mb-2">
          {renderProjectTitle(displayTitle)}
        </h1>

        {/* Location */}
        {locationText && (
          <p className="text-white text-xs sm:text-sm font-medium leading-normal mb-1.5 sm:mb-2 opacity-90">
            {locationText}
          </p>
        )}

        {/* Price Row */}
        {project.priceRange && (
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-white/80 text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold">
              Starting
            </span>
            <span className="text-white text-sm sm:text-base font-extrabold tracking-wide">
              {project.priceRange}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
