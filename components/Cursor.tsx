"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { FINE_POINTER_MOTION, useMediaQuery } from "@/lib/useMediaQuery";

export type CursorVariant = "default" | "link" | "view" | "hidden";

type CursorCtx = {
  setVariant: (v: CursorVariant) => void;
  setLabel: (s: string) => void;
};

const Ctx = createContext<CursorCtx>({ setVariant: () => {}, setLabel: () => {} });
export const useCursor = () => useContext(Ctx);

/** Convenience: spread onto any element to make the cursor react on hover. */
export function useCursorHover(variant: CursorVariant, label = "") {
  const { setVariant, setLabel } = useCursor();
  return {
    onMouseEnter: () => {
      setVariant(variant);
      setLabel(label);
    },
    onMouseLeave: () => {
      setVariant("default");
      setLabel("");
    },
  };
}

const SIZES: Record<CursorVariant, number> = {
  default: 34,
  link: 58,
  view: 92,
  hidden: 0,
};

export default function CursorProvider({ children }: { children: ReactNode }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // State is tagged with the route it was set on. Clicking a link unmounts the
  // hovered element without a mouseleave, so a new route starts at default.
  const [state, setState] = useState({
    variant: "default" as CursorVariant,
    label: "",
    path: pathname,
  });
  const onRoute = state.path === pathname;
  // Any link or button under the pointer gets the "link" ring automatically
  // (the native cursor is hidden, so every clickable thing needs feedback).
  // A variant a component asks for explicitly, like "View case", wins.
  const [overInteractive, setOverInteractive] = useState(false);
  // Hidden until the mouse first moves, so it never sits mid-screen on load.
  const [active, setActive] = useState(false);
  const explicit = onRoute ? state.variant : "default";
  const variant: CursorVariant =
    explicit !== "default" ? explicit : overInteractive ? "link" : "default";
  const label = onRoute ? state.label : "";
  const setVariant = useCallback(
    (v: CursorVariant) =>
      setState((s) => ({ ...s, variant: v, path: pathname })),
    [pathname]
  );
  const setLabel = useCallback(
    (l: string) => setState((s) => ({ ...s, label: l, path: pathname })),
    [pathname]
  );
  // Only with a real mouse and no "reduce motion" preference; touch and
  // reduced-motion users keep the native cursor.
  const enabled = useMediaQuery(FINE_POINTER_MOTION);
  const pressed = useRef(false);

  useEffect(() => {
    // The native cursor is hidden only once the custom one is running.
    document.documentElement.classList.toggle("custom-cursor", enabled);
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { ...target };
    const dot = { ...target };

    let first = true;
    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (first) {
        first = false;
        // Start exactly at the pointer rather than easing in from elsewhere.
        ring.x = dot.x = e.clientX;
        ring.y = dot.y = e.clientY;
        setActive(true);
      }
    };
    const INTERACTIVE = 'a[href], button:not([disabled]), label, select, summary, [role="button"]';
    const onOver = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
      setOverInteractive(el !== null);
    };
    const onLeaveWindow = () => setActive(false);
    const onEnterWindow = () => !first && setActive(true);
    const onDown = () => (pressed.current = true);
    const onUp = () => (pressed.current = false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    document.documentElement.addEventListener("mouseenter", onEnterWindow);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    let raf = 0;
    const loop = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;
      dot.x += (target.x - dot.x) * 0.4;
      dot.y += (target.y - dot.y) * 0.4;
      const s = pressed.current ? 0.82 : 1;
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${ring.x}px,${ring.y}px,0) translate(-50%,-50%) scale(${s})`;
      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${dot.x}px,${dot.y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", onEnterWindow);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [enabled]);

  const ctx = useMemo(() => ({ setVariant, setLabel }), [setVariant, setLabel]);
  const size = SIZES[variant];
  const isSolid = variant === "view";
  const blend = variant === "default" || variant === "link";

  return (
    <Ctx.Provider value={ctx}>
      {children}
      {enabled && (
        <>
          <div
            ref={ringRef}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ease-out"
            style={{
              width: size,
              height: size,
              opacity: !active || variant === "hidden" ? 0 : 1,
              border: isSolid ? "none" : "1.5px solid rgba(237,234,227,0.6)",
              background: isSolid ? "var(--color-accent)" : "transparent",
              mixBlendMode: blend ? "difference" : "normal",
            }}
          >
            {variant === "view" && (
              <span className="text-[11px] font-medium uppercase tracking-wider text-bg">
                {label || "View"}
              </span>
            )}
          </div>
          <div
            ref={dotRef}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-offwhite transition-opacity duration-200"
            style={{ opacity: active && variant === "default" ? 1 : 0, mixBlendMode: "difference" }}
          />
        </>
      )}
    </Ctx.Provider>
  );
}
