import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { RevealRoot } from "@/components/RevealRoot";
import { ShotViewerProvider } from "@/components/ShotViewer";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: websites, software and bots, shipped`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "web developer",
    "Next.js developer",
    "static websites",
    "Telegram bot developer",
    "Chrome extension developer",
    "desktop software",
    "Nigeria web developer",
    "GitHub Pages",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name}: 66 repositories, shipped`,
    description: site.description,
    images: [
      {
        url: `${base}/og.png`,
        width: 1200,
        height: 630,
        alt: "Zaram Digital Solutions: 66 repositories, 3 continents, all of it shipped",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: 66 repositories, shipped`,
    description: site.description,
    images: [`${base}/og.png`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0C0E" },
    { media: "(prefers-color-scheme: light)", color: "#F2EFE9" },
  ],
  colorScheme: "dark light",
};

/** Set the theme before first paint so there is no flash. */
const themeScript = `(function(){try{var s=localStorage.getItem("zaram-theme");var m=window.matchMedia("(prefers-color-scheme: light)").matches;document.documentElement.setAttribute("data-theme",s||(m?"light":"dark"));}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preload"
          href={`${base}/fonts/bricolage-latin.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={`${base}/fonts/jetbrainsmono-latin.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-3 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <ShotViewerProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </ShotViewerProvider>
        <RevealRoot />
      </body>
    </html>
  );
}
