import { ImageResponse } from "next/og";
import { BRAND, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { OG_SIZE, ogFonts, rand } from "@/lib/og";

export const alt = `${SITE_NAME}: ${SITE_TAGLINE}. A motion and interactive studio.`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Link-preview card: a frozen frame of the kinetic hero, mid-settle. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "Clash Display",
          color: BRAND.fg,
          background: `radial-gradient(700px 420px at 92% 100%, rgba(255,77,46,0.28), transparent 70%), ${BRAND.bg}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: BRAND.muted }}>
          <span>MOTION &amp; INTERACTIVE STUDIO</span>
          <span>EST. 2019 · WORLDWIDE</span>
        </div>

        <div style={{ display: "flex", justifyContent: "center", fontSize: 218, lineHeight: 0.8, letterSpacing: -6 }}>
          {SITE_NAME.toUpperCase()
            .split("")
            .map((ch, i) => (
              <span
                key={i}
                style={{
                  display: "flex",
                  transform: `translate(${((rand(i + 1) - 0.5) * 18).toFixed(1)}px, ${((rand(i + 9) - 0.5) * 26).toFixed(1)}px) rotate(${((rand(i + 4) - 0.5) * 9).toFixed(1)}deg)`,
                }}
              >
                {ch}
              </span>
            ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 44, lineHeight: 1.1 }}>
            <span>
              {SITE_TAGLINE}
              <span style={{ color: BRAND.accent }}>.</span>
            </span>
            <span style={{ color: BRAND.muted, fontSize: 30, marginTop: 10 }}>
              Motion, interactive and identity for the ambitious.
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30 }}>
            Vantage<span style={{ color: BRAND.accent, marginLeft: -12 }}>.</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
