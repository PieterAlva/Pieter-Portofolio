# Pieter Alva Pradana

Portofolio dua bahasa di [pieter-portofolio.vercel.app](https://pieter-portofolio.vercel.app), menggunakan Next.js App Router, React, TypeScript, dan Manrope lokal.

## Pengembangan

Gunakan Node.js 26 sesuai konfigurasi production. Jalankan `npm ci`, kemudian `npm run dev`. Untuk verifikasi jalankan `npm run lint`, `npm test`, `npx tsc --noEmit`, dan `npm run build`. Jalankan `npm start` untuk memeriksa hasil build.

- Ubah informasi kontak di `src/data/portfolio.ts` dan isi studi kasus di `src/data/projects.ts`. Pertahankan slug yang sudah dibagikan atau tambahkan redirect di `next.config.ts`.
- Foto dan CV asli berada di `public`. Gaya foto ada di `HeroSection.tsx`. Hapus filter studio bila mengganti potret berlatar biru dengan potret berlatar lain.
- Sampul mengikuti nama berkas pada properti `file`. Hanya slug terdaftar yang dapat meminta sampul. Saat Drive mati, halaman menampilkan salinan WebP lokal di `public/images/projects`. Aset yang dimasukkan ke folder sampul dan cocok dengan nama tersebut dapat dilihat pengunjung.
- Kode formulir ada di `CommsSection.tsx`, validasi di `src/lib`, dan endpoint di `src/app/api`.

## Integrasi Google

Gunakan Apps Script milik pemilik spreadsheet. Versi generik di `integrations` membaca Script Properties. Untuk instalasi ulang, isi `SHEET_ID`, `ATTACHMENTS_ID`, `COVERS_ID` serta `SECRET_SHA256` (Base64 dari digest SHA-256 kunci aplikasi acak) pada skrip privat. Jangan sertakan ID privat dalam repositori. Pastikan spreadsheet dan folder lampiran hanya diakses pemilik. Pertahankan header Pesan di B5:J5 dengan HP/WhatsApp di E, Subjek di F, Isi pesan di G, dan ID pesan di J.

Jalankan `authorizePortfolio` sebagai pemilik. Gunakan deployment Web App yang berjalan sebagai pemilik dan menerima POST anonim dengan kunci aplikasi. Setel `PIETER_WEB_APP` ke URL /exec dan `PIETER_SECRET` ke kunci aplikasi di pengaturan sensitif Vercel atau .env.local. Gunakan `NEXT_PUBLIC_DRIVE_COVERS=1` untuk mengaktifkan sampul Drive saat build. Tanpa konfigurasi Google, server menolak pengiriman dan formulir mempertahankan isian.

Batas lampiran 15 MiB. Berkas di atas 3 MiB dikirim bertahap. Bagian awal disimpan sementara di CacheService hingga 10 menit, diambil kembali lalu digabung di server untuk validasi sebelum penyimpanan privat di Drive. Sharp memproses JPG, PNG dan WebP hingga 16 megapiksel serta menghapus metadata. PDF diperiksa struktur dasarnya dan disimpan tanpa konversi. Pemeriksaan ini bukan pemindaian antivirus. Permintaan ulang memakai ID pesan yang sama. Apps Script menggunakan kunci skrip untuk memeriksa duplikat dan menyimpan pesan secara berurutan. Pembatasan percobaan lokal berlaku per instans, ditambah CacheService di Apps Script. Cache dapat dibersihkan lebih awal oleh penyedia.

## Rilis

Branch `main` terhubung dengan proyek Vercel yang sudah ada. Setelah push, periksa deployment Ready dan uji domain production. Unit test menggunakan simulasi Apps Script. Uji integrasi nyata perlu memeriksa satu baris berstatus Baru dengan tautan file privat yang cocok. Jangan masukkan hasil pesan atau berkas autentikasi ke Git.

## Notifikasi WhatsApp untuk pemilik

Setelah Sheets mengonfirmasi baris baru, Vercel mengirim templat ke nomor pemilik dari `contact.whatsapp`. Pengiriman ulang ID yang sama tidak memicu notifikasi lagi. Perubahan manual di Sheets dan klik tautan WhatsApp tidak memicu notifikasi. Nomor pengunjung, isi pesan, dan lampiran tidak diteruskan ke Meta.

1. Siapkan nomor pengirim di [WhatsApp Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview) dan gunakan nomor portofolio sebagai penerima.
2. Di [WhatsApp Manager](https://business.facebook.com/wa/manage/message-templates/), ajukan templat bahasa Indonesia (`id`) bernama `portofolio_pieter_pesan_baru`. Gunakan teks tetap tanpa variabel berikut.

   > Ada Info Dari Database Google Sheets Portofolio WEB Pieter

3. Setelah disetujui, isi `WHATSAPP_PHONE_NUMBER_ID` dengan ID nomor pengirim dan `WHATSAPP_ACCESS_TOKEN` dengan token pengiriman sebagai variabel sensitif Production di Vercel. Jangan menyimpan token dalam Git atau menggunakan awalan NEXT_PUBLIC. Deploy ulang.
4. Kirim satu formulir baru. Periksa baris di tab Pesan dan pesan masuk WhatsApp pemilik. Respons sukses situs menandakan data tersimpan di Sheets. Pengiriman WhatsApp berjalan terpisah tanpa percobaan ulang otomatis. Jika gagal, periksa log Vercel untuk `WhatsApp notification failed`.
