"use client";

import { useState } from "react";

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface Props {
  items: TocItem[];
}

export default function BlogTableOfContents({ items }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  if (!items || items.length === 0) return null;

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 100;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="rounded-2xl border border-white/10 bg-[#17091B]/80 backdrop-blur p-4 text-white">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <span className="text-[#D4AF37]">📑</span>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] font-sans">
            Table of Contents
          </h3>
          <span className="text-[10px] text-white/50 bg-white/10 px-1.5 py-0.5 rounded">
            {items.length}
          </span>
        </div>
        <svg
          className={`w-4 h-4 text-[#D4AF37] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <ul className="mt-3 pt-3 border-t border-white/10 space-y-2 text-xs">
          {items.map((item, idx) => (
            <li
              key={item.id}
              style={{ paddingLeft: item.level === 3 ? "1rem" : "0" }}
            >
              <button
                onClick={() => scrollToHeading(item.id)}
                className="text-left text-white/70 hover:text-[#D4AF37] hover:underline transition-colors flex items-start gap-2"
              >
                <span className="text-white/40 text-[10px] mt-0.5">{idx + 1}.</span>
                <span>{item.text}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
