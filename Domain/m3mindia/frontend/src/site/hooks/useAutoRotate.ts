"use client";

import { useEffect } from "react";

/**
 * Advances a carousel index on an interval. Resets the timer when deps change.
 */
export function useAutoRotate(
  length: number,
  advance: () => void,
  intervalMs = 4500,
  enabled = true
) {
  useEffect(() => {
    if (!enabled || length <= 1) return;
    const id = window.setInterval(advance, intervalMs);
    return () => window.clearInterval(id);
  }, [length, advance, intervalMs, enabled]);
}
