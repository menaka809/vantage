// Downloads Clash Display and General Sans from Fontshare before `dev` and `build`.
//
// The ITF Free Font License lets us self-host these fonts on our own site, but
// not redistribute the files through a public repository. So the files live
// in a git-ignored folder and are fetched from the official source here.
// Files are used unmodified (no subsetting or conversion, per the licence).

import { mkdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const FAMILIES = [
  {
    slug: "clash-display",
    file: "ClashDisplay",
    weights: [400, 500, 600],
    // Satori (next/og) can't read woff2, so the share images use this woff.
    woff: [600],
  },
  { slug: "general-sans", file: "GeneralSans", weights: [400, 500], woff: [] },
];

const FONTS_DIR = join(process.cwd(), "app", "fonts");
const exists = (p) => stat(p).then((s) => s.size > 0, () => false);

async function fetchFamily({ slug, file, weights, woff }) {
  const dir = join(FONTS_DIR, slug);
  const wanted = [
    ...weights.map((w) => ({ weight: w, ext: "woff2" })),
    ...woff.map((w) => ({ weight: w, ext: "woff" })),
  ].map((f) => ({ ...f, path: join(dir, `${file}-${f.weight}.${f.ext}`) }));

  const missing = [];
  for (const f of wanted) if (!(await exists(f.path))) missing.push(f);
  if (missing.length === 0) return 0;

  const all = [...new Set([...weights, ...woff])];
  const css = await fetchText(
    `https://api.fontshare.com/v2/css?f[]=${slug}@${all.join(",")}&display=swap`
  );
  // Each @font-face block: its weight plus one url() per format.
  const urls = new Map();
  for (const block of css.split("@font-face").slice(1)) {
    const weight = Number(block.match(/font-weight:\s*(\d+)/)?.[1]);
    for (const m of block.matchAll(/url\('([^']+)'\)\s*format\('(woff2?|truetype)'\)/g)) {
      urls.set(`${weight}.${m[2]}`, m[1].startsWith("//") ? `https:${m[1]}` : m[1]);
    }
  }

  await mkdir(dir, { recursive: true });
  for (const f of missing) {
    const url = urls.get(`${f.weight}.${f.ext}`);
    if (!url) throw new Error(`No ${f.ext} URL for ${slug} ${f.weight} in Fontshare CSS`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} responded ${res.status}`);
    await writeFile(f.path, Buffer.from(await res.arrayBuffer()));
  }
  return missing.length;
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.text();
}

async function main() {
  for (const family of FAMILIES) {
    const n = await fetchFamily(family);
    if (n > 0) console.log(`[fonts] ${family.slug}: downloaded ${n} file(s) from Fontshare`);
  }
}

main().catch((err) => {
  console.error(`[fonts] Could not download fonts: ${err.message}`);
  console.error("[fonts] The build needs network access to api.fontshare.com and cdn.fontshare.com.");
  process.exit(1);
});
