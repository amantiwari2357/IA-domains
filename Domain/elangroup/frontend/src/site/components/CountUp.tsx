"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

function parseStatValue(value: string): {
  target: number;
  prefix: string;
  trailing: string;
  useGrouping: boolean;
} {
  const match = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, prefix: "", trailing: value, useGrouping: false };
  const rawNumber = match[2] ?? "0";
  return {
    prefix: match[1] ?? "",
    target: Number(rawNumber.replace(/,/g, "")),
    trailing: match[3] ?? "",
    useGrouping: rawNumber.includes(","),
  };
}

export function CountUpValue({
  value,
  suffix,
  active,
  className = "font-serif text-4xl lg:text-5xl text-gold-light font-medium",
  suffixClassName = "font-serif text-2xl text-gold-light/80",
  numberStyle,
  align = "center",
}: {
  value: string;
  suffix?: string;
  active: boolean;
  className?: string;
  suffixClassName?: string;
  numberStyle?: CSSProperties;
  align?: "center" | "start";
}) {
  const { target, prefix, trailing, useGrouping } = parseStatValue(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(target);
      return;
    }

    const duration = 1600;
    const start = performance.now();
    let frame = 0;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  const formatted = useGrouping
    ? display.toLocaleString("en-IN")
    : String(display);

  return (
    <div
      className={`flex items-baseline gap-1 mb-2 ${
        align === "start" ? "justify-center lg:justify-start" : "justify-center"
      }`}
    >
      <span className={`${className} tabular-nums`} style={numberStyle}>
        {prefix}
        {formatted}
        {trailing}
      </span>
      {suffix && (
        <span className={suffixClassName} style={numberStyle}>
          {suffix}
        </span>
      )}
    </div>
  );
}

export function useCountUpOnView<T extends HTMLElement = HTMLElement>(
  threshold = 0.35
) {
  const ref = useRef<T | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, active };
}
