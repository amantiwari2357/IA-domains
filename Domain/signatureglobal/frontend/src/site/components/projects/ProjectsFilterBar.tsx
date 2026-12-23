"use client";

interface ProjectsFilterBarProps {
  cityFilter: string;
  setCityFilter: (val: string) => void;
  localityFilter: string;
  setLocalityFilter: (val: string) => void;
  sectorFilter: string;
  setSectorFilter: (val: string) => void;
  typologyFilter: string;
  setTypologyFilter: (val: string) => void;
  possessionFilter: string;
  setPossessionFilter: (val: string) => void;
  cities: string[];
  localities: string[];
  sectors: string[];
  typologies: string[];
  possessions: string[];
  onReset: () => void;
}

export default function ProjectsFilterBar({
  cityFilter,
  setCityFilter,
  localityFilter,
  setLocalityFilter,
  sectorFilter,
  setSectorFilter,
  typologyFilter,
  setTypologyFilter,
  possessionFilter,
  setPossessionFilter,
  cities,
  localities,
  sectors,
  typologies,
  possessions,
  onReset,
}: ProjectsFilterBarProps) {
  return (
    <div className="filter-container w-full mb-6 sm:mb-8">
      <div className="filter-group grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-stretch border border-[#47a448] bg-white rounded-xl lg:rounded-md shadow-[0px_4px_16px_rgba(0,0,0,0.08)] overflow-hidden">
        {/* 1. CITY */}
        <div className="relative group border-b sm:border-b-0 border-r border-[#47a448]/30">
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className={`w-full h-11 sm:h-12 pl-3 sm:pl-4 pr-7 sm:pr-8 bg-transparent text-xs sm:text-[13px] font-semibold tracking-wider uppercase appearance-none focus:outline-none cursor-pointer transition-colors hover:bg-gray-50/80 relative z-10 ${
              cityFilter !== "all" ? "text-[#1c6b34] font-bold" : "text-gray-800"
            }`}
          >
            <option value="all">CITY</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] transition-transform duration-300 group-hover:rotate-180 z-0">
            ▼
          </span>
        </div>

        {/* 2. LOCALITY */}
        <div className="relative group border-b sm:border-b-0 border-r border-[#47a448]/30">
          <select
            value={localityFilter}
            onChange={(e) => setLocalityFilter(e.target.value)}
            className={`w-full h-11 sm:h-12 pl-3 sm:pl-4 pr-7 sm:pr-8 bg-transparent text-xs sm:text-[13px] font-semibold tracking-wider uppercase appearance-none focus:outline-none cursor-pointer transition-colors hover:bg-gray-50/80 relative z-10 ${
              localityFilter !== "all" ? "text-[#1c6b34] font-bold" : "text-gray-800"
            }`}
          >
            <option value="all">LOCALITY</option>
            {localities.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] transition-transform duration-300 group-hover:rotate-180 z-0">
            ▼
          </span>
        </div>

        {/* 3. SECTOR */}
        <div className="relative group border-b lg:border-b-0 border-r border-[#47a448]/30">
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className={`w-full h-11 sm:h-12 pl-3 sm:pl-4 pr-7 sm:pr-8 bg-transparent text-xs sm:text-[13px] font-semibold tracking-wider uppercase appearance-none focus:outline-none cursor-pointer transition-colors hover:bg-gray-50/80 relative z-10 ${
              sectorFilter !== "all" ? "text-[#1c6b34] font-bold" : "text-gray-800"
            }`}
          >
            <option value="all">SECTOR</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] transition-transform duration-300 group-hover:rotate-180 z-0">
            ▼
          </span>
        </div>

        {/* 4. TYPOLOGY */}
        <div className="relative group border-b sm:border-b lg:border-b-0 border-r border-[#47a448]/30">
          <select
            value={typologyFilter}
            onChange={(e) => setTypologyFilter(e.target.value)}
            className={`w-full h-11 sm:h-12 pl-3 sm:pl-4 pr-7 sm:pr-8 bg-transparent text-xs sm:text-[13px] font-semibold tracking-wider uppercase appearance-none focus:outline-none cursor-pointer transition-colors hover:bg-gray-50/80 relative z-10 ${
              typologyFilter !== "all" ? "text-[#1c6b34] font-bold" : "text-gray-800"
            }`}
          >
            <option value="all">TYPOLOGY</option>
            {typologies.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] transition-transform duration-300 group-hover:rotate-180 z-0">
            ▼
          </span>
        </div>

        {/* 5. POSSESSION */}
        <div className="relative group border-b sm:border-b lg:border-b-0 border-r border-[#47a448]/30">
          <select
            value={possessionFilter}
            onChange={(e) => setPossessionFilter(e.target.value)}
            className={`w-full h-11 sm:h-12 pl-3 sm:pl-4 pr-7 sm:pr-8 bg-transparent text-xs sm:text-[13px] font-semibold tracking-wider uppercase appearance-none focus:outline-none cursor-pointer transition-colors hover:bg-gray-50/80 relative z-10 ${
              possessionFilter !== "all" ? "text-[#1c6b34] font-bold" : "text-gray-800"
            }`}
          >
            <option value="all">POSSESSION</option>
            {possessions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] transition-transform duration-300 group-hover:rotate-180 z-0">
            ▼
          </span>
        </div>

        {/* 6. RESET BUTTON */}
        <div className="col-span-2 sm:col-span-1 p-2 sm:p-2.5 lg:p-0 flex items-center justify-center bg-white lg:bg-transparent">
          <button
            type="button"
            onClick={onReset}
            className="w-full h-10 sm:h-11 lg:h-full lg:min-h-12 px-6 rounded-lg lg:rounded-none bg-[#23753b] hover:bg-[#1b5e2f] active:bg-[#155729] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm lg:shadow-none"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>RESET</span>
          </button>
        </div>
      </div>
    </div>
  );
}
