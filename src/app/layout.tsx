import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PIETER // DIGITAL ARCHITECT — Software Engineering Portfolio",
  description:
    "Portfolio of Pieter Alva Pradana — Software Engineering student in Surakarta, Indonesia building web systems, mobile applications, and Unity 2D games.",
  keywords: [
    "Pieter Alva Pradana",
    "Software Engineering Portfolio",
    "Web Development",
    "Mobile Development",
    "Unity Game Development",
    "Tiny Predators",
    "Universitas Pignatelli Triputra",
    "Surakarta",
  ],
  authors: [{ name: "Pieter Alva Pradana" }],
  openGraph: {
    title: "PIETER // DIGITAL ARCHITECT",
    description:
      "DESIGN. DEVELOP. INNOVATE. Interactive developer-terminal portfolio of Pieter Alva Pradana.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PIETER // DIGITAL ARCHITECT",
    description:
      "Software Engineering portfolio: Web Systems, Mobile Apps, and Interactive Games.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080D18] text-[#F5F7FA] selection:bg-[#42D9E8]/25">
        {children}
      </body>
    </html>
  );
}
