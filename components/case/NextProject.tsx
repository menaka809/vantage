"use client";

import type { Project } from "@/lib/projects";
import { ProjectVisual } from "@/components/visuals";
import TransitionLink from "@/components/TransitionLink";
import { useCursorHover } from "@/components/Cursor";

const pad = (n: number) => String(n).padStart(2, "0");
const pill =
  "inline-flex items-center gap-2 rounded-full bg-bg/75 px-3.5 py-2 text-[11px] uppercase tracking-widest text-offwhite backdrop-blur-md";

/**
 * The next case study as one wide artwork card, through the page transition.
 * The artwork carries the project's name, so there's no second headline
 * competing with the footer's "Let's talk".
 */
export default function NextProject({
  project,
  number,
  total,
}: {
  project: Project;
  number: number;
  total: number;
}) {
  const cursor = useCursorHover("view", "Next");

  return (
    <section aria-label="Next case study" className="mx-auto max-w-[1500px] px-6 pb-24 md:px-10 md:pb-32">
      <TransitionLink
        href={`/work/${project.slug}`}
        aria-label={`Next case study: ${project.name}, ${project.category}`}
        {...cursor}
        className="group relative block aspect-[4/5] overflow-hidden rounded-lg sm:aspect-video lg:aspect-[21/9]"
      >
        <div aria-hidden className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ProjectVisual project={project} variant="preview" />
        </div>
        <div aria-hidden className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 md:p-6">
          <span className={pill}>
            Next case study
            <span className="font-display tabular-nums text-muted">
              {pad(number)} / {pad(total)}
            </span>
          </span>
          {/* Information only: the cursor ("Next") is the hover cue. */}
          <span className={`${pill} hidden sm:inline-flex`}>
            {project.category} · {project.year}
          </span>
        </div>
      </TransitionLink>
    </section>
  );
}
