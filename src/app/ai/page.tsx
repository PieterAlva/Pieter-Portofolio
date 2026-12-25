import type { Metadata } from "next";
import Chat from "@/components/ai/Chat";
import { agentSettings } from "@/lib/ai/settings";

const title = "Pieter AI Agent";
const description =
  "Jelajahi portofolio Pieter Alva Pradana bersama Pieter AI Agent.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai" },
  openGraph: { title, description, url: "/ai" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Workspace() {
  return (
    <main id="main">
      <Chat settings={agentSettings()} />
    </main>
  );
}
