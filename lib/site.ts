// Site-wide identity for metadata, share images, sitemap, robots and /privacy.

export const SITE_NAME = "Vantage";
export const SITE_TAGLINE = "We make brands move";
export const SITE_DESCRIPTION =
  "Vantage is a motion and interactive studio. We design motion systems, launch films, interactive sites and identities for brands that want to be felt, not just seen.";

/** Who to contact about data sent through the brief form (shown on /privacy). */
export const CONTACT_EMAIL = "malithmenaka96@gmail.com";
export const REPO_URL = "https://github.com/menaka809/vantage";
export const LEGAL_UPDATED = "27 November 2026";
export const LEGAL_UPDATED_ISO = "2026-11-27";

const PRODUCTION_URL = "https://vantage-virid-six.vercel.app";

/**
 * Absolute base URL for metadata (Open Graph images, sitemap, robots).
 * Set NEXT_PUBLIC_SITE_URL for a custom domain. Otherwise Vercel's production
 * URL is used, falling back to the known live deployment.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(explicit || (vercel ? `https://${vercel}` : PRODUCTION_URL));
}

/** Brand colours, shared by the share images and icons. */
export const BRAND = {
  bg: "#0C0C0C",
  fg: "#EDEAE3",
  accent: "#FF4D2E",
  highlight: "#D9FF3D",
  muted: "#9A9A94",
  border: "#262624",
};
