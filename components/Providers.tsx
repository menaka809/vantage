"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
import SmoothScroll from "./SmoothScroll";
import CursorProvider from "./Cursor";

// framer-motion's animation features arrive in their own chunk once the
// browser is idle after load; components use the lightweight `m.*` elements.
// Nothing on first paint needs them (the hero is CSS); until they land,
// `m` elements simply render in their final state.
// Whichever comes first: the browser going idle, or the visitor's first tap,
// click or key press (so a menu opened straight away still animates in).
const whenIdle = () =>
  new Promise<void>((resolve) => {
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const done = () => {
      events.forEach((e) => window.removeEventListener(e, done, true));
      resolve();
    };
    events.forEach((e) => window.addEventListener(e, done, { capture: true, once: true, passive: true }));
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(done, { timeout: 2000 });
    } else {
      window.setTimeout(done, 800);
    }
  });
const loadFeatures = () =>
  whenIdle()
    .then(() => import("./motionFeatures"))
    .then((mod) => mod.default);

/**
 * Client-side providers. MotionConfig makes every framer-motion animation
 * honour the OS "reduce motion" setting: transforms are skipped and only
 * opacity/colour changes remain.
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <CursorProvider>{children}</CursorProvider>
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  );
}
