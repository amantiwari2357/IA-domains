import React from "react";
import type { BlogTable } from "@/site/lib/blog";

interface ComparisonTableProps {
  table: BlogTable;
  title?: string;
}

export default function ComparisonTable({ table, title }: ComparisonTableProps) {
  if (!table || !table.headers || table.headers.length === 0) return null;

  return (
    <div className="my-6">
      {title ? (
        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-[#0e8340] rounded-full inline-block" />
          {title}
        </h3>
      ) : null}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-xs">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#f4f8f4] border-b border-[#0e8340]/20">
              {table.headers.map((header, idx) => (
                <th
                  key={`${header}-${idx}`}
                  className="text-left px-4 sm:px-5 py-3.5 font-bold text-[#0e2617] text-xs sm:text-sm tracking-wide"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {(table.rows || []).map((row, rIdx) => (
              <tr
                key={`row-${rIdx}`}
                className="hover:bg-gray-50/70 transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={`cell-${rIdx}-${cIdx}`}
                    className="px-4 sm:px-5 py-3 text-gray-700 text-xs sm:text-sm leading-relaxed"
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
