import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

export default function ProjectLocation({
  project,
  embedMapUrl,
  fallbackQuery,
}: {
  project: any;
  embedMapUrl: string;
  fallbackQuery: string;
}) {
  return (
    <section className="bg-[#fbfcfa] py-6 sm:py-8 lg:py-10 border-y border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#23753b] tracking-tight uppercase">
            {project.locationAdvantagesTitle || "Location Advantages"}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed">
            {project.locationAdvantagesSubtitle || `Strategic connectivity and prime corridor highlights for ${project.name}.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Interactive Google Map (50%) */}
          <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <div className="relative w-full h-full">
              {embedMapUrl ? (
                <iframe
                  src={embedMapUrl}
                  title={`${project.name} Google Map Location`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-gray-500">
                  <span className="text-3xl mb-2">🗺️</span>
                  <p className="font-semibold text-sm text-gray-700">{project.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{project.location}, {project.city}</p>
                </div>
              )}
            </div>
          </div>
          {/* Right Column: Location Advantages (50% Bullet Points) */}
          <div className="flex flex-col h-full bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-7 justify-between">
            <div>
               <ul className="space-y-3">
                {(project.locationAdvantages || []).map((bullet: string, idx: number) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#f8faf8] border border-gray-100 hover:border-[#23753b]/30 transition-colors"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#23753b] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
