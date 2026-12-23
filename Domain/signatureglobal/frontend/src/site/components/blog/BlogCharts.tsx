import React from "react";
import type { BlogChart } from "@/site/lib/blog";

const SG_COLORS = ["#0e8340", "#D4AF37", "#0284C7", "#0e2617", "#EF5C2B", "#7C3AED"];

function maxValue(values: number[]) {
  return Math.max(1, ...values.map((n) => Number(n) || 0));
}

function polar(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function pieSlice(cx: number, cy: number, r: number, start: number, end: number) {
  const a = polar(cx, cy, r, end);
  const b = polar(cx, cy, r, start);
  const large = end - start > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${b.x} ${b.y} A ${r} ${r} 0 ${large} 1 ${a.x} ${a.y} Z`;
}

function BarChart({ labels, values }: { labels: string[]; values: number[] }) {
  const top = maxValue(values);
  return (
    <div className="flex items-end gap-3 h-44 pt-4 px-2">
      {labels.map((label, i) => {
        const height = Math.round(((Number(values[i]) || 0) / top) * 100);
        return (
          <div
            key={`${label}-${i}`}
            className="flex-1 min-w-0 flex flex-col items-center gap-1.5 h-full justify-end group"
          >
            <span className="text-[11px] font-bold text-[#0e8340] group-hover:scale-110 transition-transform">
              {values[i]}
            </span>
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-[#0e8340] to-[#15803d] group-hover:from-[#15803d] group-hover:to-[#22c55e] transition-all shadow-xs"
              style={{ height: `${Math.max(height, 5)}%` }}
            />
            <span className="text-[10.5px] font-medium text-gray-600 truncate w-full text-center mt-1">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function LineChart({ labels, values }: { labels: string[]; values: number[] }) {
  const top = maxValue(values);
  const w = 340;
  const h = 150;
  const pad = 20;
  const points = values.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / Math.max(values.length - 1, 1);
    const y = h - pad - ((Number(v) || 0) / top) * (h - pad * 2);
    return `${x},${y}`;
  });

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-44 overflow-visible">
      {/* Grid line */}
      <line
        x1={pad}
        y1={h - pad}
        x2={w - pad}
        y2={h - pad}
        stroke="#E5E7EB"
        strokeWidth="1"
      />
      <polyline
        fill="none"
        stroke="#0e8340"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
      {values.map((v, i) => {
        const [x, y] = points[i].split(",").map(Number);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="4.5" fill="#FFFFFF" stroke="#0e8340" strokeWidth="2.5" />
            <text
              x={x}
              y={y - 8}
              textAnchor="middle"
              fontSize="10"
              fontWeight="bold"
              fill="#0e8340"
            >
              {v}
            </text>
          </g>
        );
      })}
      {labels.map((label, i) => {
        const [x] = points[i].split(",").map(Number);
        return (
          <text
            key={label}
            x={x}
            y={h - 4}
            textAnchor="middle"
            fontSize="9.5"
            fill="#6B7280"
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}

function PieChart({ labels, values }: { labels: string[]; values: number[] }) {
  const total = values.reduce((sum, n) => sum + (Number(n) || 0), 0) || 1;
  let cursor = 0;
  const slices = values.map((v, i) => {
    const start = cursor;
    cursor += ((Number(v) || 0) / total) * 360;
    return {
      start,
      end: cursor,
      color: SG_COLORS[i % SG_COLORS.length],
      label: labels[i],
      value: v,
      pct: Math.round(((Number(v) || 0) / total) * 100),
    };
  });

  return (
    <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
      <svg viewBox="0 0 160 160" className="w-40 h-40 shrink-0 drop-shadow-xs">
        {slices.map((slice, i) => (
          <path
            key={i}
            d={pieSlice(80, 80, 70, slice.start, slice.end === slice.start ? slice.start + 1 : slice.end)}
            fill={slice.color}
            className="hover:opacity-90 transition-opacity cursor-pointer"
          />
        ))}
      </svg>
      <ul className="space-y-2 text-xs text-gray-700 w-full sm:w-auto">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center justify-between sm:justify-start gap-3">
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full shrink-0"
                style={{ background: slice.color }}
              />
              <span className="font-medium text-gray-800">{slice.label}</span>
            </span>
            <span className="font-bold text-[#0e2617]">{slice.value} ({slice.pct}%)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BlogCharts({ charts }: { charts?: BlogChart[] }) {
  if (!charts?.length) return null;

  return (
    <div className="my-8 space-y-6">
      {charts.map((chart, index) => (
        <figure
          key={`${chart.title}-${index}`}
          className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-xs"
        >
          <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
            <figcaption className="text-sm sm:text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0e8340]" />
              {chart.title}
            </figcaption>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
              {chart.type} Chart
            </span>
          </div>

          <div className="pt-2">
            {chart.type === "bar" && (
              <BarChart labels={chart.labels || []} values={chart.values || []} />
            )}
            {chart.type === "line" && (
              <LineChart labels={chart.labels || []} values={chart.values || []} />
            )}
            {chart.type === "pie" && (
              <PieChart labels={chart.labels || []} values={chart.values || []} />
            )}
          </div>
        </figure>
      ))}
    </div>
  );
}
