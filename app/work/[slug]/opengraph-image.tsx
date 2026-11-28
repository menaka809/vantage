import type { ReactElement } from "react";
import { ImageResponse } from "next/og";
import { PROJECTS, getProject, type Project } from "@/lib/projects";
import { BRAND } from "@/lib/site";
import { OG_SIZE, ogFonts } from "@/lib/og";
import { polar, seeded, wavePath } from "@/components/visuals/geometry";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Vantage case study";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Art = { background: string; fg: string; meta: string; shapes: ReactElement[] };

/**
 * Each project's motif as a static frame. Satori serialises SVG children to a
 * string, so shapes are plain arrays (no Fragments) and there's no CSS motion.
 */
function art(p: Project): Art {
  switch (p.slug) {
    case "halo":
      return {
        background: "radial-gradient(circle at 35% 52%, #FF4D2E 0%, #F0472B 18%, #7A2617 50%, #1A0F0C 82%)",
        fg: BRAND.fg,
        meta: "#FFD9CF",
        shapes: [
          ...[60, 112, 176, 252, 340, 440, 552].map((r, i) => (
            <circle key={r} cx="420" cy="330" r={r} fill="none" stroke="#1A0F0C" strokeOpacity={0.5 - i * 0.05} strokeWidth="1.5" />
          )),
          <circle key="mark" cx="420" cy="330" r="40" fill="none" stroke="#1A0F0C" strokeWidth="20" />,
        ],
      };
    case "drift":
      return {
        background: "radial-gradient(ellipse at 70% 50%, rgba(217,255,61,0.25), rgba(217,255,61,0) 60%), #12140A",
        fg: BRAND.fg,
        meta: "#B9C79A",
        shapes: [
          ...Array.from({ length: 10 }, (_, i) => (
            <path key={`w${i}`} d={wavePath({ width: 1200, y: 120 + i * 42, amp: 8 + (i % 3) * 6, wavelength: 400, phase: i * 0.7, step: 12 })} fill="none" stroke="#EDEAE3" strokeOpacity="0.14" strokeWidth="1.2" />
          )),
          ...Array.from({ length: 7 }, (_, i) => (
            <path key={`m${i}`} d={wavePath({ width: 1200, y: 300 + (i - 3) * 7, amp: 100 - Math.abs(i - 3) * 14, wavelength: 600, phase: i * 0.32, harmonic: 0.22, step: 12 })} fill="none" stroke="#D9FF3D" strokeOpacity={0.35 + (3 - Math.abs(i - 3)) * 0.18} strokeWidth={i === 3 ? 3 : 1.6} />
          )),
        ],
      };
    case "nova": {
      const cx = 820;
      const cy = 250;
      return {
        background: "radial-gradient(circle at 68% 40%, rgba(234,241,255,0.9) 0%, rgba(110,155,255,0.55) 9%, rgba(110,155,255,0) 45%), linear-gradient(180deg, #121A36, #0B1020 55%, #060912)",
        fg: "#EAF1FF",
        meta: "#A9B8E0",
        shapes: [
          ...Array.from({ length: 56 }, (_, i) => {
            const deg = (i * 360) / 56;
            const a = polar(cx, cy, 60 + seeded(i + 7) * 20, deg);
            const b = polar(cx, cy, 170 + seeded(i + 13) * 280, deg);
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#EAF1FF" strokeOpacity={0.25 + seeded(i + 31) * 0.5} strokeWidth={1 + seeded(i + 21) * 2} />;
          }),
          <circle key="core" cx={cx} cy={cy} r="34" fill="#EAF1FF" />,
        ],
      };
    }
    default: {
      // Orbit: modules at the London edition's resting angles.
      const c = { x: 830, y: 315 };
      const a3 = ((51.5072 + 0.1276) * 3) % 360;
      const m1 = polar(c.x, c.y, 80, 179.87);
      const m2 = polar(c.x, c.y, 150, (51.5072 * 7) % 360);
      const m3 = polar(c.x, c.y, 225, a3);
      const m4 = polar(c.x, c.y, 225, a3 + 150);
      return {
        background: "#EDEAE3",
        fg: "#151515",
        meta: "#6B6862",
        shapes: [
          ...[80, 150, 225].map((r) => (
            <circle key={r} cx={c.x} cy={c.y} r={r} fill="none" stroke="#151515" strokeOpacity="0.22" strokeWidth="1.5" />
          )),
          <circle key="m1" cx={m1.x} cy={m1.y} r="28" fill="#151515" />,
          <rect key="m2" x={m2.x - 24} y={m2.y - 24} width="48" height="48" fill="#151515" />,
          <circle key="m3" cx={m3.x} cy={m3.y} r="34" fill="#151515" />,
          <circle key="m4" cx={m4.x} cy={m4.y} r="14" fill="#FF4D2E" />,
          <circle key="core" cx={c.x} cy={c.y} r="11" fill="#151515" />,
        ],
      };
    }
  }
}

export default async function CaseStudyOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug) ?? PROJECTS[0];
  const a = art(p);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "Clash Display",
          color: a.fg,
          background: a.background,
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          {a.shapes}
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 3, color: a.meta }}>
          <span>CASE STUDY · {p.category.toUpperCase()}</span>
          <span>{p.year}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 230, lineHeight: 0.8, letterSpacing: -8 }}>
              {p.name}
              <span style={{ color: BRAND.accent }}>.</span>
            </span>
            <span style={{ fontSize: 30, marginTop: 24, maxWidth: 760, lineHeight: 1.2, color: a.meta }}>
              {p.services.join(" · ")}
            </span>
          </div>
          <span style={{ display: "flex", fontSize: 32 }}>
            Vantage<span style={{ color: BRAND.accent }}>.</span>
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
