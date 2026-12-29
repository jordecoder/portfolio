import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile, siteUrl } from "@/content/profile";
import { SiteHeader } from "@/components/shell/site-header";
import { SiteFooter } from "@/components/shell/site-footer";
import { Reveal } from "@/components/motion/reveal";
import { StructuredData } from "@/components/seo/structured-data";
import "./globals.css";

const mona = localFont({
  src: "../fonts/mona-sans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  display: "swap",
});
const commit = localFont({
  src: [
    { path: "../fonts/commit-mono-400.woff2", weight: "400" },
    { path: "../fonts/commit-mono-700.woff2", weight: "700" },
  ],
  variable: "--font-commit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name}: data and AI engineering`, template: `%s | ${profile.name}` },
  description: profile.intro,
  openGraph: { type: "website", siteName: profile.name, locale: "en_GB" },
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1d21" },
  ],
};

/* Runs before the first paint, so a saved theme never flashes the other one. */
const savedTheme = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mona.variable} ${commit.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
      </head>
      <body>
        <a
          href="#main"
          className="type-small sr-only rounded-full bg-ink font-medium text-page focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <Reveal />
        <StructuredData />
      </body>
    </html>
  );
}
