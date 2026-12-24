"use client";
import Link from "next/link";
import { OrbitBackdrop } from "@/components/OrbitBackdrop";
import { usePreferences } from "@/components/PreferencesProvider";
export default function NotFound() {
  const { en } = usePreferences();
  return (
    <main className="wrap missing" id="main">
      <OrbitBackdrop />
      <b>404</b>
      <h1>{en ? "Page not found" : "Halaman tidak ditemukan"}</h1>
      <Link className="btn" href="/">
        {en ? "Back home" : "Kembali ke beranda"}
      </Link>
    </main>
  );
}
