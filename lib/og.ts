import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The same Clash Display the site self-hosts, for next/og share images.
 * Satori can't read woff2, so scripts/fetch-fonts.mjs also fetches this woff.
 */
export async function ogFonts() {
  const clash = await readFile(
    join(process.cwd(), "app/fonts/clash-display/ClashDisplay-600.woff")
  );
  return [{ name: "Clash Display", data: clash, weight: 600 as const, style: "normal" as const }];
}

// Deterministic pseudo-random, the same one the hero uses for its scatter.
export const rand = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
