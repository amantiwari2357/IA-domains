"use client";

import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { EdgeButton } from "./EdgeButton";
import { EdgeSection } from "./EdgeSection";
import { useEnquire } from "./EnquireProvider";

type Row = { residence: string; area: string; price: string };

export default function EdgePricing() {
  const { enquire } = useEnquire();
  const { body } = useDomainContent("pricing");
  const kicker = asString(body?.kicker, siteData.pricing.kicker);
  const title = asString(body?.title, siteData.pricing.title);
  const note = asString(body?.note, siteData.pricing.note);
  const rows = asItems<Row>(
    body,
    siteData.pricing.rows.map((r) => ({ ...r })),
  );

  return (
    <EdgeSection id="pricing" dark title={title}>
      <div className="relative">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto border border-[var(--domain-forest-fg,#F3EEE3)]/25">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead className="bg-[var(--domain-forest-fg,#F3EEE3)]/10 text-[0.65rem] uppercase text-[var(--domain-forest-fg,#F3EEE3)]/65">
              <tr>
                <th className="p-5">Residence</th>
                <th className="p-5">Area</th>
                <th className="p-5">Starting price</th>
                <th className="p-5">Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.residence}
                  className="border-t border-[var(--domain-forest-fg,#F3EEE3)]/25"
                >
                  <td className="p-5 font-display text-2xl">{row.residence}</td>
                  <td className="p-5 text-base">{row.area}</td>
                  <td className="p-5 text-lg font-semibold text-[var(--domain-gold,#C4A054)]">
                    {row.price}
                  </td>
                  <td className="p-5">
                    <EdgeButton
                      variant="outline"
                      className="text-[var(--domain-forest-fg,#F3EEE3)] btn-17-animation"
                      onClick={() => enquire(`${row.residence} payment plan`)}
                    >
                      <span className="text-container">
                        <span className="text">Payment plan</span>
                      </span>
                    </EdgeButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden space-y-3">
          {rows.map((row) => (
            <div
              key={row.residence}
              className="border border-[var(--domain-forest-fg,#F3EEE3)]/25 rounded-lg p-3 bg-[var(--domain-forest-fg,#F3EEE3)]/5"
            >
              <div className="mb-2">
                <h3 className="font-display text-lg">{row.residence}</h3>
              </div>
              <div className="space-y-1.5 mb-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-[var(--domain-forest-fg,#F3EEE3)]/65 uppercase">Area</span>
                  <span className="text-xs">{row.area}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-[var(--domain-forest-fg,#F3EEE3)]/65 uppercase">Starting price</span>
                  <span className="text-sm font-semibold text-[var(--domain-gold,#C4A054)]">
                    {row.price}
                  </span>
                </div>
              </div>
              <EdgeButton
                variant="outline"
                className="w-full text-[var(--domain-forest-fg,#F3EEE3)] btn-17-animation text-xs py-2"
                onClick={() => enquire(`${row.residence} payment plan`)}
              >
                <span className="text-container">
                  <span className="text">Payment plan</span>
                </span>
              </EdgeButton>
            </div>
          ))}
        </div>
      </div>
    </EdgeSection>
  );
}
