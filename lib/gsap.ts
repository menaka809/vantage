"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import this module lazily (`await import("@/lib/gsap")`) so GSAP stays off
// the critical path: only the pieces that animate with it pay for it.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
