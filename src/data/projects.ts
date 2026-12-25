export const projects = [
  {
    slug: "reservasi-parkir-mall",
    title: {
      id: "Reservasi Parkir Mobil Mall",
      en: "Mall Parking Reservations",
    },
    file: "reservasi-parkir-preview.webp",
    previewLabel: "UI Concept",
    category: "Website",
    year: "2025",
    role: "Web Developer",
    collaboration: null,
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    description: {
      id: "Sebelum berangkat ke mal, pengunjung bisa memilih mobil yang terdaftar, menentukan waktu kedatangan, dan memesan parkir Ekonomi, Eksekutif, atau VIP.",
      en: "Before heading to the mall, visitors can select a registered car, set an arrival time and book Economy, Executive or VIP parking.",
    },
    problem: {
      id: "Jam kedatangan pengunjung bisa berbeda dari jadwal reservasi. Petugas perlu mencocokkan mobil yang datang dengan pesanan dan menghitung biaya sesuai lama parkir.",
      en: "Drivers can arrive at a different time than they booked. Staff need to match each car to its reservation and charge for the time it actually spent in the garage.",
    },
    goal: {
      id: "Memudahkan pengunjung memesan parkir lebih awal dan membantu petugas menghitung tarif berdasarkan waktu masuk dan keluar.",
      en: "Let visitors reserve parking in advance and help staff calculate fees from actual entry and exit times.",
    },
    solution: {
      id: "Situs ini menghubungkan reservasi dengan nomor polisi mobil. Saat mobil tiba, petugas mencatat jam kedatangan. Ketika mobil keluar, sistem menghitung biaya berdasarkan durasi dan tipe parkir yang dipilih.",
      en: "The website links each reservation to a license plate. Staff record the arrival time at check-in. At checkout, the system calculates the fee using the length of stay and the selected parking tier.",
    },
    features: {
      id: [
        "Pemesanan berdasarkan kendaraan, tanggal, jam, dan tipe parkir",
        "Pemeriksaan jadwal yang bentrok untuk mobil yang sama",
        "Pencatatan waktu kedatangan dan perhitungan biaya per jam",
        "Riwayat transaksi dengan pilihan pembayaran tunai atau dompet digital",
      ],
      en: [
        "Booking by vehicle, date, time and parking tier",
        "Schedule conflict checks for the same car",
        "Arrival logging and hourly fee calculation",
        "Transaction history with cash and digital wallet payment options",
      ],
    },
  },
  {
    slug: "web-bengkel-motor",
    title: {
      id: "Sistem Informasi Bengkel Motor",
      en: "Motorcycle Workshop System",
    },
    file: "bengkel-motor-preview.webp",
    previewLabel: "UI Concept",
    category: "Website",
    year: "2025",
    role: "Full-Stack Developer",
    collaboration: null,
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    description: {
      en: "Digital workshop management platform for motorcycle service queuing, spare-part inventory tracking, mechanic assignment, and automated billing.",
      id: "Platform manajemen bengkel motor berbasis web untuk antrean servis, pelacakan stok suku cadang, penugasan mekanik, dan pembuatan nota otomatis.",
    },
    problem: {
      id: "Saat bengkel ramai, catatan servis di kertas menyulitkan staf melacak antrean dan pemakaian suku cadang.",
      en: "Paper records make it hard to track queues and spare parts on busy days.",
    },
    goal: {
      id: "Menghubungkan setiap pekerjaan mekanik dengan perubahan stok dan nota pelanggan.",
      en: "Connect each repair with parts used and the customer's bill.",
    },
    solution: {
      en: "Web Bengkel Motor modernizes daily motorcycle workshop operations by replacing paper service logs with a unified web dashboard. Front-desk staff can register incoming vehicles, assign mechanics to service bays, track spare-part stock in real time, and generate transparent digital invoices for customers.",
      id: "Web Bengkel Motor memodernisasi operasional bengkel harian dengan menggantikan catatan kertas menjadi dashboard web terpadu. Staf dapat mencatat kendaraan masuk, menugaskan mekanik, memantau stok suku cadang secara real-time, dan mencetak nota digital.",
    },
    features: {
      en: [
        "Real-time service bay queue and repair status tracking (Queue, In-Bay, Done).",
        "Spare-part inventory ledger with automatic stock deduction per work order.",
        "Customer service history lookup by license plate number.",
        "Automated digital invoice generation and daily revenue summaries.",
      ],
      id: [
        "Pelacakan antrean & status pengerjaan servis secara real-time (Antrean, Dikerjakan, Selesai).",
        "Buku besar stok suku cadang dengan pengurangan otomatis per transaksi servis.",
        "Pencarian riwayat servis pelanggan berdasarkan nomor polisi kendaraan.",
        "Pembuatan invoice digital dan ringkasan pendapatan harian otomatis.",
      ],
    },
  },
  {
    slug: "sistem-pelanggaran",
    title: {
      id: "Sistem Informasi Pelanggaran Siswa",
      en: "Student Discipline System",
    },
    file: "sistem-pelanggaran-preview.webp",
    previewLabel: "UI Concept",
    category: "Website",
    year: "2025",
    role: "Lead Web Developer",
    collaboration: null,
    stack: ["PHP", "Laravel", "MySQL", "Chart.js", "Bootstrap / Tailwind"],
    description: {
      en: "School discipline management system for recording student rule violations, calculating cumulative points, and coordinating counseling follow-ups.",
      id: "Sistem manajemen kedisiplinan sekolah untuk mencatat pelanggaran tata tertib siswa, menghitung akumulasi poin, dan memantau tindak lanjut bimbingan konseling.",
    },
    problem: {
      id: "Guru dan konselor membutuhkan riwayat yang sama saat membahas pelanggaran siswa.",
      en: "Teachers and counsellors need the same history when discussing a student’s record.",
    },
    goal: {
      id: "Memudahkan tim BK menentukan tindak lanjut berdasarkan catatan dan jumlah poin.",
      en: "Help counsellors decide on follow-up based on incidents and accumulated points.",
    },
    solution: {
      en: "Sistem Pelanggaran empowers teachers and student affairs (BK) teams to log discipline records transparently, monitor monthly behavioral trends, and trigger timely counseling interventions before points reach critical thresholds.",
      id: "Sistem Pelanggaran membantu guru dan tim Bimbingan Konseling (BK) mencatat riwayat pelanggaran secara transparan, memantau tren bulanan, serta mengambil langkah pembinaan sebelum poin mencapai batas kritis.",
    },
    features: {
      en: [
        "Role-based access for administrators, homeroom teachers, and counselors.",
        "Automated point accumulation and severity threshold notifications.",
        "Monthly behavioral analytics dashboard with visual trend breakdowns.",
        "Exportable student discipline reports for parent-teacher consultations.",
      ],
      id: [
        "Hak akses berbasis peran untuk admin, wali kelas, dan guru BK.",
        "Akumulasi poin otomatis beserta notifikasi ambang batas pelanggaran.",
        "Dashboard analitik bulanan untuk memantau tren kedisiplinan siswa.",
        "Ekspor laporan pelanggaran untuk keperluan konsultasi orang tua.",
      ],
    },
  },
  {
    slug: "ppdb-siswa",
    title: {
      id: "Website PPDB Siswa SMP",
      en: "Junior High School Admissions Portal",
    },
    file: "ppdb-siswa-preview.webp",
    previewLabel: "UI Concept",
    category: "Website",
    year: "2026",
    role: "Full-Stack Web Developer",
    collaboration: null,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL", "REST API"],
    description: {
      en: "Online junior high school admissions portal (PPDB) featuring multi-step registration, document verification, and real-time quota monitoring.",
      id: "Portal Penerimaan Peserta Didik Baru (PPDB) SMP secara daring dengan alur pendaftaran bertahap, verifikasi dokumen, dan pemantauan kuota secara real-time.",
    },
    problem: {
      id: "Pendaftar harus datang dan mengantre untuk menyerahkan berkas serta memeriksa hasil seleksi.",
      en: "In-person applications require families to queue for document submission and results.",
    },
    goal: {
      id: "Memungkinkan siswa mengikuti proses seleksi dari rumah.",
      en: "Let students follow the entire admissions process from home.",
    },
    solution: {
      en: "The junior high school portal streamlines the annual new-student enrollment process by enabling prospective students to register online, upload required academic documents, and track their verification status without long on-site queues.",
      id: "PPDB SMP menyederhanakan proses pendaftaran siswa baru setiap tahun dengan memungkinkan calon siswa mendaftar secara online, mengunggah dokumen persyaratan, dan memantau status verifikasi tanpa antrean fisik.",
    },
    features: {
      en: [
        "Guided 3-step registration flow with NISN validation.",
        "Admin verification panel for validating uploaded transcripts and certificates.",
        "Live admission quota counter.",
        "Printable registration proof and automated acceptance status updates.",
      ],
      id: [
        "Alur pendaftaran 3 tahap dengan validasi NISN.",
        "Panel verifikasi panitia untuk memeriksa dokumen rapor dan sertifikat.",
        "Penghitung kuota penerimaan secara langsung.",
        "Bukti pendaftaran siap cetak dan pembaruan status kelulusan otomatis.",
      ],
    },
  },
  {
    slug: "website-prodi-rpl",
    title: {
      id: "Website Program Studi Rekayasa Perangkat Lunak",
      en: "Software Engineering Program Website",
    },
    file: "prodi-rpl-preview.webp",
    previewLabel: "UI Concept",
    category: "Website",
    year: "2025",
    role: "Frontend & UI Engineer",
    collaboration: null,
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    description: {
      en: "Official-style academic showcase website for the Software Engineering (RPL) study program highlighting curriculum, labs, and student works.",
      id: "Situs web resmi program studi Rekayasa Perangkat Lunak (RPL) yang menampilkan kurikulum, fasilitas laboratorium, profil dosen, dan karya mahasiswa.",
    },
    problem: {
      id: "Calon mahasiswa perlu memahami apa yang dipelajari dan dihasilkan mahasiswa RPL.",
      en: "Prospective students want to see both the coursework and what students build.",
    },
    goal: {
      id: "Menampilkan kurikulum berdampingan dengan fasilitas dan contoh karya.",
      en: "Present the curriculum alongside facilities and examples of student work.",
    },
    solution: {
      en: "Website Program Studi RPL presents the identity, curriculum roadmap, faculty profiles, and laboratory facilities of the Software Engineering department in a modern, accessible web experience tailored for prospective students and industry partners.",
      id: "Website Program Studi RPL menyajikan identitas, peta kurikulum, profil pengajar, dan fasilitas laboratorium jurusan Rekayasa Perangkat Lunak dalam tampilan web modern bagi calon mahasiswa maupun mitra industri.",
    },
    features: {
      en: [
        "Interactive curriculum overview across Web, Mobile, and Cloud tracks.",
        "Student project gallery and research lab showcase.",
        "News, academic calendar, and announcement publishing module.",
        "Responsive layout optimized for desktop and mobile visitors.",
      ],
      id: [
        "Ikhtisar kurikulum interaktif untuk jalur Web, Mobile, dan Cloud.",
        "Galeri karya mahasiswa serta etalase laboratorium riset.",
        "Modul berita, kalender akademik, dan pengumuman program studi.",
        "Tata letak responsif yang nyaman diakses dari desktop maupun ponsel.",
      ],
    },
  },
  {
    slug: "sistem-informasi-apotek",
    title: {
      id: "Sistem Informasi Manajemen dan Kasir Apotek",
      en: "Pharmacy Management and Point of Sale",
    },
    file: "apotek-preview.webp",
    previewLabel: "UI Concept",
    category: "Website",
    year: "2026",
    role: "Frontend Developer · UML",
    collaboration: null,
    stack: ["Next.js", "Laravel", "MySQL", "REST API"],
    description: {
      id: "Satu sistem untuk pengelolaan obat dan transaksi kasir di Apotek Badan Sehat dan Apotek Salam Sehat.",
      en: "Inventory management and checkout for Badan Sehat and Salam Sehat pharmacies.",
    },
    problem: {
      id: "Apotek Badan Sehat dan Apotek Salam Sehat perlu memantau stok per batch tanpa mencampur data antarapotek.",
      en: "Badan Sehat and Salam Sehat need to track medicine batches while keeping each pharmacy’s records separate.",
    },
    goal: {
      id: "Membantu petugas memeriksa kedaluwarsa obat dan mencatat penjualan di apotek masing-masing.",
      en: "Help staff check expiry dates and record sales at their own pharmacy.",
    },
    solution: {
      id: "Saya merancang diagram UML dan mengembangkan antarmuka untuk mengelola stok, memproses transaksi, dan membaca laporan penjualan. Setiap apotek memiliki data terpisah.",
      en: "I designed the UML diagrams and built the interface for inventory, checkout and sales reports. The two pharmacies keep separate records.",
    },
    features: {
      id: [
        "Manajemen obat dan stok per batch",
        "Pemantauan tanggal kedaluwarsa",
        "Transaksi kasir dan pemisahan data kedua apotek",
        "Dasbor dan laporan penjualan",
      ],
      en: [
        "Medicine inventory by batch",
        "Expiry tracking",
        "Checkout and separate records for each pharmacy",
        "Dashboard and sales reports",
      ],
    },
  },
  {
    slug: "klik-kantin",
    title: {
      id: "Klik Kantin",
      en: "Klik Kantin",
    },
    file: "klik-kantin-preview.webp",
    previewLabel: "UI Concept",
    category: "Mobile",
    year: "2026",
    role: "Mobile App Developer",
    collaboration: {
      id: "Tim",
      en: "Team",
    },
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Figma"],
    description: {
      en: "Students can order food from campus stalls before their break and collect it with a QR ticket.",
      id: "Mahasiswa bisa memesan makanan dari berbagai stan kantin sebelum jam istirahat, lalu mengambil pesanan dengan tiket QR.",
    },
    problem: {
      id: "Waktu istirahat yang singkat sering habis untuk mengantre di kantin.",
      en: "Long canteen queues can take up most of a short lunch break.",
    },
    goal: {
      id: "Memungkinkan pembeli memesan lebih awal dan mengambil makanan saat siap.",
      en: "Let customers order ahead and collect their meals when ready.",
    },
    solution: {
      en: "My team and I built Klik Kantin with Flutter and Firebase. Students choose meals on their phones and track their orders. Vendors manage the queue and update each order when it is ready for pickup.",
      id: "Bersama tim, saya mengembangkan Klik Kantin menggunakan Flutter dan Firebase. Pembeli memilih menu dari ponsel dan memantau pesanan. Penjual melihat antrean yang masuk dan memperbarui status ketika makanan siap diambil.",
    },
    features: {
      en: [
        "Multi-booth menu browsing with live item availability.",
        "Cart management and instant order status notifications.",
        "QR-code pickup ticket system for fast booth handoff.",
        "Vendor-side order queue view to pace kitchen preparation.",
      ],
      id: [
        "Daftar menu multi-stan dengan status ketersediaan langsung.",
        "Manajemen keranjang dan notifikasi status pesanan instan.",
        "Sistem tiket QR untuk pengambilan pesanan cepat di stan.",
        "Tampilan antrean pesanan bagi penjual agar persiapan lebih rapi.",
      ],
    },
  },
  {
    slug: "pieter-rentcar",
    title: {
      id: "Pieter RentCar",
      en: "Pieter RentCar",
    },
    file: "pieter-rentcar-preview.webp",
    previewLabel: "UI Concept",
    category: "Mobile",
    year: "2026",
    role: "Mobile & UI Developer",
    collaboration: {
      id: "Individu",
      en: "Solo",
    },
    stack: ["Flutter", "Dart", "REST API", "MySQL", "UI/UX Design"],
    description: {
      en: "Mobile car rental platform with real-time fleet availability, transparent daily pricing, and streamlined pickup scheduling.",
      id: "Aplikasi penyewaan mobil berbasis mobile dengan ketersediaan armada real-time, transparansi tarif harian, dan penjadwalan pengambilan unit.",
    },
    problem: {
      id: "Pemilik, karyawan, dan pelanggan memerlukan informasi ketersediaan mobil pada tanggal yang sama.",
      en: "Owners, staff and customers need a consistent view of vehicle availability for a given date.",
    },
    goal: {
      id: "Membantu pelanggan memilih mobil dan menghindari jadwal sewa yang bertabrakan.",
      en: "Help customers choose a vehicle and prevent conflicting reservations.",
    },
    solution: {
      en: "Pieter RentCar lets customers compare cars, check availability for their dates and see the rental cost before booking. Owners and staff use the same schedule to manage reservations.",
      id: "Di Pieter RentCar, pelanggan bisa membandingkan mobil, memilih tanggal, dan melihat biaya sewa sebelum memesan. Pemilik dan karyawan menggunakan jadwal yang sama untuk mengelola reservasi.",
    },
    features: {
      en: [
        "Filterable vehicle catalog by transmission, capacity, and daily rate.",
        "Interactive pickup & return date scheduler with instant cost calculation.",
        "Unit availability badges preventing double-bookings.",
        "Booking summary and digital rental agreement checklist.",
        "Owner, staff and customer roles",
      ],
      id: [
        "Filter katalog kendaraan berdasarkan transmisi, kapasitas, dan tarif harian.",
        "Penjadwalan tanggal ambil & kembali dengan kalkulasi biaya otomatis.",
        "Indikator ketersediaan unit untuk mencegah bentrok jadwal sewa.",
        "Ringkasan reservasi dan daftar periksa sewa digital.",
        "Akses untuk pemilik, karyawan, dan pelanggan",
      ],
    },
  },
  {
    slug: "check-gizi",
    title: {
      id: "Cek Gizi – Analisis Gizi MBG",
      en: "Cek Gizi – MBG Nutrition Analysis",
    },
    file: "check-gizi-preview.webp",
    previewLabel: "UI Concept",
    category: "Mobile",
    year: "2025",
    role: "Mobile Developer & Designer",
    collaboration: null,
    stack: ["Flutter", "Dart", "SQLite", "Material UI", "Figma"],
    description: {
      id: "Aplikasi untuk membaca komposisi gizi menu MBG, menghitung indeks massa tubuh, dan memperkirakan kebutuhan kalori.",
      en: "A mobile app for exploring the nutritional value of MBG meals, calculating BMI and estimating calorie needs.",
    },
    problem: {
      id: "Angka kalori saja belum menunjukkan komposisi zat gizi dalam satu menu.",
      en: "Calories alone reveal little about the nutrient balance of a meal.",
    },
    goal: {
      id: "Mempermudah pembacaan komposisi gizi dan kebutuhan energi harian.",
      en: "Make meal composition and daily energy needs easier to understand.",
    },
    solution: {
      en: "Check Gizi helps users build healthier daily eating habits by calculating Body Mass Index (BMI), estimating daily caloric needs, and visualizing macronutrient balance in an approachable mobile interface.",
      id: "Check Gizi membantu pengguna membangun pola makan sehat dengan menghitung Indeks Massa Tubuh (BMI), memperkirakan kebutuhan kalori harian, dan memvisualisasikan keseimbangan makronutrien.",
    },
    features: {
      en: [
        "Instant BMI calculator with personalized health category feedback.",
        "Daily calorie ring and macronutrient progress indicators.",
        "Local food nutrition reference for practical meal logging.",
        "Clean, distraction-free mobile dashboard built for daily check-ins.",
      ],
      id: [
        "Kalkulator BMI instan lengkap dengan kategori status kesehatan.",
        "Indikator progres kalori harian dan keseimbangan makronutrien.",
        "Referensi nutrisi makanan lokal untuk pencatatan makan praktis.",
        "Dashboard mobile bersih yang nyaman untuk pemantauan harian.",
      ],
    },
  },
  {
    slug: "tiny-predators",
    title: {
      id: "Tiny Predators – Game 2D",
      en: "Tiny Predators – 2D Game",
    },
    file: "tiny-predators-preview.webp",
    previewLabel: "Design Preview",
    category: "Game",
    year: "2026",
    role: "Game Developer & Designer",
    collaboration: {
      id: "Tim",
      en: "Team",
    },
    stack: ["Unity 2D", "C#", "2D Physics", "Sprite Animation", "Game Design"],
    description: {
      en: "Vibrant 2D underwater survival game built in Unity where a tiny fish eats smaller prey, dodges apex predators, and grows to rule the reef.",
      id: "Game survival bawah laut 2D penuh warna di Unity di mana ikan kecil memangsa ikan yang lebih kecil, menghindari predator besar, dan tumbuh menguasai terumbu karang.",
    },
    problem: {
      id: "Di terumbu karang, ukuran ikan menentukan mana yang bisa dimakan dan mana yang harus dihindari.",
      en: "On the reef, relative size determines which fish are prey and which are dangerous.",
    },
    goal: {
      id: "Membuat pemain terus menimbang kapan harus berburu dan kapan harus menghindar.",
      en: "Give players a reason to choose between chasing prey and escaping danger.",
    },
    solution: {
      en: "Tiny Predators is an arcade-style 2D underwater survival experience built with Unity and C#. Players navigate a lively coral reef as a small fish, hunting smaller sea creatures to level up their size while using quick dash bursts to evade larger, quirky ocean predators.",
      id: "Tiny Predators adalah game arcade survival bawah laut 2D yang dibuat menggunakan Unity dan C#. Pemain berpetualang di terumbu karang sebagai ikan kecil, memangsa ikan yang lebih kecil untuk naik level ukuran sambil menggunakan dash cepat untuk menghindari predator besar.",
    },
    features: {
      en: [
        "Size-based progression loop: eat smaller fish to grow and unlock higher tiers.",
        "Dynamic predator AI with patrol, chase, and alert-zone behaviors.",
        "Responsive 2D swimming physics with dash boost and bubble particle trails.",
        "Hand-crafted colorful underwater reef environment contrasting dark HUDs.",
      ],
      id: [
        "Sistem progresi berbasis ukuran: makan ikan kecil untuk tumbuh dan naik level.",
        "AI predator dinamis dengan perilaku patroli, mengejar, dan zona waspada.",
        "Fisika berenang 2D responsif dengan fitur dash boost dan efek gelembung.",
        "Lingkungan terumbu karang bawah laut yang cerah dan kontras.",
      ],
    },
  },
].sort((a, b) => b.year.localeCompare(a.year));
export type Project = (typeof projects)[number];

export function projectsByYear(category: string) {
  const groups = new Map<string, Project[]>();
  for (const project of projects) {
    if (category !== "All" && project.category !== category) continue;
    const group = groups.get(project.year);
    if (group) group.push(project);
    else groups.set(project.year, [project]);
  }
  return Array.from(groups);
}
