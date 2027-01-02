import type { Metadata } from "next";
import localFont from "next/font/local";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { HorizonIntro } from "@/components/HorizonIntro";
import { SiteShell } from "@/components/ai/SiteShell";
import { agentSettings } from "@/lib/ai/settings";
import { profile } from "@/data/portfolio";
import { description, homeTitle, siteName } from "@/lib/seo";
import "./globals.css";
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});
const bing = process.env.BING_SITE_VERIFICATION?.trim();
const portrait = { url: profile.photo, alt: profile.name };
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: homeTitle, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  publisher: profile.name,
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
    other: bing ? { "msvalidate.01": bing } : undefined,
  },
  alternates: { canonical: "/" },
  openGraph: {
    siteName,
    title: homeTitle,
    description,
    url: "/",
    locale: "id_ID",
    type: "website",
    images: [portrait],
  },
  twitter: {
    card: "summary",
    title: homeTitle,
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
        <style>{`
          #pap-intro { display:none }
          html[data-pap-intro] { background:#040407 }
          html[data-pap-intro] #pap-intro {
            display:block; position:fixed; inset:0; z-index:1000; overflow:hidden;
            background-color:#040407; overscroll-behavior:none; touch-action:none
          }
        `}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{const d=document.documentElement;
              if(location.pathname!=='/ai'){
                d.dataset.papIntro=performance.now();
                setTimeout(()=>delete d.dataset.papIntro,matchMedia('(prefers-reduced-motion: reduce)').matches?850:6000);
              }
              try{if(localStorage.pieter_theme==='light')d.dataset.theme='light';if(localStorage.pieter_lang==='en')d.lang='en'}catch{}
            })()`,
          }}
        />
      </head>
      <body className={manrope.className}>
        <HorizonIntro />
        <PreferencesProvider>
          <SiteShell
            settings={agentSettings()}
            buildYear={new Date().getFullYear()}
          >
            {children}
          </SiteShell>
        </PreferencesProvider>
      </body>
    </html>
  );
}
