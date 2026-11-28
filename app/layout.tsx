import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/components/Providers";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, siteUrl } from "@/lib/site";

// Self-hosted Fontshare fonts (fetched by scripts/fetch-fonts.mjs at build
// time), only the weights in use. next/font generates size-matched fallbacks
// so the swap doesn't shift text.
const clash = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [
    { path: "./fonts/clash-display/ClashDisplay-400.woff2", weight: "400" },
    { path: "./fonts/clash-display/ClashDisplay-500.woff2", weight: "500" },
    { path: "./fonts/clash-display/ClashDisplay-600.woff2", weight: "600" },
  ],
  fallback: ["Arial Narrow", "system-ui", "sans-serif"],
});

const general = localFont({
  variable: "--font-general",
  display: "swap",
  src: [
    { path: "./fonts/general-sans/GeneralSans-400.woff2", weight: "400" },
    { path: "./fonts/general-sans/GeneralSans-500.woff2", weight: "500" },
  ],
  fallback: ["system-ui", "sans-serif"],
});

const TITLE = `${SITE_NAME} · ${SITE_TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0C0C",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${clash.variable} ${general.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <Nav />
          <PageTransition>
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </PageTransition>
        </Providers>
        <div
          aria-hidden
          className="grain pointer-events-none fixed inset-0 z-[90]"
        />
      </body>
    </html>
  );
}
