export function MountainArtwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="1600" height="900" fill="currentColor" opacity=".15" />
      <circle cx="1240" cy="155" r="90" fill="var(--domain-gold, #C4A054)" opacity=".45" />
      <path
        d="M0 590 250 280l170 175 210-290 260 350 170-240 540 420v205H0Z"
        fill="var(--domain-forest, #1F3D30)"
        opacity=".65"
      />
      <path
        d="M0 680 310 430l140 130 250-270 240 330 220-210 480 350v140H0Z"
        fill="var(--domain-forest, #1F3D30)"
      />
      <g stroke="var(--domain-forest-fg, #F3EEE3)" strokeOpacity=".14">
        {Array.from({ length: 26 }).map((_, i) => (
          <path
            key={i}
            d={`M${i * 68} 900l45-240 45 240M${i * 68 + 15} 810h60M${i * 68 + 25} 760h40`}
          />
        ))}
      </g>
    </svg>
  );
}

export function FloorPlan({ type }: { type: string }) {
  const rooms = type === "3 BHK" ? 7 : 9;
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 800 560"
      aria-label={`${type} illustrative floor plan`}
    >
      <rect
        x="20"
        y="20"
        width="760"
        height="520"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      {Array.from({ length: rooms }).map((_, i) => {
        const cols = 3;
        const x = 35 + (i % cols) * 245;
        const y = 35 + Math.floor(i / cols) * 160;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="220"
              height="135"
              fill="var(--domain-surface, #ebe4d6)"
              stroke="var(--domain-border, rgba(31,61,48,0.18))"
            />
            <circle
              cx={x + 110}
              cy={y + 68}
              r="22"
              fill="none"
              stroke="var(--domain-gold, #C4A054)"
            />
            <text x={x + 12} y={y + 22} fontSize="11" fill="currentColor">
              ROOM {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function GalleryArtwork({ index }: { index: number }) {
  return (
    <svg
      className="h-full w-full bg-[var(--domain-forest,#1F3D30)]"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-label="Mountain landscape placeholder"
    >
      <rect width="1600" height="900" fill="var(--domain-forest, #1F3D30)" />
      <circle
        cx={index === 1 ? 400 : 1200}
        cy={index === 2 ? 280 : 200}
        r="95"
        fill="var(--domain-gold, #C4A054)"
        opacity=".8"
      />
      <path
        d="M0 610 300 270l190 230 260-370 260 450 190-250 400 340v230H0Z"
        fill="#3d4f44"
      />
      <path
        d="M0 710 320 460l220 160 250-280 260 340 250-190 300 220v190H0Z"
        fill="var(--domain-forest, #1F3D30)"
      />
      <g stroke="var(--domain-forest-fg, #F3EEE3)" strokeOpacity=".2">
        {Array.from({ length: 28 }).map((_, i) => (
          <path
            key={i}
            d={`M${i * 62} 900l35-210 35 210M${i * 62 + 12} 815h46M${i * 62 + 18} 775h34`}
          />
        ))}
      </g>
    </svg>
  );
}

export function MapArtwork() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--domain-surface,#ebe4d6)]">
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full"
        aria-label="Illustrative map of Mashobra"
      >
        <g fill="none" stroke="var(--domain-border, rgba(31,61,48,0.18))" strokeWidth="1">
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d={`M0 ${i * 52 + 10} Q 200 ${i % 2 ? i * 32 : i * 65} 400 ${i * 48 + 30} T800 ${i * 45}`}
            />
          ))}
        </g>
        <path
          d="M140 580C180 430 530 430 370 270S620 170 600 20"
          fill="none"
          stroke="var(--domain-primary, #1F3D30)"
          strokeWidth="8"
        />
        <circle cx="418" cy="305" r="13" fill="var(--domain-gold, #C4A054)" />
        <circle
          cx="418"
          cy="305"
          r="28"
          fill="none"
          stroke="var(--domain-gold, #C4A054)"
        />
        <text x="445" y="310" fontSize="20" fill="currentColor">
          The Edge · Mashobra
        </text>
      </svg>
      <span className="absolute bottom-5 left-5 text-[0.65rem] uppercase text-[var(--domain-muted)]">
        Illustrative location map
      </span>
    </div>
  );
}
