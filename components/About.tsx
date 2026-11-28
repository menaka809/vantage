"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { useCursor } from "./Cursor";
import { useDialog } from "./useDialog";
import { PROJECTS } from "@/lib/projects";

type Member = {
  name: string;
  role: string;
  location: string;
  img: string;
  bio: string;
  specialties: string[];
  projects: string[];
};

// Card and dialog share one srcset, so opening a profile reuses the image
// the card already loaded instead of fetching a new size.
const PORTRAIT_SIZES = "(min-width: 768px) 40vw, 100vw";

const TEAM: Member[] = [
  {
    name: "Mara Voss",
    role: "Creative Director",
    location: "London",
    img: "https://i.pravatar.cc/720?img=47",
    bio: "Fifteen years directing brand and film work for names you already know. Mara sets the creative bar for every project — and refuses to lower it.",
    specialties: ["Art Direction", "Brand Strategy", "Film"],
    projects: ["Halo", "Orbit"],
  },
  {
    name: "Kofi Mensah",
    role: "Motion Lead",
    location: "Berlin",
    img: "https://i.pravatar.cc/720?img=12",
    bio: "Animator turned director. Kofi builds the systems that make our motion feel weighted, physical, and impossible to look away from.",
    specialties: ["3D & Motion", "Sound Design", "Direction"],
    projects: ["Drift", "Nova"],
  },
  {
    name: "Lena Ortiz",
    role: "Interactive Director",
    location: "London",
    img: "https://i.pravatar.cc/720?img=45",
    bio: "Lena bridges design and engineering, prototyping the reactive, physical interfaces the studio has become known for.",
    specialties: ["WebGL", "Interaction", "Prototyping"],
    projects: ["Nova", "Halo"],
  },
  {
    name: "Ivo Novak",
    role: "Design Technologist",
    location: "Berlin",
    img: "https://i.pravatar.cc/720?img=33",
    bio: "The one who ships. Ivo turns wild creative directions into performant, production-grade builds without dropping a frame.",
    specialties: ["Front-end", "Performance", "Shaders"],
    projects: ["Drift", "Orbit"],
  },
];

export default function About() {
  const { setVariant, setLabel } = useCursor();
  const [open, setOpen] = useState<Member | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const close = () => setOpen(null);
  useDialog({
    open: open !== null,
    onClose: close,
    containers: [dialogRef],
    initialFocus: closeRef,
  });

  const enter = () => {
    setVariant("view");
    setLabel("Profile");
  };
  const leave = () => {
    setVariant("default");
    setLabel("");
  };
  const hoverLink = {
    onMouseEnter: () => setVariant("link"),
    onMouseLeave: () => setVariant("default"),
  };

  return (
    <section
      aria-labelledby="people-heading"
      className="px-6 py-20 sm:py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-col gap-4 border-b border-border pb-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="people-heading"
            className="font-display text-sm uppercase tracking-widest text-muted"
          >
            The people
          </h2>
          <p className="max-w-xs text-sm text-muted sm:text-right">
            A small, senior team of directors, animators, and engineers.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-6">
          {TEAM.map((m) => (
            <li key={m.name}>
              <button
                type="button"
                data-team-member
                onMouseEnter={enter}
                onMouseLeave={leave}
                onClick={() => {
                  leave();
                  setOpen(m);
                }}
                aria-haspopup="dialog"
                className="group block w-full rounded-lg text-left"
              >
                <span className="relative block aspect-[3/4] overflow-hidden rounded-lg bg-surface">
                  <Image
                    src={m.img}
                    alt=""
                    fill
                    sizes={PORTRAIT_SIZES}
                    className="object-cover grayscale transition-all duration-700 ease-out will-change-transform group-hover:grayscale-0 group-hover:[transform:scale(1.08)_skewY(-1.2deg)] group-focus-visible:grayscale-0"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-accent opacity-0 mix-blend-color transition-opacity duration-500 group-hover:opacity-25" />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <span className="font-display text-2xl font-semibold leading-none text-offwhite md:text-3xl">
                      {m.name.split(" ")[0]}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 -translate-x-1 translate-y-1 text-accent opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </span>
                </span>
                <span className="mt-3 flex flex-col gap-0.5 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
                  <span className="text-sm text-offwhite">{m.name}</span>
                  <span className="hidden text-xs text-muted sm:block">
                    {m.role}
                  </span>
                </span>
                <span className="sr-only">, open profile</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Profile dialog */}
      <AnimatePresence>
        {open && (
          <m.div
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            data-lenis-prevent
            className="fixed inset-0 z-[85] flex items-center justify-center bg-bg/85 p-4 backdrop-blur-md sm:p-6"
          >
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 24 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-xl border border-border bg-surface md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden"
            >
              <div className="relative min-h-[220px] overflow-hidden md:min-h-[420px]">
                <Image
                  src={open.img}
                  alt={`Portrait of ${open.name}`}
                  fill
                  sizes={PORTRAIT_SIZES}
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent" />
              </div>

              <div className="flex flex-col justify-center p-8 md:overflow-y-auto md:p-10">
                <p className="text-xs uppercase tracking-widest text-accent">
                  {open.role} · {open.location}
                </p>
                <h3
                  id={titleId}
                  className="mt-3 font-display text-4xl font-semibold tracking-tight text-offwhite md:text-5xl"
                >
                  {open.name}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  {open.bio}
                </p>

                <div className="mt-7">
                  <p className="mb-3 text-xs uppercase tracking-widest text-muted">
                    Specialties
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {open.specialties.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border px-3 py-1.5 text-xs text-offwhite"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-border pt-6">
                  <p className="mb-2 text-xs uppercase tracking-widest text-muted">
                    Selected work
                  </p>
                  <ul className="flex flex-wrap gap-x-6">
                    {open.projects.map((name) => {
                      const p = PROJECTS.find((x) => x.name === name);
                      if (!p) return null;
                      return (
                        <li key={p.slug}>
                          <Link
                            href={`/work/${p.slug}`}
                            onClick={close}
                            {...hoverLink}
                            className="group/link inline-flex min-h-11 items-center gap-1.5 font-display text-2xl font-medium text-offwhite transition-colors hover:text-accent"
                          >
                            {p.name}
                            <ArrowUpRight
                              aria-hidden
                              className="h-4 w-4 text-accent transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={close}
                {...hoverLink}
                aria-label="Close profile"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg/60 text-offwhite backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
