"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";
import { siteContact } from "@/site/lib/site-contact";

// Pure deterministic number formatter (prevents locale-dependent SSR hydration mismatch)
function formatNumber(num: number): string {
  if (num == null || isNaN(num)) return "0";
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Currency Conversion Rates (Approximate INR base benchmark for NRI convenience)
const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar", rate: 86.8, flag: "🇺🇸" },
  { code: "AED", symbol: "AED", name: "UAE Dirham", rate: 23.6, flag: "🇦🇪" },
  { code: "GBP", symbol: "£", name: "British Pound", rate: 110.2, flag: "🇬🇧" },
  { code: "EUR", symbol: "€", name: "Euro", rate: 92.4, flag: "🇪🇺" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar", rate: 64.5, flag: "🇸🇬" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar", rate: 61.8, flag: "🇨🇦" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar", rate: 55.4, flag: "🇦🇺" },
  { code: "SAR", symbol: "SAR", name: "Saudi Riyal", rate: 23.1, flag: "🇸🇦" },
];

const CURATED_PROJECTS = [
  {
    title: "Signature Global Titanium SPR",
    location: "Sector 71, Southern Peripheral Road, Gurugram",
    price: "From ₹3.85 Cr*",
    type: "Ultra-Luxury 3.5 & 4.5 BHK",
    image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-titanium-spr-sector-71/main/signature%20global%20titanium%20spr%20master%20plan5-f9ba51e0.webp",
    features: [
      "Direct SPR Connectivity",
      "Triple-Height Sky Lounges",
      "IGBC Gold Pre-Certified",
      "Expansive 40-Storey Towers",
    ],
    nriHighlights: "High rental yields favored by multinational executives at Cyber City 2 & SPR.",
    slug: "signature-global-titanium-spr-sector-71",
  },
  {
    title: "Signature Global De-Luxe DXP",
    location: "Sector 37D, Dwarka Expressway, Gurugram",
    price: "From ₹2.95 Cr*",
    type: "Premium 3 & 4 BHK High-Rise Residences",
    image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-de-luxe-dxp/main/de%20duxe%20dxp%20signature%20global%20%281%29-2d46f9ae.webp",
    features: [
      "Zero KM from Dwarka Expressway",
      "Club 37D Luxury Clubhouse",
      "Double Glazed Façade",
      "Multi-tier 24x7 Security",
    ],
    nriHighlights: "Rapid 15-min direct corridor to IGI Airport (T3) — ideal for frequent international flyers.",
    slug: "signature-global-de-luxe-dxp",
  },
  {
    title: "Signature Global Daxin Vistas",
    location: "Sohna - South Gurugram",
    price: "From ₹1.45 Cr*",
    type: "Luxury Low-Rise Floors with Private Terraces",
    image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-daxin-vistas/main/Signature%20Global%20Daxin%20Vistas%20%281%29-c18735c7.webp",
    features: [
      "Aravalli Hills Panoramic Vistas",
      "Independent Luxury Living",
      "Gated Community with Clubhouse",
      "Direct Sohna Elevated Corridor",
    ],
    nriHighlights: "Low entry point with exceptional capital appreciation horizon for second-home retreat.",
    slug: "signature-global-daxin-vistas",
  },
  {
    title: "Signature Global Sarvam",
    location: "Sector 37D, Gurugram",
    price: "From ₹2.25 Cr*",
    type: "Modern Residential High-Rise",
    image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-sarvam-sector-37d-gurugram/main/signature%20global%20savram%20master%20plan6-b614f484.webp",
    features: [
      "Green Building Design",
      "Curated Wellness Amenities",
      "Metro Link Vicinity",
      "Dedicated Children Play Oasis",
    ],
    nriHighlights: "Stable rental income from corporate hubs in Manesar and Gurugram.",
    slug: "signature-global-sarvam-sector-37d-gurugram",
  },
];

const FAQS = [
  {
    question: "Can an NRI / OCI legally purchase real estate in India without RBI approval?",
    answer:
      "Yes. Under the Foreign Exchange Management Act (FEMA) and Reserve Bank of India (RBI) general permission, Non-Resident Indians (NRIs) and Overseas Citizens of India (OCIs) are fully permitted to purchase any number of residential and commercial properties in India without requiring any special approval from the RBI. Agricultural land, farmhouses, and plantation properties are not eligible.",
  },
  {
    question: "How can I buy and register a property without physically traveling to India?",
    answer:
      "Signature Global offers a 100% remote digital ownership workflow. You can select your inventory via 3D virtual tour, reserve the unit with digital KYC, and execute legal documentation (including the Builder Buyer Agreement and Property Registration) by executing a Special Power of Attorney (PoA) in favor of a family member, trusted representative, or appointed legal attorney. The PoA can be attested at your nearest Indian Embassy or Consulate abroad.",
  },
  {
    question: "Can I repatriate the sale proceeds and rental income abroad?",
    answer:
      "Yes. If the property was purchased using foreign exchange through normal banking channels (NRE/FCNR account or foreign remittance), the original capital invested (up to the amount remitted) is fully repatriable without restrictions. Capital appreciation and rental returns can be freely repatriated up to USD 1 Million per financial year under FEMA regulations through an NRO account with standard Form 15CA/15CB documentation certified by a Chartered Accountant.",
  },
  {
    question: "What is the difference between purchasing through NRE and NRO accounts?",
    answer:
      "An NRE (Non-Resident External) account is funded with foreign currency and funds are fully repatriable to your overseas account. An NRO (Non-Resident Ordinary) account manages your Indian-origin earnings (such as rental income, dividends, and pensions). Property token payments and construction installments can be executed seamlessly from either account or via inward telegraphic wire transfer (SWIFT) directly into the builder's RERA escrow account.",
  },
  {
    question: "Are home loans available in India for Non-Resident Indians?",
    answer:
      "Yes. Leading Indian banks including HDFC, SBI, ICICI, and Axis Bank offer pre-approved home loan facilities for NRIs up to 75% to 80% of the property value, with loan tenures ranging up to 20-30 years. Loan disbursements and monthly EMIs can be comfortably serviced directly through your NRE/NRO account or foreign remittance.",
  },
  {
    question: "How does the Double Tax Avoidance Agreement (DTAA) benefit NRI investors?",
    answer:
      "India has signed DTAA treaties with over 85 countries including the USA, UAE, UK, Singapore, Canada, and Australia. Under DTAA, you can claim a foreign tax credit in your country of residence for any tax deducted or paid in India on capital gains or rental yields, ensuring you do not pay double taxes on the same income.",
  },
  {
    question: "What tax deduction at source (TDS) applies when purchasing or selling property?",
    answer:
      "When buying a new unit from Signature Global, payments follow standard RERA tax regulations. When subsequently selling a property as an NRI, Long-Term Capital Gains (LTCG) tax is deducted at source. However, you can obtain a Lower or Nil Tax Deduction Certificate from the Indian Income Tax Department under Section 197 or reinvest capital gains under Section 54/54EC to legally minimize or exempt the tax liability.",
  },
];

export default function NriDeskPageClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0]);
  const [investmentInrCrores, setInvestmentInrCrores] = useState<number>(3.5); // ₹3.5 Cr default

  // Consultation Form State
  const { mutate, isPending, isError, reset } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);
  const [formName, setFormName] = useState("");
  const [formCountry, setFormCountry] = useState("United Arab Emirates (UAE)");
  const [formPhoneCode, setFormPhoneCode] = useState("+971");
  const [formPhoneNumber, setFormPhoneNumber] = useState("");
  const [formSlot, setFormSlot] = useState("Evening (IST 6 PM - 9 PM)");
  const [formBudget, setFormBudget] = useState("₹2.5 Cr - ₹5 Cr");
  const [formProject, setFormProject] = useState("Signature Global Titanium SPR");
  const [agree, setAgree] = useState(true);

  // Currency Calculations
  const calculatedForeignAmount = useMemo(() => {
    const inrValue = investmentInrCrores * 10000000;
    const foreign = inrValue / selectedCurrency.rate;
    return Math.round(foreign);
  }, [investmentInrCrores, selectedCurrency]);

  const estimatedAnnualRental = useMemo(() => {
    // 4.8% estimated gross yield in prime Gurugram transit corridors
    const inrRentYear = investmentInrCrores * 10000000 * 0.048;
    const monthlyInr = inrRentYear / 12;
    const monthlyForeign = monthlyInr / selectedCurrency.rate;
    return {
      monthlyInr: Math.round(monthlyInr),
      monthlyForeign: Math.round(monthlyForeign),
    };
  }, [investmentInrCrores, selectedCurrency]);

  const estimated3YearAppreciation = useMemo(() => {
    // 14% p.a. projected conservative corridor appreciation
    const total3YrInr = investmentInrCrores * Math.pow(1.14, 3);
    const gainInr = total3YrInr - investmentInrCrores;
    const gainForeign = (gainInr * 10000000) / selectedCurrency.rate;
    return {
      totalInr: total3YrInr.toFixed(2),
      gainInr: gainInr.toFixed(2),
      gainForeign: Math.round(gainForeign),
    };
  }, [investmentInrCrores, selectedCurrency]);

  function handleConsultationSubmit(e: FormEvent) {
    e.preventDefault();
    reset();

    const cleanName = formName.trim();
    const cleanPhone = formPhoneNumber.replace(/\D/g, "");

    if (!cleanName || cleanPhone.length < 7) {
      return;
    }

    const fullInternationalPhone = `${formPhoneCode} ${cleanPhone}`;
    const budgetSummary = `NRI Desk: ${formCountry} | Slot: ${formSlot} | Budget: ${formBudget} | Project: ${formProject}`;

    mutate(
      {
        name: cleanName,
        phone: fullInternationalPhone,
        budget: budgetSummary,
        property_id: formProject,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
      }
    );
  }

  const rawPhone = (siteContact.phone || "+919999000000").replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${rawPhone}?text=${encodeURIComponent(
    "Hello Signature Global NRI Desk, I am an NRI interested in luxury residential investments in Gurugram. Please connect me with a senior relationship manager."
  )}`;

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-[#0f3868] selection:text-white">
      {/* 1. HERO SECTION - LUXURY WHITE & SAPPHIRE BLUE */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-[#eef5fc] via-[#f8fafc] to-white border-b border-slate-200/70">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-200/40 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-sky-100/60 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#1d4ed8] animate-ping" />
                <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#0f3868]">
                  Global Indian Investors Desk
                </span>
                <span className="text-[10px] bg-white text-[#1d4ed8] font-semibold border border-blue-200 px-2 py-0.5 rounded-full font-mono">
                  GCC • USA • UK • APAC
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-[#0a1e38] font-normal tracking-tight leading-[1.12]">
                Seamless Remote Real Estate Wealth in{" "}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#0f3868] via-[#1d4ed8] to-[#0284c7]">
                  India’s Capital Region
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
                Signature Global’s dedicated NRI Concierge empowers Non-Resident Indians across 40+ countries to acquire, manage, and monetize premier high-growth residential landmarks in Gurugram with 100% virtual execution, FEMA/RBI advisory, and dedicated leasing assistance.
              </p>

              {/* Trust Metrics Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-sm hover:border-blue-300 transition-colors">
                  <div className="text-xl sm:text-2xl font-bold text-[#0f3868] font-mono">4,500+</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">NRI Homes Delivered</div>
                </div>
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-sm hover:border-blue-300 transition-colors">
                  <div className="text-xl sm:text-2xl font-bold text-[#0f3868] font-mono">0 Travel</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Virtual KYC & PoA</div>
                </div>
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-sm hover:border-blue-300 transition-colors">
                  <div className="text-xl sm:text-2xl font-bold text-[#0f3868] font-mono">100%</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">RERA & Title Clear</div>
                </div>
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-sm hover:border-blue-300 transition-colors">
                  <div className="text-xl sm:text-2xl font-bold text-[#0f3868] font-mono">USD 1M</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Annual Repatriation</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="#consultation-form"
                  className="px-6 py-3.5 rounded-lg bg-[#0a2540] hover:bg-[#071a2e] text-white font-semibold text-xs tracking-wider uppercase transition-all duration-200 shadow-md shadow-blue-950/20 hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <span>Book NRI Consultation</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-xs tracking-wider uppercase transition-all duration-200 shadow-sm hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <svg className="w-4 h-4 fill-[#25D366]" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086.159.058 1.011.477 1.184.564.173.086.289.13.332.202.043.072.043.419-.101.824z" />
                  </svg>
                  <span>WhatsApp NRI Desk</span>
                </a>
              </div>
            </div>

            {/* Right Card: Quick Consultation Form */}
            <div id="consultation-form" className="lg:col-span-5">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,43,72,0.08)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/60 rounded-full blur-2xl pointer-events-none" />

                {submitted ? (
                  <div className="text-center py-10 px-2 animate-fadeIn space-y-4">
                    <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto text-[#0f3868]">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#0a1e38] tracking-tight">
                      Request Registered
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed max-w-xs mx-auto">
                      Thank you, <span className="text-[#0f3868] font-semibold">{formName}</span>. A senior NRI Portfolio Advisor will connect with you via WhatsApp & Call on{" "}
                      <span className="text-slate-900 font-mono font-medium">{formPhoneCode} {formPhoneNumber}</span> during your preferred slot:{" "}
                      <span className="text-slate-900 font-medium">{formSlot}</span>.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormPhoneNumber("");
                        }}
                        className="text-xs uppercase tracking-wider font-semibold text-[#0f3868] hover:underline"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleConsultationSubmit} className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-widest uppercase text-[#0f3868]">
                          NRI Private Desk
                        </span>
                        <span className="text-[10px] text-slate-500 bg-slate-100 font-medium px-2 py-0.5 rounded">
                          Response &lt; 2 hrs
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl font-normal text-[#0a1e38] mt-1.5">
                        Schedule NRI Advisory Call
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Direct connection with Signature Global International Concierge.
                      </p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Rajiv Malhotra"
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0f3868] focus:bg-white focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400 transition-all"
                      />
                    </div>

                    {/* Country of Residence + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Resident Country *
                        </label>
                        <select
                          value={formCountry}
                          onChange={(e) => {
                            setFormCountry(e.target.value);
                            if (e.target.value.includes("UAE")) setFormPhoneCode("+971");
                            else if (e.target.value.includes("USA")) setFormPhoneCode("+1");
                            else if (e.target.value.includes("UK")) setFormPhoneCode("+44");
                            else if (e.target.value.includes("Singapore")) setFormPhoneCode("+65");
                            else if (e.target.value.includes("Canada")) setFormPhoneCode("+1");
                            else if (e.target.value.includes("Australia")) setFormPhoneCode("+61");
                            else if (e.target.value.includes("Saudi")) setFormPhoneCode("+966");
                            else if (e.target.value.includes("Qatar")) setFormPhoneCode("+974");
                          }}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#0f3868] focus:bg-white focus:ring-2 focus:ring-blue-100"
                        >
                          <option value="United Arab Emirates (UAE)">🇦🇪 UAE (Dubai/Abu Dhabi)</option>
                          <option value="United States (USA)">🇺🇸 United States</option>
                          <option value="United Kingdom (UK)">🇬🇧 United Kingdom</option>
                          <option value="Singapore">🇸🇬 Singapore</option>
                          <option value="Canada">🇨🇦 Canada</option>
                          <option value="Australia">🇦🇺 Australia</option>
                          <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
                          <option value="Qatar">🇶🇦 Qatar</option>
                          <option value="Kuwait">🇰🇼 Kuwait</option>
                          <option value="Germany / Europe">🇪🇺 Germany / Europe</option>
                          <option value="Other Country">🌐 Other Country</option>
                        </select>
                      </div>

                      {/* Phone Code + Number */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          WhatsApp / Phone *
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={formPhoneCode}
                            onChange={(e) => setFormPhoneCode(e.target.value)}
                            className="w-16 bg-slate-50 border border-slate-300 rounded-lg px-2 py-2.5 text-xs text-center text-slate-900 font-mono focus:outline-none focus:border-[#0f3868]"
                          />
                          <input
                            type="tel"
                            required
                            value={formPhoneNumber}
                            onChange={(e) => setFormPhoneNumber(e.target.value)}
                            placeholder="50 123 4567"
                            className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 font-mono focus:outline-none focus:border-[#0f3868] focus:bg-white focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferred Slot & Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Preferred Call Time
                        </label>
                        <select
                          value={formSlot}
                          onChange={(e) => setFormSlot(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#0f3868]"
                        >
                          <option value="Morning (IST 10 AM - 1 PM)">Morning (10 AM - 1 PM IST)</option>
                          <option value="Afternoon (IST 2 PM - 5 PM)">Afternoon (2 PM - 5 PM IST)</option>
                          <option value="Evening (IST 6 PM - 9 PM)">Evening (6 PM - 9 PM IST)</option>
                          <option value="Weekend Saturday/Sunday">Weekend Video Call</option>
                          <option value="WhatsApp Chat First">WhatsApp Chat First</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Investment Horizon
                        </label>
                        <select
                          value={formBudget}
                          onChange={(e) => setFormBudget(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#0f3868]"
                        >
                          <option value="₹1.5 Cr - ₹2.5 Cr">₹1.5 Cr – ₹2.5 Cr</option>
                          <option value="₹2.5 Cr - ₹5 Cr">₹2.5 Cr – ₹5 Cr</option>
                          <option value="₹5 Cr - ₹10 Cr">₹5 Cr – ₹10 Cr</option>
                          <option value="₹10 Cr+ Luxury">₹10 Cr+ Ultra Luxury</option>
                        </select>
                      </div>
                    </div>

                    {/* Preferred Project */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Project of Interest
                      </label>
                      <select
                        value={formProject}
                        onChange={(e) => setFormProject(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#0f3868]"
                      >
                        <option value="Signature Global Titanium SPR">Signature Global Titanium SPR (Sector 71)</option>
                        <option value="Signature Global De-Luxe DXP">Signature Global De-Luxe DXP (Sector 37D, Dwarka Expy)</option>
                        <option value="Signature Global Daxin Vistas">Signature Global Daxin Vistas (Sohna)</option>
                        <option value="Signature Global Sarvam">Signature Global Sarvam (Sector 37D)</option>
                        <option value="All Gurugram Luxury Properties">Suggest Best Gurugram ROI Options</option>
                      </select>
                    </div>

                    {/* Agreement Checkbox */}
                    <div className="flex items-start gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="nri-agree"
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                        className="mt-1 h-3.5 w-3.5 rounded border-slate-300 text-[#0f3868] focus:ring-0"
                      />
                      <label htmlFor="nri-agree" className="text-[11px] text-slate-600 leading-snug">
                        I agree to receive personalized NRI project brochures, FEMA guidelines, and virtual tour invites via WhatsApp/Email.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isPending || !agree}
                      className="w-full py-3.5 rounded-lg bg-[#0a2540] hover:bg-[#071a2e] text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isPending ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Connecting NRI Desk...</span>
                        </>
                      ) : (
                        <>
                          <span>Request Priority NRI Callback</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </>
                      )}
                    </button>

                    {isError && (
                      <p className="text-xs text-red-500 text-center">
                        Unable to connect. Please message directly on WhatsApp: {siteContact.phone}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE MULTI-CURRENCY INVESTMENT & YIELD ESTIMATOR */}
      <section className="py-20 bg-gradient-to-b from-white via-[#f0f6ff] to-[#f8fafc] border-b border-slate-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-[0.2em] text-[#0f3868] uppercase bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200/60">
              Global Financial Calculator
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#0a1e38] font-normal mt-3">
              Currency Valuation & Appreciation Estimator
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Calculate the foreign currency required to acquire premier Gurugram assets and estimate your projected annual rental yields and 3-year capital gains.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Controls */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-2">
                    Select Your Overseas Currency
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                    {CURRENCIES.map((curr) => {
                      const isSelected = selectedCurrency.code === curr.code;
                      return (
                        <button
                          key={curr.code}
                          type="button"
                          onClick={() => setSelectedCurrency(curr)}
                          className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#0a2540] border-[#0a2540] text-white shadow-md shadow-blue-950/20"
                              : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50/60 hover:border-blue-300"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-semibold">
                            <span>{curr.flag}</span>
                            <span>{curr.code}</span>
                          </div>
                          <div
                            className={`text-[10px] mt-0.5 truncate ${
                              isSelected ? "text-blue-200" : "text-slate-500"
                            }`}
                          >
                            {curr.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Investment Range Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold tracking-wider uppercase text-slate-700">
                      Target Investment Amount (INR)
                    </label>
                    <span className="text-lg font-bold text-[#0f3868] font-mono">
                      ₹ {investmentInrCrores.toFixed(2)} Crores
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1.5"
                    max="15.0"
                    step="0.25"
                    value={investmentInrCrores}
                    onChange={(e) => setInvestmentInrCrores(parseFloat(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0f3868]"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
                    <span>₹1.50 Cr</span>
                    <span>₹5.00 Cr</span>
                    <span>₹10.00 Cr</span>
                    <span>₹15.00 Cr</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 space-y-1">
                  <div className="flex items-center gap-2 text-[#0f3868] font-semibold">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Currency Benchmark Note</span>
                  </div>
                  <p>
                    Reference rate: 1 {selectedCurrency.code} ≈ ₹{selectedCurrency.rate} INR. Payments can be directly transferred via SWIFT/wire into the project RERA Escrow account without exchange conversion penalty.
                  </p>
                </div>
              </div>

              {/* Right Results Display: Deep Midnight Sapphire Luxury Card */}
              <div className="lg:col-span-6 bg-gradient-to-br from-[#0a1e38] via-[#0f2d52] to-[#071526] border border-blue-900/60 rounded-2xl p-6 sm:p-8 space-y-6 text-white shadow-2xl">
                <div>
                  <span className="text-xs uppercase tracking-widest text-blue-300 font-bold">
                    Equivalent Outlay In Your Currency
                  </span>
                  <div
                    suppressHydrationWarning
                    className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-mono mt-1"
                  >
                    {selectedCurrency.symbol} {formatNumber(calculatedForeignAmount)}
                  </div>
                  <p className="text-xs text-blue-200/70 mt-1 font-mono">
                    Based on ₹{investmentInrCrores} Cr INR total acquisition cost
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                    <div className="text-xs text-blue-200/80 uppercase font-semibold">
                      Est. Monthly Rental Return
                    </div>
                    <div
                      suppressHydrationWarning
                      className="text-xl font-bold text-sky-300 font-mono mt-1"
                    >
                      {selectedCurrency.symbol} {formatNumber(estimatedAnnualRental.monthlyForeign)}{" "}
                      <span className="text-xs text-blue-200 font-sans">/ month</span>
                    </div>
                    <div
                      suppressHydrationWarning
                      className="text-[11px] text-blue-200/60 mt-1 font-mono"
                    >
                      (₹{formatNumber(estimatedAnnualRental.monthlyInr)} INR/mo at ~4.8% yield)
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                    <div className="text-xs text-blue-200/80 uppercase font-semibold">
                      Est. 3-Year Capital Gain
                    </div>
                    <div
                      suppressHydrationWarning
                      className="text-xl font-bold text-emerald-300 font-mono mt-1"
                    >
                      +{selectedCurrency.symbol} {formatNumber(estimated3YearAppreciation.gainForeign)}
                    </div>
                    <div
                      suppressHydrationWarning
                      className="text-[11px] text-blue-200/60 mt-1 font-mono"
                    >
                      (+₹{estimated3YearAppreciation.gainInr} Cr upside @ ~14% CAGR)
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#consultation-form"
                    className="block text-center w-full py-3.5 rounded-lg bg-white text-[#0a1e38] hover:bg-slate-100 font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-lg cursor-pointer"
                  >
                    Lock-In This Inventory Valuation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR-STEP REMOTE OWNERSHIP PROCESS */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#0f3868] uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              100% Virtual Workflow
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#0a1e38] font-normal mt-3">
              How NRIs Invest Seamlessly From Anywhere In The World
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Zero physical presence required. Our senior relationship managers handle every step from virtual tours to registration and rental leasing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Curated 3D Virtual Tour",
                desc: "Live video walk-through, drone construction feeds, view analysis, and unit floor plans guided by your dedicated Relationship Manager.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                ),
              },
              {
                step: "02",
                title: "Digital KYC & Unit Reservation",
                desc: "Upload passport and PAN securely. Transfer booking token directly from your overseas or NRE account into the project’s designated RERA Escrow account.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                ),
              },
              {
                step: "03",
                title: "BBA Execution & Legal PoA",
                desc: "Execution of Builder Buyer Agreement through Embassy-attested Power of Attorney or digital e-signing under complete FEMA compliance.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                ),
              },
              {
                step: "04",
                title: "Handover & Leasing Management",
                desc: "Signature Global’s asset management partners assist with snagging inspections, tenant screening, and monthly rental remittance directly into your account.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 hover:border-blue-400 hover:bg-white hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-black text-[#0f3868] font-mono">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-[#0f3868] flex items-center justify-center group-hover:bg-[#0a2540] group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {item.icon}
                      </svg>
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#0a1e38] mb-2 group-hover:text-[#1d4ed8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CURATED NRI FLAGSHIP DEVELOPMENTS */}
      <section className="py-20 bg-[#f8fafc] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#0f3868] uppercase bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200">
                High-Appreciation Corridors
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#0a1e38] font-normal mt-3">
                Curated Developments Preferred by Global Indians
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0f3868] hover:text-blue-800"
            >
              <span>Explore All Projects</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {CURATED_PROJECTS.map((proj) => (
              <div
                key={proj.title}
                className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-black/20" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-md text-[#0a2540] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md border border-slate-200">
                      {proj.type}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-white/90 mt-1 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{proj.location}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-white/70 uppercase">Starting At</div>
                      <div className="text-lg font-bold text-sky-300 font-mono">
                        {proj.price}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="bg-blue-50/70 border border-blue-200/70 rounded-lg p-3 text-xs text-slate-800">
                      <span className="text-[#0f3868] font-semibold">NRI Advantage: </span>
                      {proj.nriHighlights}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                      {proj.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1d4ed8]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      href="/projects"
                      className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold tracking-wider uppercase transition-colors"
                    >
                      View Details
                    </Link>
                    <a
                      href="#consultation-form"
                      className="px-5 py-2.5 rounded-lg bg-[#0a2540] hover:bg-[#071a2e] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
                    >
                      Inquire NRI Allocation
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEGAL, FEMA & REGULATORY COMPLIANCE GUIDE */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#0f3868] uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Regulatory Confidence
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#0a1e38] font-normal mt-3">
              FEMA, Banking & Taxation Framework
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Clear regulatory facts on accounts, remittance, repatriation, and taxation for global investors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Box 1 */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#0f3868] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0a1e38]">NRE vs NRO Account Usage</h3>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span><strong>NRE Account:</strong> Funded via foreign currency. Principal investment is freely repatriable without limit.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span><strong>NRO Account:</strong> Manages rental income earned in India. Repatriable up to USD 1 Million per fiscal year.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span>Direct international SWIFT wire transfers accepted into project RERA accounts.</span>
                </li>
              </ul>
            </div>

            {/* Box 2 */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#0f3868] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0a1e38]">Power of Attorney (PoA)</h3>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span>Enables unit registration and legal signing without traveling to India.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span>Attested at your country’s Indian Embassy / Consulate or notarized & apostilled locally.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span>Our legal partners guide you through complete drafting and adjudication in Gurugram.</span>
                </li>
              </ul>
            </div>

            {/* Box 3 */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#0f3868] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0a1e38]">DTAA & Tax Optimization</h3>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span><strong>Zero Double Taxation:</strong> Offset taxes paid in India against local taxes in USA, UK, UAE, etc. under DTAA.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span>Section 54 capital gains rollover available on reinvestment in residential property.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1d4ed8] font-bold">✓</span>
                  <span>Home loan interest deductions available under Indian Income Tax Act.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NRI FAQS ACCORDION */}
      <section className="py-20 bg-[#f8fafc] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-[0.2em] text-[#0f3868] uppercase bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200">
              Frequently Asked Questions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#0a1e38] font-normal mt-3">
              NRI Real Estate Investment FAQs
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Have specific questions regarding legalities, funding, or registration? Find clear answers below.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`border rounded-xl transition-all ${
                    isOpen
                      ? "bg-white border-blue-300 shadow-md"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#0a1e38]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-[#0a2540] text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. GLOBAL CONCIERGE STRIP - LUXURY MIDNIGHT SAPPHIRE BLUE */}
      <section className="py-16 bg-gradient-to-r from-[#071629] via-[#0b2447] to-[#071629] relative overflow-hidden text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-xs font-bold tracking-[0.25em] text-blue-300 uppercase">
            Signature Global Private Client Group
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white max-w-2xl mx-auto font-normal">
            Ready to Explore Prime High-Yield Gurugram Residential Assets?
          </h2>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-xl mx-auto">
            Connect with our Senior NRI Advisory Team directly on WhatsApp or schedule an exclusive one-on-one virtual strategy session.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#consultation-form"
              className="px-7 py-3.5 rounded-lg bg-white text-[#0a1e38] hover:bg-slate-100 font-bold text-xs uppercase tracking-wider transition-all shadow-xl"
            >
              Request NRI Video Consultation
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#20b857] text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-xl"
            >
              <span>Instant WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
