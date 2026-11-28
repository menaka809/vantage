"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { m } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as const;

type TransitionCtx = {
  /** Cover the screen with the coral panel, then navigate. */
  navigate: (href: string) => void;
};
const Ctx = createContext<TransitionCtx>({ navigate: () => {} });
export const usePageTransition = () => useContext(Ctx);

/**
 * Route transitions:
 * - Leaving through a TransitionLink, a coral panel rises over the page,
 *   then the router navigates.
 * - Entering a page after a client navigation, two stacked panels roll up off
 *   the screen (coral, then dark) and the new page fades in as they clear.
 * - The very first page load skips all of it, so the server-rendered HTML is
 *   visible on first paint.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // The cover in progress: started on `from`, heading to `href`.
  const [leaving, setLeaving] = useState<{ href: string; from: string } | null>(null);

  // On every route change: mark that we've navigated (enables the entry
  // wipe), and drop the finished cover. Without this, returning to the page
  // a cover started on (logo, "All work", Back) would replay it and push you
  // to the old destination again.
  const [prevPath, setPrevPath] = useState(pathname);
  const [navigated, setNavigated] = useState(false);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setNavigated(true);
    setLeaving(null);
  }

  // The entry wipe (same coral) takes over seamlessly once we arrive.
  const covering = leaving !== null && leaving.from === pathname;

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname) return;
      router.prefetch(href);
      setLeaving({ href, from: pathname });
    },
    [pathname, router]
  );
  const ctx = useMemo(() => ({ navigate }), [navigate]);

  return (
    <Ctx.Provider value={ctx}>
      {covering && (
        <m.div
          aria-hidden
          className="pointer-events-auto fixed inset-0 z-[98] bg-accent"
          style={{ transformOrigin: "bottom" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, ease }}
          onAnimationComplete={() => router.push(leaving.href)}
        />
      )}

      {navigated && (
        <>
          <m.div
            key={`wipe-a-${pathname}`}
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[97] bg-accent"
            style={{ transformOrigin: "top" }}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.6, ease }}
          />
          <m.div
            key={`wipe-b-${pathname}`}
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[96] bg-bg"
            style={{ transformOrigin: "top" }}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
          />
        </>
      )}

      <m.div
        key={pathname}
        initial={navigated ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35, ease }}
      >
        {children}
      </m.div>
    </Ctx.Provider>
  );
}
