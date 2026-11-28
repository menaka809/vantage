"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Magnetic from "./Magnetic";
import { useCursorHover } from "./Cursor";
import { useLenis } from "./SmoothScroll";
import { REPO_URL } from "@/lib/site";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Studio", href: "/#studio" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export default function Footer() {
  const link = useCursorHover("link");
  const { onSectionLink } = useLenis();
  const pathname = usePathname();
  // The big "Let's talk" closes the pages where a visitor decides: home and
  // the case studies. Contact is its destination, and privacy and the 404 end
  // with their own "Start a project" link, so they get the slim footer.
  const showCta = pathname === "/" || pathname.startsWith("/work/");

  return (
    <footer
      className={`border-t border-border px-6 md:px-10 ${
        showCta ? "py-20 md:py-28" : "py-10"
      }`}
    >
      <div className="mx-auto max-w-[1500px]">
        {showCta && (
          <>
            <p className="mb-8 text-xs uppercase tracking-widest text-muted">
              Have something in mind?
            </p>
            <Magnetic strength={0.25}>
              <Link
                href="/contact"
                {...link}
                className="group inline-flex items-end gap-3 whitespace-nowrap font-display text-[14vw] font-semibold leading-[0.85] tracking-tight text-offwhite transition-colors duration-300 hover:text-accent sm:gap-4 md:text-[12vw]"
              >
                Let&rsquo;s talk
                <span
                  aria-hidden
                  className="mb-[2vw] text-accent transition-transform duration-500 group-hover:translate-x-3"
                >
                  →
                </span>
              </Link>
            </Magnetic>
          </>
        )}

        <div
          className={`flex flex-col gap-4 text-sm text-muted md:flex-row md:items-center md:justify-between ${
            showCta ? "mt-16 border-t border-border pt-6" : ""
          }`}
        >
          <p>
            © 2026 Vantage, a concept studio. Designed &amp; built by{" "}
            <a
              {...link}
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-offwhite underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
            >
              Malith
              <span className="sr-only"> (source code on GitHub, opens in a new tab)</span>
            </a>
            .
          </p>
          <nav aria-label="Footer">
            <ul className="-mx-2 flex flex-wrap">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    {...link}
                    href={l.href}
                    onClick={onSectionLink(l.href)}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-offwhite aria-[current=page]:text-offwhite"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
