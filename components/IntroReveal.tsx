"use client";

import { Fragment, useEffect } from "react";
import { inView, stagger, useAnimate, useReducedMotion } from "framer-motion";

const TEXT =
  "We turn brands into experiences people can feel — through motion, interaction, and relentless craft.";
const ACCENT = new Set(["motion,", "interaction,", "craft."]);
const SEEN_KEY = "vantage:intro-seen";

/**
 * The studio statement. It's rendered fully visible (server HTML, no JS,
 * reduced motion). On the client, the word-by-word rise plays once per
 * session, and only if the section is still below the fold, so text that's
 * already on screen is never hidden.
 */
export default function IntroReveal() {
  const [scope, animate] = useAnimate<HTMLHeadingElement>();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = scope.current;
    if (!el || reduced) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Storage blocked: just play it.
    }
    if (seen || el.getBoundingClientRect().top < window.innerHeight) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    animate(words, { y: "115%" }, { duration: 0 });
    const stop = inView(
      el,
      () => {
        animate(
          words,
          { y: "0%" },
          { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: stagger(0.05) }
        );
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
      },
      { margin: "0px 0px -12% 0px" }
    );
    return () => {
      stop();
      // Never leave words parked out of view if we unmount mid-way.
      words.forEach((w) => (w.style.transform = ""));
    };
  }, [animate, reduced, scope]);

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="px-6 py-24 sm:py-32 md:px-10 md:py-52"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-8 text-xs uppercase tracking-widest text-muted sm:mb-10">
          The studio
        </p>
        <h2
          ref={scope}
          id="studio-heading"
          aria-label={TEXT}
          className="font-display text-3xl font-medium leading-[1.15] tracking-tight text-offwhite sm:text-5xl md:text-7xl"
        >
          {TEXT.split(" ").map((w, i) => (
            // The space sits between the masks, so it survives and lines can
            // break there.
            <Fragment key={i}>
              <span aria-hidden className="inline-block overflow-hidden pb-[0.08em]">
                <span
                  data-word
                  className={`inline-block ${ACCENT.has(w) ? "text-accent" : ""}`}
                >
                  {w}
                </span>
              </span>{" "}
            </Fragment>
          ))}
        </h2>
      </div>
    </section>
  );
}
