"use client";

import { useSyncExternalStore } from "react";

/**
 * Live media-query match. Renders `serverValue` on the server and during
 * hydration, then follows the query (including OS setting changes).
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

/** A real mouse or trackpad, without the "reduce motion" setting. */
export const FINE_POINTER_MOTION =
  "(pointer: fine) and (prefers-reduced-motion: no-preference)";

/** One-off check of the OS "reduce motion" setting (client only). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
