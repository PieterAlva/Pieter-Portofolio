"use client";

import {
  Wrench,
  ShieldAlert,
  GraduationCap,
  Pill,
  ShoppingBag,
  Car,
  HeartPulse,
  Gamepad2,
  CheckCircle2,
  QrCode,
  AlertTriangle,
  Users,
  Calendar,
  FileText,
  TrendingUp,
} from "lucide-react";

interface ProjectPreviewProps {
  slug: string;
  compact?: boolean;
}

function WebAppFrame({
  title,
  domain,
  accent = "bg-blue-600",
  children,
}: {
  title: string;
  domain: string;
  accent?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 text-slate-900 select-none">
      {/* Realistic Browser Address Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-1.5">
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <div className="ml-1 flex-1 truncate rounded-md bg-slate-100 px-2.5 py-0.5 text-[10px] text-slate-500">
          {domain}
        </div>
      </div>

      {/* Top App Navbar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-sm ${accent}`} />
          <span className="text-[11px] font-bold tracking-tight text-slate-800">
            {title}
          </span>
        </div>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-medium text-slate-600">
          Admin Panel
        </span>
      </div>

      <div className="flex-1 overflow-hidden p-2.5">{children}</div>
    </div>
  );
}

export function ProjectPreview({ slug, compact = false }: ProjectPreviewProps) {
  switch (slug) {
    case "web-bengkel-motor":
      return (
        <WebAppFrame
          title="Bengkel Motor Pro"
          domain="bengkelmotor.id/dashboard"
          accent="bg-blue-600"
        >
          <div className="flex h-full flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-200 bg-white p-2 shadow-xs">
                <p className="text-[8px] font-medium text-slate-500">Antrean Servis</p>
                <p className="text-sm font-bold text-slate-900">14 Unit</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2 shadow-xs">
                <p className="text-[8px] font-medium text-slate-500">Stok Sparepart</p>
                <p className="text-sm font-bold text-blue-600">328 Item</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2 shadow-xs">
                <p className="text-[8px] font-medium text-slate-500">Selesai Hari Ini</p>
                <p className="text-sm font-bold text-emerald-600">12 Nota</p>
              </div>
            </div>

            <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2 shadow-xs">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-700">
                  <Wrench className="h-3 w-3 text-blue-600" />
                  Daftar Servis Berjalan
                </span>
                <span className="text-[9px] text-blue-600">Hari Ini</span>
              </div>
              <div className="space-y-1 text-[9px]">
                <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                  <span className="font-medium text-slate-800">AD 4821 XY · Tune-Up &amp; Ganti Oli</span>
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700">
                    Selesai
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                  <span className="font-medium text-slate-800">AD 2109 KL · Servis CVT &amp; Rem</span>
                  <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[8px] font-semibold text-blue-700">
                    Dikerjakan
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                  <span className="font-medium text-slate-800">AD 7742 MN · Servis Berkala</span>
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[8px] font-semibold text-amber-700">
                    Antrean
                  </span>
                </div>
              </div>
            </div>
          </div>
        </WebAppFrame>
      );

    case "sistem-pelanggaran":
      return (
        <WebAppFrame
          title="Sistem Kedisiplinan & BK"
          domain="bk.sekolah.sch.id/rekap"
          accent="bg-indigo-600"
        >
          <div className="flex h-full flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="flex items-center gap-1 text-[8px] text-slate-500">
                  <ShieldAlert className="h-2.5 w-2.5 text-amber-500" />
                  Total Catatan
                </p>
                <p className="text-sm font-bold text-slate-900">42 Kasus</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="text-[8px] text-slate-500">Terselesaikan</p>
                <p className="text-sm font-bold text-emerald-600">84%</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="text-[8px] text-slate-500">Pembinaan BK</p>
                <p className="text-sm font-bold text-indigo-600">7 Siswa</p>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-2">
                <span className="flex items-center gap-1 text-[9px] font-semibold text-slate-700">
                  <TrendingUp className="h-3 w-3 text-indigo-600" />
                  Tren Bulanan
                </span>
                <div className="flex h-16 items-end gap-1.5 pt-2">
                  <div className="h-7 flex-1 rounded-t bg-indigo-200" />
                  <div className="h-12 flex-1 rounded-t bg-indigo-400" />
                  <div className="h-9 flex-1 rounded-t bg-indigo-500" />
                  <div className="h-14 flex-1 rounded-t bg-indigo-600" />
                  <div className="h-5 flex-1 rounded-t bg-emerald-500" />
                </div>
              </div>
              <div className="col-span-7 space-y-1.5 rounded-lg border border-slate-200 bg-white p-2 text-[9px]">
                <p className="font-semibold text-slate-700">Riwayat Terbaru</p>
                <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                  <span>Kelengkapan Seragam</span>
                  <span className="font-semibold text-amber-600">-5 Poin</span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                  <span>Keterlambatan Apel</span>
                  <span className="font-semibold text-emerald-600">Dibina</span>
                </div>
              </div>
            </div>
          </div>
        </WebAppFrame>
      );

    case "ppdb-siswa":
      return (
        <WebAppFrame
          title="Portal PPDB Online"
          domain="ppdb.sekolah.sch.id/pendaftaran"
          accent="bg-sky-600"
        >
          <div className="flex h-full flex-col gap-2">
            {/* Step Progress */}
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[9px] font-semibold">
              <span className="flex items-center gap-1 text-emerald-600">
                <CheckCircle2 className="h-3 w-3" /> 1. Data Diri
              </span>
              <span className="text-sky-600">2. Upload Berkas</span>
              <span className="text-slate-400">3. Hasil Seleksi</span>
            </div>

            <div className="grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-7 space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5 text-[9px]">
                <p className="font-bold text-slate-800">Formulir Pendaftaran Siswa</p>
                <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-600">
                  NISN: 0089412765 (Tervalidasi)
                </div>
                <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-600">
                  Pilihan: Rekayasa Perangkat Lunak
                </div>
                <div className="inline-block rounded bg-sky-600 px-2.5 py-1 text-[8px] font-semibold text-white">
                  Simpan &amp; Lanjutkan
                </div>
              </div>
              <div className="col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-2.5">
                <div>
                  <p className="text-[9px] font-medium text-slate-500">Kuota Pendaftar</p>
                  <p className="text-base font-bold text-slate-900">240 / 300</p>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-4/5 rounded-full bg-sky-600" />
                </div>
                <p className="text-[9px] font-medium text-emerald-600">
                  100% Berkas Terverifikasi
                </p>
              </div>
            </div>
          </div>
        </WebAppFrame>
      );

    case "website-prodi-rpl":
      return (
        <WebAppFrame
          title="Program Studi S1 RPL"
          domain="rpl.upitra.ac.id"
          accent="bg-blue-700"
        >
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-blue-900 to-slate-900 p-3 text-white">
              <div>
                <p className="text-[9px] font-medium text-cyan-300">
                  Universitas Pignatelli Triputra
                </p>
                <p className="text-sm font-bold">
                  Rekayasa Perangkat Lunak
                </p>
                <p className="text-[9px] text-slate-300">
                  Kurikulum Industri · Laboratorium · Karya Mahasiswa
                </p>
              </div>
              <GraduationCap className="h-7 w-7 text-cyan-300" />
            </div>

            <div className="grid flex-1 grid-cols-3 gap-2 text-[9px]">
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <FileText className="mb-1 h-3.5 w-3.5 text-blue-600" />
                <p className="font-bold text-slate-800">Kurikulum</p>
                <p className="text-[8px] text-slate-500">Web, Mobile &amp; Cloud</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <Users className="mb-1 h-3.5 w-3.5 text-cyan-600" />
                <p className="font-bold text-slate-800">Dosen &amp; Lab</p>
                <p className="text-[8px] text-slate-500">Praktikum Terpadu</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <Calendar className="mb-1 h-3.5 w-3.5 text-emerald-600" />
                <p className="font-bold text-slate-800">Agenda Prodi</p>
                <p className="text-[8px] text-slate-500">Seminar &amp; Riset</p>
              </div>
            </div>
          </div>
        </WebAppFrame>
      );

    case "capstone-sistem-informasi-apotek":
      return (
        <WebAppFrame
          title="Sistem Informasi Apotek"
          domain="apotek-capstone.id/inventaris"
          accent="bg-emerald-600"
        >
          <div className="flex h-full flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="flex items-center gap-1 text-[8px] text-slate-500">
                  <Pill className="h-2.5 w-2.5 text-emerald-600" />
                  Total Obat
                </p>
                <p className="text-sm font-bold text-slate-900">1.240 SKU</p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2">
                <p className="flex items-center gap-1 text-[8px] text-amber-700">
                  <AlertTriangle className="h-2.5 w-2.5" />
                  Mendekati Exp
                </p>
                <p className="text-sm font-bold text-amber-700">8 Batch</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="text-[8px] text-slate-500">Resep Dilayani</p>
                <p className="text-sm font-bold text-emerald-600">64 Hari Ini</p>
              </div>
            </div>

            <div className="flex-1 space-y-1 rounded-lg border border-slate-200 bg-white p-2 text-[9px]">
              <div className="flex items-center justify-between font-semibold text-slate-700">
                <span>Stok Batch &amp; Transaksi Kasir POS</span>
                <span className="text-[8px] text-emerald-600">Capstone Project</span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                <span>Paracetamol 500mg · Batch #B204</span>
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700">
                  Tersedia (320)
                </span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-50 px-2 py-1">
                <span>Amoxicillin 500mg · Exp 08/2027</span>
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[8px] font-semibold text-amber-700">
                  Stok Menipis
                </span>
              </div>
            </div>
          </div>
        </WebAppFrame>
      );

    case "klik-kantin":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-slate-100 to-blue-50 p-3 select-none">
          <div className="flex h-full w-36 flex-col rounded-2xl border-2 border-slate-300 bg-white p-2.5 shadow-md">
            <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-slate-200" />
            <div className="flex items-center gap-1 text-[9px] font-bold text-blue-600">
              <ShoppingBag className="h-3 w-3" />
              <span>Klik Kantin</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-1.5">
                <p className="text-[9px] font-semibold text-slate-800">Nasi Ayam Geprek</p>
                <p className="text-[8px] font-medium text-blue-600">Rp 15.000</p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-1.5">
                <p className="text-[9px] font-semibold text-slate-800">Soto Ayam</p>
                <p className="text-[8px] font-medium text-blue-600">Rp 14.000</p>
              </div>
            </div>
            <div className="mt-auto rounded-md bg-blue-600 py-1 text-center text-[8px] font-bold text-white">
              Pesan Sekarang (2)
            </div>
          </div>

          <div className="flex h-full w-36 flex-col items-center justify-between rounded-2xl border-2 border-blue-200 bg-white p-2.5 shadow-md">
            <div className="h-1 w-10 rounded-full bg-slate-200" />
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[8px] font-bold text-emerald-700">
              Pesanan Siap #A19
            </span>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-900">
              <QrCode className="h-12 w-12" />
            </div>
            <p className="text-[8px] font-medium text-slate-500">Tunjukkan di Stan 03</p>
          </div>
        </div>
      );

    case "rental-mobil":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-slate-100 to-cyan-50 p-3 select-none">
          <div className="flex h-full w-36 flex-col rounded-2xl border-2 border-slate-300 bg-white p-2.5 shadow-md">
            <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-slate-200" />
            <p className="text-[9px] font-bold text-slate-800">Katalog Armada</p>
            <div className="mt-2 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-2">
              <Car className="h-8 w-8 text-blue-600" />
              <p className="mt-1 text-[10px] font-bold text-slate-900">City Sedan AT</p>
              <p className="text-[8px] font-semibold text-blue-600">Rp 450.000 / hari</p>
            </div>
            <div className="mt-auto rounded-md bg-blue-600 py-1 text-center text-[8px] font-bold text-white">
              Booking Unit
            </div>
          </div>

          <div className="flex h-full w-36 flex-col rounded-2xl border-2 border-slate-300 bg-white p-2.5 shadow-md">
            <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-slate-200" />
            <p className="text-[9px] font-bold text-slate-800">Jadwal Sewa</p>
            <div className="mt-2 space-y-1.5 text-[8px]">
              <div className="rounded border border-slate-200 bg-slate-50 p-1.5 text-slate-700">
                Lokasi: Surakarta
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 p-1.5 text-slate-700">
                Durasi: 3 Hari
              </div>
              <div className="rounded bg-emerald-100 p-1.5 font-semibold text-emerald-700">
                Unit Tersedia
              </div>
            </div>
          </div>
        </div>
      );

    case "check-gizi":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100 p-3 select-none">
          <div className="flex h-full w-48 flex-col rounded-2xl border-2 border-emerald-200 bg-white p-3 shadow-md">
            <div className="mx-auto mb-1.5 h-1 w-12 rounded-full bg-slate-200" />
            <div className="flex items-center justify-between text-[9px] font-bold text-emerald-700">
              <span className="flex items-center gap-1">
                <HeartPulse className="h-3.5 w-3.5" /> Check Gizi
              </span>
              <span className="text-slate-500">BMI 21.4</span>
            </div>
            <div className="my-2 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/70 p-2">
              <div>
                <p className="text-[8px] text-slate-500">Kebutuhan Kalori</p>
                <p className="text-sm font-bold text-slate-900">1.840 kkal</p>
              </div>
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[8px] font-bold text-white">
                Ideal
              </span>
            </div>
            <div className="space-y-1.5 text-[8px]">
              <div>
                <div className="flex justify-between text-slate-600">
                  <span>Protein Harian</span>
                  <span className="font-semibold">78%</span>
                </div>
                <div className="mt-0.5 h-1.5 rounded-full bg-slate-100">
                  <div className="h-full w-4/5 rounded-full bg-blue-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-600">
                  <span>Serat &amp; Vitamin</span>
                  <span className="font-semibold">84%</span>
                </div>
                <div className="mt-0.5 h-1.5 rounded-full bg-slate-100">
                  <div className="h-full w-5/6 rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "tiny-predators":
    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-sky-500 via-sky-700 to-cyan-950 p-3 text-white select-none">
          <div className="flex items-center justify-between text-[9px] font-semibold">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-950/65 px-2 py-1 backdrop-blur-sm">
              <Gamepad2 className="h-3 w-3 text-amber-300" />
              Unity 2D · Skor: 1.450
            </span>
            <span className="rounded-md bg-amber-400 px-2 py-1 font-bold text-slate-950">
              Level 03
            </span>
          </div>

          <div
            className={`relative flex flex-1 items-center justify-around ${
              compact ? "py-1" : "py-4"
            }`}
          >
            {/* Clean Vector Fish Preview */}
            <svg viewBox="0 0 320 110" className="h-24 w-full max-w-[260px]">
              {/* Hero Fish */}
              <g transform="translate(80 55)">
                <path d="M-26 0 L-44 -14 L-44 14 Z" fill="#FDBA74" />
                <ellipse cx="0" cy="0" rx="28" ry="18" fill="#F97316" />
                <circle cx="14" cy="-4" r="5" fill="#FFFFFF" />
                <circle cx="15" cy="-4" r="2.5" fill="#0F172A" />
              </g>
              {/* Small Fish */}
              <g transform="translate(175 45)">
                <path d="M-10 0 L-18 -6 L-18 6 Z" fill="#FEF08A" />
                <ellipse cx="0" cy="0" rx="11" ry="6" fill="#FACC15" />
              </g>
              {/* Predator */}
              <g transform="translate(245 55)">
                <path d="M32 0 L52 -16 L52 16 Z" fill="#C084FC" />
                <ellipse cx="0" cy="0" rx="34" ry="22" fill="#9333EA" />
                <circle cx="-16" cy="-5" r="6" fill="#FEF08A" />
                <circle cx="-18" cy="-5" r="3" fill="#0F172A" />
              </g>
            </svg>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-slate-950/55 px-2.5 py-1 text-[9px] text-cyan-100">
            <span>2D Underwater Survival</span>
            <span>Unity Engine &amp; C#</span>
          </div>
        </div>
      );
  }
}
