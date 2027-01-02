# Pieter Alva Pradana

Portofolio dua bahasa di [pieter-portofolio.vercel.app](https://pieter-portofolio.vercel.app), menggunakan Next.js App Router, React, TypeScript, dan Manrope lokal.

## Pengembangan

Gunakan Node.js 26 sesuai konfigurasi production. Jalankan `npm ci`, kemudian `npm run dev`. Untuk verifikasi jalankan `npm run lint`, `npm test`, `npx tsc --noEmit`, dan `npm run build`. Jalankan `npm start` untuk memeriksa hasil build.

- Ubah informasi kontak di `src/data/portfolio.ts` dan isi studi kasus di `src/data/projects.ts`. Pertahankan slug yang sudah dibagikan atau tambahkan redirect di `next.config.ts`.
- Foto dan CV asli berada di `public`. Gaya foto ada di `HeroSection.tsx`. Hapus filter studio bila mengganti potret berlatar biru dengan potret berlatar lain.
- Sampul mengikuti nama berkas pada properti `file`. Hanya slug terdaftar yang dapat meminta sampul. Saat Drive mati, halaman menampilkan salinan WebP lokal di `public/images/projects`. Aset yang dimasukkan ke folder sampul dan cocok dengan nama tersebut dapat dilihat pengunjung.
- Kode formulir ada di `CommsSection.tsx`, validasi di `src/lib`, dan endpoint di `src/app/api`.

## Pieter AI Agent

Widget dan `/ai` berbagi riwayat lokal (hingga 20 percakapan, 30 pasang pesan per percakapan). Tanpa konfigurasi, pencarian portofolio berjalan di browser. Pengunjung dapat menghapus riwayat di `/ai`.

Untuk menjalankan AI umum tanpa kunci API, gunakan `AI_ENABLED=true` dan `AI_PROVIDER=qwen` di `.env.local` atau Vercel. Saat pertanyaan umum pertama masuk, server mengunduh [Qwen3-0.6B Q4_K_M](https://huggingface.co/bartowski/Qwen_Qwen3-0.6B-GGUF) (Apache 2.0, 484 MB) ke folder sementara, memeriksa SHA-256, lalu menjalankannya lewat node-llama-cpp. Pertanyaan pengunjung tetap di server situs. Model kecil ini bisa keliru. Pertanyaan langsung tentang Pieter diambil dari data publik situs. Pilihan lain adalah `AI_PROVIDER=openai` dengan `AI_MODEL` dan `AI_API_KEY` untuk Responses API.

Di produksi, hubungkan Vercel Blob privat dan setel `AI_QUOTA_STORE=blob` atau gunakan variabel Upstash Redis di `.env.example`. Hanya `next dev` yang mendukung penghitung dalam memori. Batasi permintaan lewat `AI_DAILY_REQUEST_LIMIT` (12 per hari UTC untuk seluruh situs) dan `AI_MAX_OUTPUT_TOKENS` (320 token). Setiap IP dibatasi 6 permintaan per menit di Vercel. Penghitung bertambah sebelum inferensi dimulai. Deploy ulang sesudah mengubah konfigurasi.

## Musik dan suara

Fitur ini bekerja di HTTPS atau localhost tanpa kunci API tambahan. Musik dan mikrofon tidak dimulai otomatis. Pengaturan bahasa situs menentukan bahasa pengenalan dan pembacaan suara (id-ID atau en-US). Dukungan [pengenalan suara](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) dan pilihan suara bergantung pada browser dan perangkat. Sebagian browser memproses suara lewat jaringan.

- Buka **Musik** atau ikon not musik di navigasi atau halaman `/ai`. Pilih *Orbit* atau *Senja*, dua instrumental orisinal yang dibuat dengan Sound. MP3 di `public/audio` dimuat setelah pengguna meminta pemutaran. Tombol panah bawah menampilkan pemutar mini. Tutup panel untuk menyembunyikannya tanpa menghentikan musik. Tekan Jeda untuk menghentikan pemutaran sementara.
- **Tambah lagu** membaca pilihan dari perangkat tanpa mengunggahnya. Batas per tab adalah 50 lagu tambahan, masing-masing hingga 100 MB. Pencarian meliputi judul dan artis pada koleksi saat ini. Pembaca metadata memeriksa hingga 256 KiB awal untuk ID3v2.3/2.4 dan memakai pola nama `Artis - Judul.ext` bila tag tidak tersedia. Dukungan format mengikuti browser. Pilihan lokal hilang saat halaman dimuat ulang. Pada perangkat yang membatasi volume, pakai tombol fisik.
- Aktifkan **Oke Pieter** dan izinkan mikrofon. Ucapkan “Oke Pieter, putar Senja”, “Oke Pieter, lagu berikutnya”, “Oke Pieter, volume 30 persen”, “Oke Pieter, jeda”, atau “Oke Pieter, siapa Pieter?”. Dalam bahasa Inggris coba “Okay Pieter, play Orbit”. Jika pemicu diucapkan terpisah, berikan perintah dalam delapan detik. Browser yang membatasi pemutaran mungkin meminta satu ketukan pada Putar.
- Asisten menggunakan pengenalan ucapan browser selama sakelar aktif. Situs memeriksa awal transkrip untuk mendeteksi pemicu. Hanya pertanyaan setelah pemicu yang diteruskan ke alur chat. Hindari percakapan sensitif selama mendengarkan. Matikan lewat sakelar atau “Oke Pieter, matikan asisten”. Asisten berhenti saat tab disembunyikan dan menjeda pendengaran saat merekam, meninjau audio, atau membacakan jawaban.
- Pada widget atau `/ai`, pilih ikon mikrofon, **Mulai rekam**, lalu **Selesai** dalam 60 detik. Putar ulang, sunting transkrip, lalu pilih **Kirim**. Jika dikte tidak tersedia, ketik teks secara manual. Hanya teks masuk ke alur AI dan riwayat lokal. Rekaman menggunakan URL objek sementara di tab dan tidak diunggah oleh aplikasi. Menghapus percakapan atau memuat ulang halaman melepaskan rekaman.
- Ikon pengeras suara di bawah jawaban membacakan atau menghentikannya. Ikon di dekat tombol kirim mengaktifkan pembacaan otomatis. Pertanyaan melalui asisten suara dibacakan otomatis. Jika suara bahasa yang dipilih tidak tersedia, periksa paket suara sistem.

Uji regresi logika suara, metadata, dan pencarian dengan `node --test tests/audio.test.mjs`. Saat memeriksa browser, coba izin ditolak, browser tanpa dikte, pembatalan, ganti bahasa, pemutar mini, dan perpindahan widget ke halaman AI. Pastikan tidak ada audio yang diminta sebelum Play dan tidak ada URL blob dalam riwayat tersimpan.

## Pencarian dan profil publik

Identitas dan alamat resmi ada di `src/data/portfolio.ts`. Biodata di `src/data/identity.ts` menggunakan riwayat pendidikan dari `src/data/experience.ts`. Data profil, Pieter AI, [ringkasan publik](https://pieter-portofolio.vercel.app/llms.txt) dan [peta situs](https://pieter-portofolio.vercel.app/sitemap.xml) merujuk ke katalog proyek yang sama. Perbarui tanggal di `src/app/sitemap.ts` saat isi halaman terkait berubah. Halaman percakapan `/ai` tetap memakai `noindex`. Bahasa Indonesia dan Inggris berbagi satu URL kanonis.

Untuk [Google Search Console](https://search.google.com/search-console/), tambahkan properti awalan URL `https://pieter-portofolio.vercel.app/`. Pilih verifikasi tag HTML, simpan isi atribut `content` sebagai `GOOGLE_SITE_VERIFICATION` di Vercel Production, lalu deploy ulang. Setelah verifikasi, kirim `sitemap.xml`. Gunakan Inspeksi URL pada beranda dan proyek utama untuk meminta pengindeksan. Pantau laporan Halaman dan Performa.

Di [Bing Webmaster Tools](https://www.bing.com/webmasters/), impor properti Google yang sudah terverifikasi atau tambahkan URL yang sama. Untuk verifikasi HTML manual, simpan nilai `content` dari tag `msvalidate.01` sebagai `BING_SITE_VERIFICATION` di Vercel Production dan deploy ulang. Verifikasi, periksa apakah sitemap sudah diimpor, kirim jika belum ada, lalu gunakan URL Inspection dan pantau laporan pengindeksan. Cantumkan tautan portofolio pada profil profesional milik sendiri.

Untuk [IndexNow](https://www.indexnow.org/documentation), `npm run build` menyiapkan berkas verifikasi saat variabel lingkungan `INDEXNOW_KEY` tersedia. Simpan kunci di Vercel Production. Sertakan URL absolut `/indexnow-{key}.txt` sebagai `keyLocation` saat mengirim URL yang berubah setelah rilis. Build tidak mengirim permintaan pengindeksan.

## Integrasi Google

Folder privat `ATTACHMENTS_ID` berisi subfolder bulanan seperti `Desember 2026`. Waktu penerimaan di tab Pesan dan nama folder memakai waktu yang sama dalam zona Asia/Jakarta. Apps Script membuat folder jika belum ada saat menerima lampiran. Jika dua folder memiliki nama bulan yang sama atau folder dibagikan, penyimpanan dihentikan. Pertahankan satu folder privat per bulan dan zona waktu spreadsheet Asia/Jakarta.

Gunakan Apps Script milik pemilik spreadsheet. Versi generik di `integrations` membaca Script Properties. Untuk instalasi ulang, isi `SHEET_ID`, `ATTACHMENTS_ID`, `COVERS_ID` serta `SECRET_SHA256` (Base64 dari digest SHA-256 kunci aplikasi acak) pada skrip privat. Jangan sertakan ID privat dalam repositori. Pastikan spreadsheet dan folder lampiran hanya diakses pemilik. Pertahankan header Pesan di B5:J5 dengan HP/WhatsApp di E, Subjek di F, Isi pesan di G, dan ID pesan di J.

Jalankan `authorizePortfolio` sebagai pemilik. Gunakan deployment Web App yang berjalan sebagai pemilik dan menerima POST anonim dengan kunci aplikasi. Setel `PIETER_WEB_APP` ke URL /exec dan `PIETER_SECRET` ke kunci aplikasi di pengaturan sensitif Vercel atau .env.local. Gunakan `NEXT_PUBLIC_DRIVE_COVERS=1` untuk mengaktifkan sampul Drive saat build. Tanpa konfigurasi Google, server menolak pengiriman dan formulir mempertahankan isian.

Setiap pesan wajib menyertakan 1 sampai 3 berkas dengan ukuran gabungan maksimal 15 MiB. Tautan Drive dicatat satu per baris di sel lampiran yang sama. Jika total melebihi 3 MiB, berkas dikirim bertahap lalu dipisahkan dan diperiksa satu per satu. Bagian awal disimpan sementara di CacheService hingga 10 menit, diambil kembali lalu digabung di server untuk validasi sebelum penyimpanan privat di Drive. Sharp memproses JPG, PNG dan WebP hingga 16 megapiksel serta menghapus metadata. PDF diperiksa struktur dasarnya dan disimpan tanpa konversi. Pemeriksaan ini bukan pemindaian antivirus. Permintaan ulang memakai ID pesan yang sama. Apps Script menggunakan kunci skrip untuk memeriksa duplikat dan menyimpan pesan secara berurutan. Pembatasan percobaan lokal berlaku per instans, ditambah CacheService di Apps Script. Cache dapat dibersihkan lebih awal oleh penyedia.

## Rilis

Branch `main` terhubung dengan proyek Vercel yang sudah ada. Setelah push, periksa deployment Ready dan uji domain production. Unit test menggunakan simulasi Apps Script. Uji integrasi nyata perlu memeriksa satu baris berstatus Baru dengan tautan file privat yang cocok. Jangan masukkan hasil pesan atau berkas autentikasi ke Git.

## Notifikasi WhatsApp untuk pemilik

Setelah Sheets mengonfirmasi baris baru, Vercel mengirim satu pemberitahuan ke pemilik akun [Pingwa](https://pingwa.dev/). Dua baris di bawah judul memuat nama lengkap dan email yang diisikan pengunjung.

> Ada Info Dari Database Google Sheets Portofolio WEB Pieter
>
> Nama: Contoh Pengirim
> Email: contoh@example.com

Gunakan paket Free. Simpan PINGWA_KEY sebagai Secret Production di Vercel dan deploy ulang setelah mengganti kunci. Jangan menyimpan kunci di Git. Nomor pengunjung, isi pesan, dan lampiran tidak dikirim ke Pingwa.

ID pengiriman yang sama tidak memicu notifikasi kedua. Perubahan manual pada Sheets atau klik tautan chat tidak memicu notifikasi. Kuota bulanan, batas harian, dan pembatasan teks berulang berlaku. Tidak ada pembelian atau peningkatan paket otomatis dalam aplikasi.

Log Vercel menampilkan status notifikasi tanpa kunci atau isi formulir. Status accepted berarti layanan menerima permintaan. Periksa WhatsApp pemilik untuk memastikan penerimaan. Jika kuota habis atau penyedia gagal, pesan tetap tersimpan di Sheets.
