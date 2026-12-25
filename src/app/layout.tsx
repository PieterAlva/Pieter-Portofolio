import type { Metadata } from "next";
import localFont from "next/font/local";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { SiteShell } from "@/components/ai/SiteShell";
import { agentSettings } from "@/lib/ai/settings";
import { profile } from "@/data/portfolio";
import { description, siteName } from "@/lib/seo";
import "./globals.css";
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});
const title = `Portofolio ${profile.name} | ${profile.profession}`;
const portrait = { url: profile.photo, alt: profile.name };
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s | ${siteName}` },
  description,
  authors: [{ name: profile.name, url: profile.url }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  alternates: { canonical: "/" },
  openGraph: {
    siteName,
    title,
    description,
    url: "/",
    locale: "id_ID",
    type: "website",
    images: [portrait],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [portrait],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const d=document.documentElement;if(localStorage.pieter_theme==='light')d.dataset.theme='light';if(localStorage.pieter_lang==='en')d.lang='en'}catch{}`,
          }}
        />
      </head>
      <body className={manrope.className}>
        <PreferencesProvider>
          <SiteShell settings={agentSettings()}>{children}</SiteShell>
        </PreferencesProvider>
      </body>
    </html>
  );
}
