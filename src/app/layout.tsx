import type { Metadata } from "next";
import localFont from "next/font/local";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});
const title = "Pieter Alva Pradana | Frontend Developer & Web Designer";
const description =
  "Portofolio Pieter Alva Pradana, mahasiswa Rekayasa Perangkat Lunak di Surakarta. Jelajahi proyek web, aplikasi mobile, desain antarmuka, dan game 2D.";
export const metadata: Metadata = {
  metadataBase: new URL("https://pieter-portofolio.vercel.app"),
  title: { default: title, template: "%s | Pieter Alva Pradana" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    locale: "id_ID",
    type: "website",
    images: ["/images/pieter-profile.jpg"],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/images/pieter-profile.jpg"],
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
          <Navbar />
          {children}
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
