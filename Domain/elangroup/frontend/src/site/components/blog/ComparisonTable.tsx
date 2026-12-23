import React from "react";
import type { BlogTable } from "@/site/lib/blog";

interface ComparisonTableProps {
  table: BlogTable;
  title?: string;
}

export default function ComparisonTable({ table, title }: ComparisonTableProps) {
  if (!table || !table.headers || table.headers.length === 0) return null;

  return (
    <div className="my-8">
      {title ? (
        <h3 className="text-lg sm:text-xl font-serif text-[#D4AF37] mb-3.5 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-[#D4AF37] rounded-full inline-block" />
          {title}
        </h3>
      ) : null}
      <div className="overflow-x-auto rounded-2xl border border-[#D4AF37]/25 bg-black/40 backdrop-blur-md shadow-xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#D4AF37]/10 border-b border-[#D4AF37]/20">
              {table.headers.map((header, idx) => (
                <th
                  key={`${header}-${idx}`}
                  className="text-left px-4 sm:px-5 py-3.5 font-serif font-medium text-[#D4AF37] text-xs sm:text-sm tracking-wide"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {(table.rows || []).map((row, rIdx) => (
              <tr
                key={`row-${rIdx}`}
                className="hover:bg-white/[0.04] transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={`cell-${rIdx}-${cIdx}`}
                    className="px-4 sm:px-5 py-3 text-white/80 text-xs sm:text-sm leading-relaxed"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
