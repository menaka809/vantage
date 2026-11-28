"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { ProjectVisual } from "./visuals";
import TransitionLink from "./TransitionLink";
import { useCursor } from "./Cursor";
import { FINE_POINTER_MOTION, useMediaQuery } from "@/lib/useMediaQuery";

export default function WorkGallery() {
  const { setVariant, setLabel } = useCursor();
  // Row under the pointer or holding keyboard focus.
  const [active, setActive] = useState<number | null>(null);
  const [pointer, setPointer] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const followPointer = useMediaQuery(FINE_POINTER_MOTION);

  // Cursor-following preview card (mouse users, motion allowed).
  useEffect(() => {
    if (!followPointer) return;
    const pos = { x: -9999, y: -9999 };
    const cur = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);
    let raf = 0;
    const loop = () => {
      cur.x += (pos.x - cur.x) * 0.12;
      cur.y += (pos.y - cur.y) * 0.12;
      if (previewRef.current)
        previewRef.current.style.transform = `translate3d(${cur.x}px,${cur.y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [followPointer]);

  const enter = (i: number) => {
    setActive(i);
    setPointer(true);
    setVariant("view");
    setLabel("View case");
  };
  const leave = () => {
    setActive(null);
    setPointer(false);
    setVariant("default");
    setLabel("");
  };
  const current = active !== null ? PROJECTS[active] : null;
  const showPreview = followPointer && pointer && current !== null;

  return (
    <section id="work" aria-labelledby="work-heading" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        {/* The rows are numbered 01–04, so the heading needs no count. */}
        <div className="mb-8 border-b border-border pb-6">
          <h2 id="work-heading" className="font-display text-sm uppercase tracking-widest text-muted">
            Selected work
          </h2>
        </div>

        <ul onMouseLeave={leave}>
          {PROJECTS.map((p, i) => {
            const dim = active !== null && active !== i;
            return (
              <li key={p.slug}>
                <TransitionLink
                  href={`/work/${p.slug}`}
                  aria-label={`${p.name}, ${p.category}, ${p.year}: read the case study`}
                  onMouseEnter={() => enter(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={leave}
                  className="group flex w-full items-center justify-between gap-6 border-b border-border py-6 text-left transition-opacity duration-500 focus-visible:outline-offset-[-2px] md:py-9"
                  style={{ opacity: dim ? 0.4 : 1 }}
                >
                  <span className="flex items-baseline gap-3 sm:gap-4 md:gap-8">
                    <span aria-hidden className="font-display text-xs text-muted sm:text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-5xl font-medium tracking-tight text-offwhite transition duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent group-focus-visible:translate-x-2 group-focus-visible:text-accent sm:text-6xl md:text-8xl">
                      {p.name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-5 md:gap-14">
                    <span className="hidden text-right sm:block">
                      <span className="block text-[11px] uppercase tracking-widest text-muted transition-colors duration-500 group-hover:text-offwhite">
                        {p.category}
                      </span>
                      <span className="mt-1 block font-display text-sm tabular-nums text-muted">
                        {p.year}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-offwhite transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-bg group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-bg md:h-12 md:w-12"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45 group-focus-visible:rotate-45 md:h-5 md:w-5" />
                    </span>
                  </span>
                </TransitionLink>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Cursor-following preview: the project's own artwork */}
      {followPointer && (
        <div
          ref={previewRef}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[26vw] max-w-[380px] overflow-hidden rounded-lg shadow-2xl lg:block"
          style={{
            opacity: showPreview ? 1 : 0,
            scale: showPreview ? "1" : "0.8",
            transition: "opacity 0.4s ease, scale 0.4s ease",
          }}
        >
          {PROJECTS.map((p) => (
            <div
              key={p.slug}
              // Hidden previews keep their markup (instant swap) but not their motion.
              className={`absolute inset-0 transition-opacity duration-300 ${
                showPreview && current?.slug === p.slug
                  ? ""
                  : "[&_.v-anim]:[animation-play-state:paused]"
              }`}
              style={{ opacity: current?.slug === p.slug ? 1 : 0 }}
            >
              <ProjectVisual project={p} variant="preview" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
