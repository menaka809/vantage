"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { useCursorHover } from "./Cursor";
import TransitionLink from "./TransitionLink";

const WORD = "VANTAGE";
const SLIDE_MS = 5000;

/* -------------------------------------------------------------------- reel */

/**
 * "Now showing": the case-study artwork, one project at a time. Slides are
 * rendered on the server and passed in, so no drawing code ships here.
 * Auto-advances (paused on hover, focus, hidden tab or reduced motion);
 * the tabs below pick a project directly.
 */
function Reel({ slides }: { slides: ReactNode[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the first slide is in the initial HTML; the rest mount once the
  // browser is idle, keeping them off the first paint and hydration.
  const [allMounted, setAllMounted] = useState(false);
  const cursor = useCursorHover("view", "View case");
  const capCursor = useCursorHover("link");
  const auto = !reduced && !paused;

  useEffect(() => {
    const mount = () => setAllMounted(true);
    // Safari has no requestIdleCallback; fall back to a short timeout.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(mount, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(mount, 1200);
    return () => window.clearTimeout(id);
  }, []);

  // Restarts on every slide change, so a manual pick gets a full slide's time.
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % PROJECTS.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [auto, index]);

  const p = PROJECTS[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
      className="w-full"
    >
      <TransitionLink
        href={`/work/${p.slug}`}
        aria-label={`${p.name}, ${p.category}: read the case study`}
        {...cursor}
        className="group relative block aspect-[16/10] overflow-hidden rounded-lg bg-surface shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] focus-visible:outline-offset-4"
      >
        {slides.map((slide, i) => (i === index || allMounted) && (
          <div
            key={PROJECTS[i].slug}
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === index ? "opacity-100" : "opacity-0 [&_.v-anim]:[animation-play-state:paused]"
            }`}
          >
            <div className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]">
              {slide}
            </div>
          </div>
        ))}
      </TransitionLink>

      {/* One caption (also the link for touch users) + slim progress bars */}
      <div className="mt-3 flex items-center justify-between gap-6">
        <TransitionLink
          href={`/work/${p.slug}`}
          tabIndex={-1}
          aria-hidden
          {...capCursor}
          className="group/cap inline-flex min-h-11 min-w-0 items-center gap-2 text-sm"
        >
          <span className="font-display text-xs tabular-nums text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 truncate text-offwhite transition-colors group-hover/cap:text-accent">
            {p.name}
            <span className="hidden text-muted sm:inline"> · {p.category}</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent transition-transform group-hover/cap:-translate-y-0.5 group-hover/cap:translate-x-0.5" />
        </TransitionLink>

        <div role="group" aria-label="Choose a case study" className="flex shrink-0 items-center">
          {PROJECTS.map((proj, i) => {
            const active = i === index;
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={active}
                aria-label={`Show ${proj.name}`}
                // 44px tap area around a slim bar.
                className="group/tab flex h-11 w-11 items-center justify-center"
              >
                <span
                  className={`relative block h-0.5 w-8 overflow-hidden rounded-full transition-colors ${
                    active ? "bg-border" : "bg-border group-hover/tab:bg-muted"
                  }`}
                >
                  {active && (
                    <span
                      key={`${index}-${auto}`}
                      className={`absolute inset-0 block bg-accent ${auto ? "reel-progress" : ""}`}
                      style={{ "--reel": `${SLIDE_MS}ms` } as CSSProperties}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- hero */

export default function KineticHero({ slides }: { slides: ReactNode[] }) {
  const reduced = useReducedMotion();
  const cta = useCursorHover("link");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  // Cursor-reactive distortion: letters near the pointer push away + scale up.
  useEffect(() => {
    if (reduced || window.matchMedia("(pointer: coarse)").matches) return;

    const bases: { x: number; y: number }[] = [];
    const cur = lettersRef.current.map(() => ({ x: 0, y: 0, s: 1 }));

    const measure = () => {
      const h = headingRef.current;
      if (!h) return;
      const hr = h.getBoundingClientRect();
      lettersRef.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        bases[i] = { x: r.left - hr.left + r.width / 2, y: r.top - hr.top + r.height / 2 };
      });
    };
    // After the entrance has settled (and the font has swapped).
    const settle = window.setTimeout(measure, 1700);
    window.addEventListener("resize", measure);

    let mx = -9999;
    let my = -9999;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const R = 220;
    const loop = () => {
      const h = headingRef.current;
      if (h && bases.length) {
        const rect = h.getBoundingClientRect();
        // Skip work while the wordmark is off screen.
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          lettersRef.current.forEach((el, i) => {
            const base = bases[i];
            if (!el || !base) return;
            const dx = mx - (rect.left + base.x);
            const dy = my - (rect.top + base.y);
            const f = Math.max(0, 1 - Math.hypot(dx, dy) / R);
            const c = cur[i];
            c.x += (-dx * f * 0.35 - c.x) * 0.18;
            c.y += (-dy * f * 0.35 - c.y) * 0.18;
            c.s += (1 + f * 0.42 - c.s) * 0.18;
            el.style.transform = `translate(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px) scale(${c.s.toFixed(3)})`;
          });
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("resize", measure);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden px-6 pt-20 md:px-10 md:pt-28"
      // One soft glow behind the reel, fully faded before the section ends.
      style={{
        background: "radial-gradient(50% 45% at 80% 32%, rgba(255,77,46,0.09), transparent 75%)",
      }}
    >
      {/* Statement + reel: stacked below 1024px, side by side above. */}
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 content-center gap-10 py-10 md:gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-12">
        <div
          style={{ "--rd": "0.55s" } as CSSProperties}
          className="rise-in min-w-0 lg:col-span-6"
        >
          <p className="text-xs uppercase tracking-widest text-muted">
            Motion &amp; interactive studio · Est. 2019
          </p>
          <p className="mt-6 max-w-xl font-display text-[2.6rem] font-medium leading-[1.02] tracking-tight text-offwhite sm:text-5xl lg:text-6xl xl:text-7xl">
            We make brands <span className="text-accent">move</span>.
          </p>
          {/* On phones the studio section below says this; keep the fold for the work. */}
          <p className="mt-5 hidden max-w-md text-base leading-relaxed text-muted sm:block md:text-lg">
            Motion systems, launch films, interactive sites and identities for
            brands that want to be felt, not just seen.
          </p>
          {/* One clear next step; the reel beside it already leads to the work. */}
          <div className="mt-7 sm:mt-8">
            <Link
              href="/contact"
              {...cta}
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-offwhite px-6 text-sm font-medium uppercase tracking-widest text-bg transition-colors hover:bg-accent"
            >
              Start a project
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div
          style={{ "--rd": "0.75s" } as CSSProperties}
          className="rise-in min-w-0 md:max-w-[500px] lg:col-span-5 lg:col-start-8 lg:max-w-none"
        >
          <Reel slides={slides} />
        </div>
      </div>

      {/*
        Wordmark on the fold, sized to exactly the content column (its edges
        line up with the text above at every width). 5.14em is VANTAGE's width.
      */}
      <h1
        ref={headingRef}
        aria-label="Vantage"
        className="relative mx-auto w-full max-w-[1500px] font-display font-semibold leading-[0.8] tracking-[-0.045em] text-offwhite"
      >
        <span
          aria-hidden
          className="flex justify-between whitespace-nowrap text-[min(calc((100vw-48px)/5.14),292px)] leading-[0.8] md:text-[min(calc((100vw-80px)/5.14),292px)]"
        >
          {WORD.split("").map((ch, i) => (
            <span
              key={i}
              className="mask-letter"
              style={{ "--md": `${(0.15 + i * 0.06 + 1.1).toFixed(2)}s` } as CSSProperties}
            >
              <span
                className="mask-rise"
                style={{ "--kd": `${(0.15 + i * 0.06).toFixed(2)}s` } as CSSProperties}
              >
                <span
                  ref={(el) => {
                    lettersRef.current[i] = el;
                  }}
                  className="kinetic-letter"
                >
                  {ch}
                </span>
              </span>
            </span>
          ))}
        </span>
      </h1>
    </section>
  );
}
