"use client";

import { useEffect, useRef } from "react";
import { animate, inView, useReducedMotion } from "framer-motion";

/**
 * A metric that counts up when it scrolls into view. The server HTML holds
 * the final value (so it's always readable), screen readers only ever hear
 * the final value, and values with more than one number (e.g. "3m 40s")
 * simply appear.
 */
export default function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const nums = value.match(/\d+(?:\.\d+)?/g);
    if (!el || reduced || !nums || nums.length !== 1) return;
    const target = parseFloat(nums[0]);
    if (target === 0 || el.getBoundingClientRect().top < window.innerHeight) return;

    const [before, after] = value.split(nums[0]);
    const decimals = nums[0].includes(".") ? nums[0].split(".")[1].length : 0;
    const render = (n: number) => {
      el.textContent = `${before}${n.toFixed(decimals)}${after}`;
    };
    render(0);

    let controls: ReturnType<typeof animate> | undefined;
    const stop = inView(
      el,
      () => {
        controls = animate(0, target, {
          duration: 1.4,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: render,
        });
      },
      { margin: "0px 0px -10% 0px" }
    );
    return () => {
      stop();
      controls?.stop();
      el.textContent = value;
    };
  }, [value, reduced]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
