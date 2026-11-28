// Deterministic geometry for the code-drawn visuals (same on server and client).

/**
 * A sine wave across [0, width] as an SVG path. `wavelength` should divide the
 * visible width so a path drawn twice as wide loops seamlessly with v-drift.
 */
export function wavePath({
  width,
  y,
  amp,
  wavelength,
  phase = 0,
  harmonic = 0,
  step = 16,
}: {
  width: number;
  y: number;
  amp: number;
  wavelength: number;
  phase?: number;
  /** Adds a second, faster ripple (0 = pure sine). */
  harmonic?: number;
  step?: number;
}): string {
  const pts: string[] = [];
  for (let x = 0; x <= width; x += step) {
    const t = (x / wavelength) * Math.PI * 2 + phase;
    const v = Math.sin(t) + harmonic * Math.sin(t * 3 + phase * 2);
    pts.push(`${x.toFixed(0)} ${(y + v * amp).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

/** A point on a circle, angle in degrees (0 = 12 o'clock, clockwise). */
export function polar(cx: number, cy: number, r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

export const seeded = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
