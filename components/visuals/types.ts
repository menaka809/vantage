import type { Project } from "@/lib/projects";

/**
 * Where a visual is shown:
 * - hero: full-bleed image under the intro (16:9, 4:5 on phones)
 * - detail-a/b/c: the three figures in the case-study grid
 * - preview: the gallery hover card and the next-project band
 */
export type VisualVariant = "hero" | "detail-a" | "detail-b" | "detail-c" | "preview";

export type VisualProps = {
  project: Project;
  variant: VisualVariant;
  className?: string;
};
