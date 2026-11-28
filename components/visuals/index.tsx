import type { ComponentType } from "react";
import type { VisualProps } from "./types";
import HaloVisual from "./Halo";
import DriftVisual from "./Drift";
import NovaVisual from "./Nova";
import OrbitVisual from "./Orbit";

export type { VisualVariant } from "./types";

const VISUALS: Record<string, ComponentType<VisualProps>> = {
  halo: HaloVisual,
  drift: DriftVisual,
  nova: NovaVisual,
  orbit: OrbitVisual,
};

/** The code-drawn artwork for a project, in the requested placement. */
export function ProjectVisual(props: VisualProps) {
  const V = VISUALS[props.project.slug];
  if (!V) throw new Error(`No visual for project "${props.project.slug}"`);
  return <V {...props} />;
}
