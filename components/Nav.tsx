"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, type Variants } from "framer-motion";
import Magnetic from "./Magnetic";
import { useCursorHover } from "./Cursor";
import { useLenis } from "./SmoothScroll";
import { useDialog } from "./useDialog";
import { PROJECTS } from "@/lib/projects";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Studio", href: "/#studio" },
  { label: "Contact", href: "/contact" },
];

const overlay: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.4, staggerChildren: 0.07, delayChildren: 0.1 },
  },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};
const item: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// No display class here: callers choose (the desktop links are hidden on phones).
const underline =
  "relative min-h-11 items-center text-sm text-offwhite after:absolute after:bottom-2 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-500 hover:after:w-full focus-visible:after:w-full aria-[current=page]:after:w-full";

export default function Nav() {
  const link = useCursorHover("link");
  const { onSectionLink } = useLenis();
  const pathname = usePathname();

  // The menu belongs to the route it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuOpen = openOn === pathname;
  const close = () => setOpenOn(null);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useDialog({ open: menuOpen, onClose: close, containers: [toggleRef, panelRef] });

  // Growing past the mobile breakpoint closes the menu.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpenOn(null);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Header state, per route (a new page starts at the top):
  // - top: transparent with the blend-difference look,
  // - hidden: slid away while scrolling down, so it never sits on content,
  // - solid: back on a blurred background as soon as you scroll up.
  const [bar, setBar] = useState<{ mode: "top" | "hidden" | "solid"; path: string }>({
    mode: "top",
    path: pathname,
  });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const mode = y < 80 ? "top" : y > last + 4 ? "hidden" : y < last - 4 ? "solid" : null;
      last = y;
      if (mode) setBar((b) => (b.mode === mode && b.path === pathname ? b : { mode, path: pathname }));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const mode = menuOpen ? "top" : bar.path === pathname ? bar.mode : "top";

  const current = (href: string) => (href === pathname ? "page" : undefined);

  return (
    <>
      <header
        // Keyboard users tabbing into a hidden bar bring it back.
        onFocus={() => mode === "hidden" && setBar({ mode: "solid", path: pathname })}
        className={`fixed inset-x-0 top-0 z-[80] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mode === "hidden" ? "-translate-y-full" : ""
        } ${
          mode === "solid"
            ? "bg-bg/85 backdrop-blur-md"
            : "mix-blend-difference"
        }`}
      >
      <div
        style={{ "--rd": "0.5s", "--ry": "-20px" } as CSSProperties}
        className="rise-in flex items-center justify-between px-6 py-3 md:px-10"
      >
        <Magnetic>
          <Link
            href="/"
            {...link}
            onClick={close}
            aria-label="Vantage, home"
            className="inline-flex min-h-11 items-center font-display text-xl font-semibold tracking-tight text-offwhite"
          >
            Vantage<span className="text-accent">.</span>
          </Link>
        </Magnetic>

        <nav aria-label="Main" className="flex items-center gap-8 md:gap-10">
          {LINKS.map((l) => {
            const a = (
              <Link
                key={l.href}
                href={l.href}
                onClick={onSectionLink(l.href)}
                aria-current={current(l.href)}
                {...link}
                className={`${underline} hidden md:inline-flex`}
              >
                {l.label}
              </Link>
            );
            return l.href === "/contact" ? <Magnetic key={l.href}>{a}</Magnetic> : a;
          })}

          {/* Mobile menu toggle: 44px hit area around two hairlines */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpenOn(menuOpen ? null : pathname)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2.5 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="relative flex h-5 w-7 flex-col justify-center gap-1.5">
              <span
                className={`block h-px w-full bg-offwhite transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-offwhite transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            variants={overlay}
            initial="hidden"
            animate="show"
            exit="exit"
            data-lenis-prevent
            className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto bg-bg px-6 pb-8 pt-24 md:hidden"
          >
            <nav aria-label="Menu" className="flex flex-col">
              <div className="overflow-hidden">
                <m.div variants={item}>
                  <Link
                    href="/#work"
                    onClick={onSectionLink("/#work", close)}
                    className="block py-1 font-display text-6xl font-semibold tracking-tight text-offwhite transition-colors active:text-accent"
                  >
                    Work
                  </Link>
                </m.div>
              </div>
              <m.ul
                variants={item}
                aria-label="Case studies"
                className="mb-4 mt-1 grid grid-cols-2 gap-x-4 border-l border-border pl-4"
              >
                {PROJECTS.map((p, i) => (
                  <li key={p.slug}>
                    <Link
                      href={`/work/${p.slug}`}
                      onClick={close}
                      aria-current={current(`/work/${p.slug}`)}
                      className="flex min-h-11 items-baseline gap-2 text-lg text-offwhite transition-colors active:text-accent aria-[current=page]:text-accent"
                    >
                      <span className="font-display text-xs text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </m.ul>
              {LINKS.slice(1).map((l) => (
                <div key={l.href} className="overflow-hidden">
                  <m.div variants={item}>
                    <Link
                      href={l.href}
                      onClick={onSectionLink(l.href, close)}
                      aria-current={current(l.href)}
                      className="block py-1 font-display text-6xl font-semibold tracking-tight text-offwhite transition-colors active:text-accent aria-[current=page]:text-accent"
                    >
                      {l.label}
                    </Link>
                  </m.div>
                </div>
              ))}
            </nav>

            <m.div
              variants={item}
              className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-5 text-sm text-muted"
            >
              <span>London · Berlin · Worldwide</span>
              <Link
                href="/privacy"
                onClick={close}
                className="inline-flex min-h-11 items-center text-offwhite underline decoration-border underline-offset-4"
              >
                Privacy
              </Link>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
