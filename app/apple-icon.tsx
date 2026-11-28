import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the "V." mark on the site's dark background. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND.bg,
        }}
      >
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M5 8.5h4.3l4.6 11.6 4.6-11.6h4.3L16.2 24h-4.6z" fill={BRAND.fg} />
          <circle cx="25.6" cy="21.8" r="2.3" fill={BRAND.accent} />
        </svg>
      </div>
    ),
    size
  );
}
