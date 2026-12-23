"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from "../icons";

export interface RuntimeContactCardsProps {
  variant?: "editorial-cards" | "corporate-cards";
}

export function RuntimeContactCards({
  variant = "editorial-cards",
}: RuntimeContactCardsProps) {
  const { domain, dispatchAction } = useDomainRuntime();
  const isEditorial = variant === "editorial-cards";

  const phone = (domain.contact?.phone as string) || "+91 99999 00000";
  const email = (domain.contact?.email as string) || `advisory@${domain.slug || "domain"}.com`;

  const offices = [
    {
      title: "Global Headquarters",
      address: "DLF CyberCity, Tower 10B, 14th Floor, DLF Phase II, Gurugram, Haryana 122002",
      type: "Registered Corporate Office",
    },
    {
      title: "Client Experience & Sales Gallery",
      address: "Golf Course Road, Sector 54, Gurugram, Haryana 122011",
      type: "Flagship Experience Center",
    },
    {
      title: "Regional Advisory Lounge",
      address: "Connaught Place, Barakhamba Road, New Delhi 110001",
      type: "Central Delhi Advisory Desk",
    },
  ];

  return (
    <section className={`py-20 px-6 lg:px-16 ${isEditorial ? "bg-[#0a0310]" : "bg-[#070b14]"} text-white border-b border-white/10`}>
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Direct Lines Card */}
          <div className={`p-8 rounded-3xl border transition space-y-4 ${
            isEditorial ? "bg-[#14081c] border-white/15" : "bg-[#0c1424] border-white/15"
          }`}>
            <div className={`size-12 rounded-2xl flex items-center justify-center ${
              isEditorial ? "bg-[#c9a227]/20 text-[#c9a227]" : "bg-blue-600/20 text-blue-400"
            }`}>
              <PhoneIcon className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Direct Advisory Phone</h3>
            <p className="text-xs text-white/60">Connect with an authorized developer representative.</p>
            <a
              href={`tel:${phone}`}
              className={`text-lg font-bold block ${isEditorial ? "text-[#c9a227]" : "text-blue-400"}`}
            >
              {phone}
            </a>
            <span className="text-[11px] text-white/50 block">Available 9:00 AM – 8:00 PM (Daily)</span>
          </div>

          {/* Email Card */}
          <div className={`p-8 rounded-3xl border transition space-y-4 ${
            isEditorial ? "bg-[#14081c] border-white/15" : "bg-[#0c1424] border-white/15"
          }`}>
            <div className={`size-12 rounded-2xl flex items-center justify-center ${
              isEditorial ? "bg-[#c9a227]/20 text-[#c9a227]" : "bg-blue-600/20 text-blue-400"
            }`}>
              <MailIcon className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Official Correspondence</h3>
            <p className="text-xs text-white/60">Direct your investor queries and documentation requests.</p>
            <a
              href={`mailto:${email}`}
              className={`text-sm font-semibold block ${isEditorial ? "text-[#c9a227]" : "text-blue-400"}`}
            >
              {email}
            </a>
            <span className="text-[11px] text-white/50 block">Typical response time: under 2 hours</span>
          </div>

          {/* Visit Booking Card */}
          <div className={`p-8 rounded-3xl border transition space-y-4 ${
            isEditorial ? "bg-[#14081c] border-white/15" : "bg-[#0c1424] border-white/15"
          }`}>
            <div className={`size-12 rounded-2xl flex items-center justify-center ${
              isEditorial ? "bg-[#c9a227]/20 text-[#c9a227]" : "bg-blue-600/20 text-blue-400"
            }`}>
              <ClockIcon className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Private Appointments</h3>
            <p className="text-xs text-white/60">Schedule a dedicated tour with chauffeured site visits.</p>
            <button
              onClick={() => dispatchAction({ type: "open-inquiry" })}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                isEditorial
                  ? "bg-[#c9a227] text-black hover:opacity-90"
                  : "bg-blue-600 hover:bg-blue-500 text-white"
              }`}
            >
              Book Time Slot
            </button>
            <span className="text-[11px] text-white/50 block">By prior appointment only</span>
          </div>
        </div>

        {/* Office Locations Directory */}
        <div className="space-y-6 pt-4">
          <div className="space-y-1">
            <span className={`text-[10px] uppercase font-bold tracking-widest ${
              isEditorial ? "text-[#c9a227]" : "text-blue-400"
            }`}>
              Presence
            </span>
            <h3 className="text-2xl font-light text-white">Office Locations & Experience Centers</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-white/10 bg-white/5 space-y-2 hover:border-white/20 transition"
              >
                <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-white/50">
                  <MapPinIcon className="size-3.5 text-[var(--theme-accent,#c9a227)]" />
                  <span>{office.type}</span>
                </div>
                <h4 className="text-base font-semibold text-white">{office.title}</h4>
                <p className="text-xs text-white/70 leading-relaxed font-sans">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
