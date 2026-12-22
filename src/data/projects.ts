export const projects = [
  {
    slug: "web-bengkel-motor",
    title: {
      id: "Sistem Informasi Bengkel Motor",
      en: "Motorcycle Workshop System",
    },
    cover: "Bengkel Motor",
    file: "bengkel-motor.webp",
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
    cover: "Tata Tertib",
    file: "sistem-pelanggaran.webp",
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
      id: "Website PPDB Siswa",
      en: "Student Admissions Portal",
    },
    cover: "PPDB",
    file: "ppdb-siswa.webp",
    category: "Website",
    year: "2025",
    role: "Full-Stack Web Developer",
    collaboration: null,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL", "REST API"],
    description: {
      en: "End-to-end online student admission portal (PPDB) featuring multi-step registration, document verification, and real-time quota monitoring.",
      id: "Portal Penerimaan Peserta Didik Baru (PPDB) online dengan alur pendaftaran bertahap, verifikasi dokumen, dan pemantauan kuota secara real-time.",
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
      en: "PPDB Siswa streamlines the annual new-student enrollment process by enabling prospective students to register online, upload required academic documents, and track their verification status without long on-site queues.",
      id: "PPDB Siswa menyederhanakan proses pendaftaran siswa baru setiap tahun dengan memungkinkan calon siswa mendaftar secara online, mengunggah dokumen persyaratan, dan memantau status verifikasi tanpa antrean fisik.",
    },
    features: {
      en: [
        "Guided 3-step registration flow with NISN and track selection.",
        "Admin verification panel for validating uploaded transcripts and certificates.",
        "Live admission quota counter per study program.",
        "Printable registration proof and automated acceptance status updates.",
      ],
      id: [
        "Alur pendaftaran 3 tahap dengan validasi NISN dan pilihan jurusan.",
        "Panel verifikasi panitia untuk memeriksa dokumen rapor dan sertifikat.",
        "Penghitung kuota penerimaan secara langsung per program studi.",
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
    cover: "Prodi RPL",
    file: "prodi-rpl.webp",
    category: "Website",
    year: "2026",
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
    cover: "Apotek",
    file: "apotek.webp",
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
    cover: "Klik Kantin",
    file: "klik-kantin.webp",
    category: "Mobile",
    year: "2025",
    role: "Mobile App Developer",
    collaboration: {
      id: "Tim",
      en: "Team",
    },
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Figma"],
    description: {
      en: "Mobile food-ordering application for campus and school canteens allowing students to pre-order meals and skip break-time queues.",
      id: "Aplikasi pemesanan makanan kantin kampus/sekolah berbasis mobile agar mahasiswa dan siswa bisa memesan lebih awal tanpa antre saat jam istirahat.",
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
      en: "Klik Kantin solves crowded break-time canteen lines by letting students browse booth menus, customize orders, and receive a digital QR pickup ticket as soon as their meal is ready.",
      id: "Klik Kantin mengatasi antrean panjang di kantin saat jam istirahat dengan fitur jelajah menu per stan, kustomisasi pesanan, dan tiket QR digital ketika makanan siap diambil.",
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
    slug: "red-car",
    title: {
      id: "Red Car – Rental Mobil",
      en: "Red Car – Car Rental",
    },
    cover: "Red Car",
    file: "red-car.webp",
    category: "Mobile",
    year: "2025",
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
      en: "Rental Mobil simplifies vehicle booking for travelers and local customers by presenting verified fleet specifications, transparent 24-hour rates, and date-based reservation management directly on mobile.",
      id: "Rental Mobil mempermudah pemesanan kendaraan dengan menampilkan spesifikasi armada terverifikasi, tarif sewa 24 jam yang transparan, dan manajemen reservasi berbasis tanggal langsung dari ponsel.",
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
    cover: "Cek Gizi",
    file: "check-gizi.webp",
    category: "Mobile",
    year: "2026",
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
    cover: "Tiny Predators",
    file: "tiny-predators.webp",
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
];
export type Project = (typeof projects)[number];
