"use client";

import {
  Wrench,
  ShieldAlert,
  GraduationCap,
  Code2,
  Pill,
  ShoppingBag,
  Car,
  HeartPulse,
  Gamepad2,
  CheckCircle2,
  Clock,
  QrCode,
  AlertTriangle,
} from "lucide-react";

interface ProjectPreviewProps {
  slug: string;
  compact?: boolean;
}

function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-slate-950 text-slate-100 select-none">
      <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="ml-2 flex-1 truncate rounded bg-slate-950/90 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
          {url}
        </div>
      </div>
      <div className="flex-1 overflow-hidden p-3">{children}</div>
    </div>
  );
}

export function ProjectPreview({ slug, compact = false }: ProjectPreviewProps) {
  switch (slug) {
    case "web-bengkel-motor":
      return (
        <BrowserFrame url="https://bengkel-motor.app/dashboard">
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-4 flex flex-col gap-2 rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-cyan-400">
                <Wrench className="h-3.5 w-3.5" />
                <span>BENGKEL_OPS</span>
              </div>
              <div className="rounded bg-blue-600/20 px-2 py-1 font-mono text-[9px] text-blue-300">
                Antrean Servis
              </div>
              <div className="rounded bg-slate-800/70 px-2 py-1 font-mono text-[9px] text-slate-400">
                Stok Sparepart
              </div>
              <div className="rounded bg-slate-800/70 px-2 py-1 font-mono text-[9px] text-slate-400">
                Data Mekanik
              </div>
              <div className="mt-auto rounded border border-emerald-500/30 bg-emerald-500/10 p-1.5 font-mono text-[9px] text-emerald-300">
                14 Motor Hari Ini
              </div>
            </div>
            <div className="col-span-8 flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                  <p className="font-mono text-[8px] text-slate-400">ANTRIAN</p>
                  <p className="text-sm font-bold text-cyan-400">06</p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                  <p className="font-mono text-[8px] text-slate-400">PROSES</p>
                  <p className="text-sm font-bold text-blue-400">03</p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                  <p className="font-mono text-[8px] text-slate-400">SELESAI</p>
                  <p className="text-sm font-bold text-emerald-400">12</p>
                </div>
              </div>
              <div className="flex-1 space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5 font-mono text-[9px]">
                <div className="flex items-center justify-between rounded bg-slate-950/90 px-2 py-1.5">
                  <span>AD 4821 XY · Tune-Up &amp; Oli</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[8px] text-emerald-300">
                    SELESAI
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-950/90 px-2 py-1.5">
                  <span>AD 2109 KL · Servis CVT</span>
                  <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[8px] text-blue-300">
                    DIKERJAKAN
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-950/90 px-2 py-1.5">
                  <span>AD 7742 MN · Kampas Rem</span>
                  <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[8px] text-amber-300">
                    ANTRIAN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case "sistem-pelanggaran":
      return (
        <BrowserFrame url="https://bk-siswa.sch.id/pelanggaran">
          <div className="flex h-full flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                <div className="flex items-center gap-1 font-mono text-[8px] text-slate-400">
                  <ShieldAlert className="h-3 w-3 text-amber-400" />
                  <span>TERCATAT</span>
                </div>
                <p className="mt-1 text-sm font-bold text-white">42 Kasus</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                <p className="font-mono text-[8px] text-slate-400">KONSELING</p>
                <p className="mt-1 text-sm font-bold text-cyan-400">84%</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                <p className="font-mono text-[8px] text-slate-400">STATUS</p>
                <p className="mt-1 text-sm font-bold text-emerald-400">TERPANTAU</p>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-5 flex items-end gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                <div className="h-8 flex-1 rounded-t bg-blue-500/70" />
                <div className="h-14 flex-1 rounded-t bg-blue-500" />
                <div className="h-10 flex-1 rounded-t bg-cyan-400" />
                <div className="h-16 flex-1 rounded-t bg-cyan-300" />
                <div className="h-6 flex-1 rounded-t bg-emerald-400" />
              </div>
              <div className="col-span-7 space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 font-mono text-[9px]">
                <p className="text-[8px] text-cyan-400">LOG_PELANGGARAN_SISWA</p>
                <div className="flex items-center justify-between rounded bg-slate-950 px-2 py-1">
                  <span>#104 · Seragam</span>
                  <span className="text-amber-300">-5 Poin</span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-950 px-2 py-1">
                  <span>#105 · Terlambat</span>
                  <span className="text-emerald-300">Selesai BK</span>
                </div>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case "ppdb-siswa":
      return (
        <BrowserFrame url="https://ppdb.sekolah.sch.id/daftar">
          <div className="flex h-full flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 font-mono text-[9px]">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="h-3 w-3" /> 1. Biodata
              </span>
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Clock className="h-3 w-3" /> 2. Berkas
              </span>
              <span className="text-slate-500">3. Pengumuman</span>
            </div>
            <div className="grid flex-1 grid-cols-12 gap-2.5">
              <div className="col-span-7 space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5 font-mono text-[9px]">
                <p className="text-[8px] text-slate-400">FORM_CALON_SISWA</p>
                <div className="rounded border border-slate-800 bg-slate-950 px-2 py-1 text-slate-300">
                  NISN: 0089412765 (Valid)
                </div>
                <div className="rounded border border-slate-800 bg-slate-950 px-2 py-1 text-slate-300">
                  Jalur: Rekayasa Perangkat Lunak
                </div>
                <div className="inline-block rounded bg-blue-600 px-2.5 py-1 text-[8px] font-semibold text-white">
                  KIRIM PENDAFTARAN
                </div>
              </div>
              <div className="col-span-5 flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                <div>
                  <p className="font-mono text-[8px] text-cyan-400">KUOTA_TERISI</p>
                  <p className="text-lg font-bold text-white">240 / 300</p>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-4/5 bg-cyan-400" />
                </div>
                <p className="font-mono text-[8px] text-emerald-400">
                  Berkas Terverifikasi
                </p>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case "website-prodi-rpl":
      return (
        <BrowserFrame url="https://rpl.upitra.ac.id">
          <div className="flex h-full flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-blue-500/30 bg-gradient-to-r from-slate-900 to-blue-950/60 p-3">
              <div>
                <p className="font-mono text-[8px] text-cyan-400">
                  PROGRAM STUDI S1
                </p>
                <p className="text-sm font-bold text-white">
                  Rekayasa Perangkat Lunak
                </p>
                <p className="text-[10px] text-slate-400">
                  Web Engineering · Mobile · Cloud Architecture
                </p>
              </div>
              <GraduationCap className="h-8 w-8 text-cyan-400" />
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2 font-mono text-[9px]">
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
                <Code2 className="mb-1 h-3.5 w-3.5 text-blue-400" />
                <p className="font-semibold text-white">Kurikulum</p>
                <p className="text-[8px] text-slate-400">Fullstack &amp; AI</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
                <CheckCircle2 className="mb-1 h-3.5 w-3.5 text-cyan-400" />
                <p className="font-semibold text-white">Lab RPL</p>
                <p className="text-[8px] text-slate-400">Riset &amp; Risalah</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
                <GraduationCap className="mb-1 h-3.5 w-3.5 text-emerald-400" />
                <p className="font-semibold text-white">Karya</p>
                <p className="text-[8px] text-slate-400">Portofolio Mhs</p>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case "capstone-sistem-informasi-apotek":
      return (
        <BrowserFrame url="https://apotek-capstone.app/kasir-stok">
          <div className="flex h-full flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                <div className="flex items-center gap-1 font-mono text-[8px] text-emerald-400">
                  <Pill className="h-3 w-3" />
                  <span>SKU OBAT</span>
                </div>
                <p className="mt-1 text-sm font-bold text-white">1,240</p>
              </div>
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2">
                <div className="flex items-center gap-1 font-mono text-[8px] text-amber-300">
                  <AlertTriangle className="h-3 w-3" />
                  <span>EXPIRING</span>
                </div>
                <p className="mt-1 text-sm font-bold text-amber-300">08 Batch</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                <p className="font-mono text-[8px] text-slate-400">TRANSAKSI</p>
                <p className="mt-1 text-sm font-bold text-cyan-400">64 Resep</p>
              </div>
            </div>
            <div className="flex-1 space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 font-mono text-[9px]">
              <div className="flex items-center justify-between text-[8px] text-slate-400">
                <span>INVENTARIS_BATCH &amp; POS_KASIR</span>
                <span className="text-emerald-400">CAPSTONE</span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-950 px-2 py-1.5">
                <span>Paracetamol 500mg · Batch #B204</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[8px] text-emerald-300">
                  STOK 320
                </span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-950 px-2 py-1.5">
                <span>Amoxicillin 500mg · Exp 08/27</span>
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[8px] text-amber-300">
                  MENIPIS
                </span>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case "klik-kantin":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-4 select-none">
          <div className="flex h-full w-36 flex-col rounded-2xl border-2 border-slate-700 bg-slate-950 p-2.5 shadow-xl">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-slate-800" />
            <div className="flex items-center gap-1 font-mono text-[8px] text-cyan-400">
              <ShoppingBag className="h-3 w-3" />
              <span>KLIK KANTIN</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="rounded-lg bg-slate-900 p-1.5">
                <p className="text-[9px] font-semibold text-white">Nasi Ayam</p>
                <p className="font-mono text-[8px] text-cyan-400">Rp 15.000</p>
              </div>
              <div className="rounded-lg bg-slate-900 p-1.5">
                <p className="text-[9px] font-semibold text-white">Soto Ayam</p>
                <p className="font-mono text-[8px] text-cyan-400">Rp 14.000</p>
              </div>
            </div>
            <div className="mt-auto rounded-md bg-blue-600 py-1 text-center font-mono text-[8px] font-bold text-white">
              PESAN (2)
            </div>
          </div>

          <div className="flex h-full w-36 flex-col items-center justify-between rounded-2xl border-2 border-cyan-500/50 bg-slate-950 p-2.5 shadow-xl">
            <div className="h-1.5 w-10 rounded-full bg-slate-800" />
            <p className="font-mono text-[8px] text-emerald-400">SIAP DIAMBIL #A19</p>
            <div className="rounded-xl bg-white p-2 text-slate-950">
              <QrCode className="h-14 w-14" />
            </div>
            <p className="font-mono text-[8px] text-slate-400">SCAN DI STAN 03</p>
          </div>
        </div>
      );

    case "rental-mobil":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-4 select-none">
          <div className="flex h-full w-36 flex-col rounded-2xl border-2 border-cyan-500/50 bg-slate-950 p-2.5 shadow-xl">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-slate-800" />
            <p className="font-mono text-[8px] text-cyan-400">ARMADA MOBIL</p>
            <div className="mt-2 flex flex-col items-center rounded-lg border border-slate-800 bg-slate-900 p-2">
              <Car className="h-8 w-8 text-blue-400" />
              <p className="mt-1 text-[10px] font-bold text-white">City Sedan AT</p>
              <p className="font-mono text-[8px] text-cyan-400">Rp 450rb / hari</p>
            </div>
            <div className="mt-auto rounded-md bg-cyan-500 py-1 text-center font-mono text-[8px] font-bold text-slate-950">
              BOOKING UNIT
            </div>
          </div>

          <div className="flex h-full w-36 flex-col rounded-2xl border-2 border-slate-700 bg-slate-950 p-2.5 shadow-xl">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-slate-800" />
            <p className="font-mono text-[8px] text-slate-300">JADWAL SEWA</p>
            <div className="mt-2 space-y-1.5 font-mono text-[8px]">
              <div className="rounded bg-slate-900 p-1.5 text-slate-300">
                Lokasi: Surakarta
              </div>
              <div className="rounded bg-slate-900 p-1.5 text-cyan-300">
                Durasi: 3 Hari
              </div>
              <div className="rounded border border-emerald-500/30 bg-emerald-500/15 p-1.5 text-emerald-300">
                UNIT TERSEDIA
              </div>
            </div>
          </div>
        </div>
      );

    case "check-gizi":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-4 select-none">
          <div className="flex h-full w-48 flex-col rounded-2xl border-2 border-emerald-500/40 bg-slate-950 p-3 shadow-xl">
            <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-slate-800" />
            <div className="flex items-center justify-between font-mono text-[9px] text-emerald-400">
              <span className="flex items-center gap-1">
                <HeartPulse className="h-3.5 w-3.5" /> CHECK_GIZI
              </span>
              <span>BMI 21.4</span>
            </div>
            <div className="my-2 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-2.5">
              <div>
                <p className="font-mono text-[8px] text-slate-400">KALORI HARIAN</p>
                <p className="text-base font-bold text-white">1,840 kcal</p>
              </div>
              <span className="rounded-full border-2 border-emerald-400 px-2 py-1 font-mono text-[9px] font-bold text-emerald-400">
                IDEAL
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[8px]">
              <div>
                <div className="flex justify-between text-slate-400">
                  <span>Protein</span>
                  <span>78%</span>
                </div>
                <div className="mt-0.5 h-1.5 rounded-full bg-slate-800">
                  <div className="h-full w-4/5 rounded-full bg-cyan-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-400">
                  <span>Serat &amp; Vitamin</span>
                  <span>84%</span>
                </div>
                <div className="mt-0.5 h-1.5 rounded-full bg-slate-800">
                  <div className="h-full w-5/6 rounded-full bg-emerald-400" />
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
          {/* Unity HUD Bar */}
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-950/70 px-2 py-1 backdrop-blur-sm">
              <Gamepad2 className="h-3 w-3 text-amber-300" />
              UNITY 2D // SCORE: 1,450
            </span>
            <span className="rounded-md bg-amber-400 px-2 py-1 font-bold text-slate-950">
              SIZE LVL 03
            </span>
          </div>

          {/* Crisp 2D Game Sprites */}
          <div className={`relative flex flex-1 items-center justify-around ${compact ? "py-1" : "py-4"}`}>
            {/* Player Fish */}
            <div className="relative flex items-center">
              <div className="h-0 w-0 border-y-[10px] border-r-[14px] border-y-transparent border-r-orange-300" />
              <div className="flex h-11 w-16 items-center justify-end rounded-full border-2 border-orange-950 bg-gradient-to-r from-orange-500 to-amber-400 pr-2 shadow-lg">
                <div className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white">
                  <div className="h-1.5 w-1.5 rounded-full bg-slate-950" />
                </div>
              </div>
            </div>

            {/* Minnow Target */}
            <div className="flex items-center opacity-90">
              <div className="h-0 w-0 border-y-[5px] border-r-[7px] border-y-transparent border-r-yellow-300" />
              <div className="h-4 w-7 rounded-full border border-amber-900 bg-yellow-300" />
            </div>

            {/* Apex Predator */}
            <div className="flex items-center">
              <div className="flex h-14 w-20 items-center justify-start rounded-full border-2 border-purple-950 bg-gradient-to-l from-purple-700 to-fuchsia-500 pl-2 shadow-xl">
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-yellow-200">
                  <div className="h-2 w-2 rounded-full bg-slate-950" />
                </div>
              </div>
              <div className="h-0 w-0 border-y-[12px] border-l-[16px] border-y-transparent border-l-purple-400" />
            </div>
          </div>

          {/* Ocean Floor Bar */}
          <div className="flex items-center justify-between rounded-lg bg-slate-950/60 px-2.5 py-1 font-mono text-[9px] text-cyan-200">
            <span>DASH_BOOST: READY</span>
            <span>2D SURVIVAL ARCADE</span>
          </div>
        </div>
      );
  }
}
