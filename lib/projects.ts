// Case-study content. Vantage and its clients are fictional; every visual on
// the work pages is drawn in code from the colour pair and motif below.
// Copy is deliberately short: a case study should be looked at, not read.

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  /** Short line for the gallery row, e.g. "Fintech rebrand". */
  category: string;
  /** Who the client is, without naming a real company. */
  client: string;
  year: string;
  services: string[];
  role: string;
  /** One-sentence pitch: header, gallery, meta description, share image. */
  summary: string;
  /** The problem, in one or two sentences. */
  challenge: string;
  /** What we did about it, in one or two sentences. */
  idea: string;
  /** The idea in one line, set large on its own. */
  quote: string;
  /** Two- or three-word labels for the three detail figures, in order. */
  details: [string, string, string];
  results: Metric[];
  /** Gradient pair: bright tone, then the deep tone it falls into. */
  from: string;
  to: string;
  /** Text colour that reads on `from` (AA). */
  ink: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "halo",
    name: "Halo",
    category: "Fintech rebrand",
    client: "Challenger bank",
    year: "2024",
    services: ["Brand identity", "Motion system", "Art direction"],
    role: "Identity, motion system and product handover",
    summary:
      "A ground-up identity and motion system for a challenger bank: warm, confident and unmistakably human.",
    challenge:
      "Two million customers and a brand nobody could picture: cold blue, stock smiles, and animations patched in one screen at a time.",
    idea:
      "One shape does everything. A ring that expands when money arrives and settles into the logo at rest, shipped as 40 components Halo's own team runs.",
    quote: "Money moving should feel like a breath, not a transaction.",
    details: ["Payment confirmation", "Card and app icon", "Motion tokens"],
    results: [
      { value: "+38%", label: "Unaided brand recall in six months" },
      { value: "40", label: "Motion components in production" },
      { value: "2.1M", label: "Weekly sessions on the new system" },
    ],
    from: "#FF4D2E",
    to: "#1A0F0C",
    ink: "#1A0F0C",
  },
  {
    slug: "drift",
    name: "Drift",
    category: "Product launch film",
    client: "Consumer audio hardware",
    year: "2024",
    services: ["Launch film", "3D & motion", "Sound design"],
    role: "Concept, direction, 3D, edit and sound",
    summary:
      "A 90-second launch film blending 3D product renders with kinetic type to make a hardware debut feel inevitable.",
    challenge:
      "Audio is hard to sell on a muted feed, and the final hardware landed eleven days before the film had to ship.",
    idea:
      "Make the sound visible. Every stem of the score drives a field of waves, so the film reads on mute, and a swappable 3D pipeline absorbed the late design.",
    quote: "If they watch it on mute, they should still hear it.",
    details: ["Waves from the score", "Type on the beat", "Fourteen cutdowns"],
    results: [
      { value: "4.2M", label: "Views in the first week" },
      { value: "11 days", label: "Until launch stock sold out" },
      { value: "14", label: "Cutdowns from one master edit" },
    ],
    from: "#D9FF3D",
    to: "#12140A",
    ink: "#12140A",
  },
  {
    slug: "nova",
    name: "Nova",
    category: "Interactive campaign",
    client: "Smart lighting brand",
    year: "2023",
    services: ["Interactive web", "WebGL", "Campaign"],
    role: "Concept, interaction design and build",
    summary:
      "A WebGL-driven microsite where every scroll bent light around the product. The campaign people played with, not watched.",
    challenge:
      "Lamps are sold in showrooms. Online they're cut-outs on white, and the last campaign was a video people skipped.",
    idea:
      "Let people hold the light. One room in WebGL where scroll is the time of day, under 1.2MB and smooth on a four-year-old phone.",
    quote: "Don't show the lamp. Let them hold the light.",
    details: ["Dawn", "Colour temperature", "No-WebGL fallback"],
    results: [
      { value: "3m 40s", label: "Average time on site" },
      { value: "61%", label: "Dragged the light through a full day" },
      { value: "+212%", label: "Engagement against the last launch" },
    ],
    from: "#6E9BFF",
    to: "#0B1020",
    ink: "#0B1020",
  },
  {
    slug: "orbit",
    name: "Orbit",
    category: "Identity system",
    client: "Design festival",
    year: "2023",
    services: ["Identity system", "Generative design", "Toolkit"],
    role: "Identity, generative tools and templates",
    summary:
      "A flexible identity system built to move: a mark that reconfigures itself across every surface and screen.",
    challenge:
      "A festival in a new city every year, redesigned from scratch each time, with nothing venues could use on their own.",
    idea:
      "A mark set by coordinates. Modules on circular tracks rest where each host city puts them, and a browser tool turns any title into an on-brand poster.",
    quote: "One mark, never the same twice.",
    details: ["Three editions", "Poster generator", "Screen titles"],
    results: [
      { value: "120+", label: "Unique marks in the first edition" },
      { value: "12", label: "Venues making their own material" },
      { value: "0", label: "Off-brand posters reported" },
    ],
    from: "#EDEAE3",
    to: "#151515",
    ink: "#151515",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/** The project before this one, wrapping round to the last. */
export function prevProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
}

/** The project after this one, wrapping round to the first. */
export function nextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
