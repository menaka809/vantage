import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { rand } from "@/lib/og";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col justify-center px-6 pb-16 pt-32 md:px-10">
      <div className="mx-auto w-full max-w-[1500px]">
        <p className="text-xs uppercase tracking-widest text-muted">Error 404</p>
        <p
          aria-hidden
          className="mt-6 font-display text-[38vw] font-semibold leading-[0.78] tracking-tight text-offwhite md:text-[24vw]"
        >
          {"404".split("").map((ch, i) => (
            <span
              key={i}
              className={`kinetic-in ${i === 1 ? "text-accent" : ""}`}
              style={
                {
                  "--kx": `${((rand(i + 3) - 0.5) * 40).toFixed(1)}vw`,
                  "--ky": `${((rand(i + 11) - 0.5) * 40).toFixed(1)}vh`,
                  "--kr": `${((rand(i + 6) - 0.5) * 70).toFixed(0)}deg`,
                  "--kd": `${(0.1 + i * 0.06).toFixed(2)}s`,
                } as CSSProperties
              }
            >
              {ch}
            </span>
          ))}
        </p>
        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-medium tracking-tight text-offwhite md:text-5xl">
              This page didn&rsquo;t make the cut.
            </h1>
            <p className="mt-3 max-w-md text-muted">
              The link may be broken, or the page has moved. The work is still here.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex min-h-12 items-center rounded-full bg-offwhite px-7 text-sm font-medium uppercase tracking-widest text-bg transition-colors hover:bg-accent"
            >
              See the work
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-full border border-line px-7 text-sm font-medium uppercase tracking-widest text-offwhite transition-colors hover:border-accent hover:text-accent"
            >
              Start a project
            </Link>
          </div>
        </div>
        <nav aria-label="Case studies" className="mt-14 border-t border-border pt-4">
          <ul className="flex flex-wrap gap-x-8 text-sm">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-offwhite"
                >
                  {p.name} · {p.category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
