export type ProjectCategory =
  | "WEB DEVELOPMENT"
  | "MOBILE DEVELOPMENT"
  | "GAME DEVELOPMENT";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  category: ProjectCategory;
  shortTag: LocalizedText;
  description: LocalizedText;
  longDescription: LocalizedText;
  highlights: {
    en: string[];
    id: string[];
  };
  architecture: LocalizedText;
  stack: string[];
  thumbnail: string;
  year: string;
  role: string;
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export interface TechGroup {
  id: string;
  label: string;
  code: string;
  description: LocalizedText;
  items: {
    name: string;
    tag: string;
    iconKey: string;
  }[];
}

export interface TimelineEntry {
  id: string;
  track: "EDUCATION_LOG" | "CAREER_JOURNEY" | "ACHIEVEMENT_DATABASE";
  period: string;
  title: LocalizedText;
  organization: string;
  location: string;
  status: string;
  summary: LocalizedText;
  tags: string[];
}

export const OPERATOR_METADATA = [
  { key: "OPERATOR_ID", value: "PIETER_ALVA" },
  { key: "ROLE", value: "SOFTWARE_ENGINEERING_STUDENT" },
  { key: "SPECIALIZATION", value: "WEB + MOBILE + GAME DEVELOPMENT" },
  { key: "LOCATION", value: "SURAKARTA, INDONESIA" },
  { key: "STATUS", value: "OPEN_TO_OPPORTUNITIES", highlight: true },
];

export const NAV_ITEMS = [
  { id: "core-sys", label: "CORE_SYS", href: "/#core-sys" },
  { id: "project-archive", label: "PROJECT_ARCHIVE", href: "/#project-archive" },
  { id: "tech-stack", label: "TECH_STACK", href: "/#tech-stack" },
  { id: "bio-data", label: "BIO_DATA", href: "/#bio-data" },
  { id: "education", label: "EDUCATION", href: "/#education" },
  { id: "comms", label: "COMMS", href: "/#comms" },
];

export const BIO_DATA = {
  fullName: "Pieter Alva Pradana",
  codename: "PIETER // DIGITAL ARCHITECT",
  tagline: "DESIGN. DEVELOP. INNOVATE.",
  originStory: {
    en: "My engineering mindset was forged in the workshop before it ever touched a compiler. Studying Mechanical Engineering at SMK Katolik Santo Mikael Surakarta taught me precision, systematic troubleshooting, and how physical mechanisms fit together under real-world tolerances.",
    id: "Pola pikir rekayasa saya ditempa di bengkel mesin sebelum menyentuh compiler. Belajar Teknik Mesin di SMK Katolik Santo Mikael Surakarta melatih ketelitian, pemecahan masalah yang sistematis, dan pemahaman bagaimana komponen bekerja dalam sistem nyata.",
  },
  transitionStory: {
    en: "Transitioning into Software Engineering at Universitas Pignatelli Triputra expanded that mechanical discipline into digital architecture. Today, I apply the same structured problem-solving to full-stack web platforms, cross-platform mobile applications, and interactive 2D games.",
    id: "Melanjutkan studi ke S1 Rekayasa Perangkat Lunak di Universitas Pignatelli Triputra memperluas disiplin teknik tersebut ke arsitektur digital. Kini, saya menerapkan pendekatan terstruktur yang sama untuk membangun sistem web full-stack, aplikasi mobile, dan game 2D interaktif.",
  },
  interests: {
    en: [
      "Full-Stack Web Architecture & Developer Tooling",
      "Human-Centered Mobile Product Engineering",
      "2D Game Mechanics & Interactive Worlds in Unity",
      "Clean UI Systems & Terminal-Inspired Interfaces",
    ],
    id: [
      "Arsitektur Web Full-Stack & Developer Tooling",
      "Pengembangan Aplikasi Mobile yang Berpusat pada Pengguna",
      "Mekanika Game 2D & Dunia Interaktif di Unity",
      "Sistem UI yang Bersih & Antarmuka Bergaya Terminal",
    ],
  },
  strengths: {
    en: [
      "Analytical systems thinking rooted in mechanical & software engineering",
      "Rapid prototyping from Figma wireframes to production code",
      "Cross-domain adaptability across web, mobile, and game engines",
      "Detail-oriented UI craft and maintainable TypeScript codebases",
    ],
    id: [
      "Pemikiran analitis sistem yang berakar dari teknik mesin & perangkat lunak",
      "Prototyping cepat dari wireframe Figma hingga kode siap produksi",
      "Adaptif lintas platform: web, aplikasi mobile, dan game engine",
      "Teliti terhadap detail UI/UX dan kode TypeScript yang terstruktur",
    ],
  },
};

export const TECH_STACK: TechGroup[] = [
  {
    id: "backend",
    label: "BACKEND",
    code: "MOD_01 // SERVER_CORE",
    description: {
      en: "API design, server-side business logic, authentication, and data validation.",
      id: "Perancangan API, logika bisnis server, autentikasi, dan validasi data.",
    },
    items: [
      { name: "Node.js", tag: "Runtime", iconKey: "server" },
      { name: "Laravel / PHP", tag: "MVC Framework", iconKey: "layers" },
      { name: "Next.js API / Server Actions", tag: "Fullstack", iconKey: "cpu" },
      { name: "RESTful APIs", tag: "Architecture", iconKey: "network" },
    ],
  },
  {
    id: "frontend",
    label: "FRONTEND",
    code: "MOD_02 // INTERFACE_LAYER",
    description: {
      en: "Responsive interfaces, component systems, and motion-driven web experiences.",
      id: "Antarmuka responsif, sistem komponen, dan pengalaman web interaktif.",
    },
    items: [
      { name: "TypeScript", tag: "Typed JS", iconKey: "code" },
      { name: "React & Next.js", tag: "App Router", iconKey: "atom" },
      { name: "Tailwind CSS", tag: "Design System", iconKey: "palette" },
      { name: "Motion", tag: "Animations", iconKey: "sparkles" },
    ],
  },
  {
    id: "mobile",
    label: "MOBILE DEVELOPMENT",
    code: "MOD_03 // HANDHELD_RUNTIME",
    description: {
      en: "Cross-platform mobile apps focused on everyday utility and smooth UX.",
      id: "Aplikasi mobile lintas platform dengan fokus kegunaan nyata dan UX mulus.",
    },
    items: [
      { name: "Flutter", tag: "Cross-Platform", iconKey: "smartphone" },
      { name: "Dart", tag: "Language", iconKey: "terminal" },
      { name: "React Native", tag: "Mobile UI", iconKey: "tablet" },
      { name: "Firebase SDK", tag: "Realtime Sync", iconKey: "flame" },
    ],
  },
  {
    id: "database",
    label: "DATABASE",
    code: "MOD_04 // DATA_VAULT",
    description: {
      en: "Relational schemas, query optimization, and cloud-hosted data stores.",
      id: "Skema relasional, optimasi kueri, dan penyimpanan data berbasis cloud.",
    },
    items: [
      { name: "MySQL", tag: "Relational", iconKey: "database" },
      { name: "PostgreSQL", tag: "Relational", iconKey: "hard-drive" },
      { name: "Cloud Firestore", tag: "NoSQL", iconKey: "cloud" },
      { name: "SQLite", tag: "Embedded", iconKey: "file-code" },
    ],
  },
  {
    id: "uiux",
    label: "UI/UX DESIGN",
    code: "MOD_05 // VISUAL_CRAFT",
    description: {
      en: "Wireframing, interactive prototyping, and cohesive visual identity systems.",
      id: "Wireframing, prototyping interaktif, dan sistem identitas visual.",
    },
    items: [
      { name: "Figma", tag: "Prototyping", iconKey: "figma" },
      { name: "Design Systems", tag: "Tokens & Grids", iconKey: "layout" },
      { name: "User Flows", tag: "UX Research", iconKey: "git-branch" },
      { name: "2D Game Art Direction", tag: "Unity Assets", iconKey: "gamepad" },
    ],
  },
  {
    id: "tools",
    label: "TOOLS & DEPLOYMENT",
    code: "MOD_06 // OPS_PIPELINE",
    description: {
      en: "Version control, game engines, cloud hosting, and CI-ready workflows.",
      id: "Kontrol versi, game engine, hosting cloud, dan alur kerja modern.",
    },
    items: [
      { name: "Git & GitHub", tag: "Version Control", iconKey: "git-commit" },
      { name: "Unity Engine (C#)", tag: "2D Game Dev", iconKey: "gamepad-2" },
      { name: "Vercel", tag: "Edge Deploy", iconKey: "rocket" },
      { name: "VS Code & Postman", tag: "Dev Tooling", iconKey: "wrench" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "1",
    slug: "web-bengkel-motor",
    code: "PRJ_01 // WEB_SYS",
    title: "Web Bengkel Motor",
    category: "WEB DEVELOPMENT",
    shortTag: {
      en: "Workshop & Service Management",
      id: "Manajemen Bengkel & Servis",
    },
    description: {
      en: "Digital workshop management platform for motorcycle service queuing, spare-part inventory tracking, mechanic assignment, and automated billing.",
      id: "Platform manajemen bengkel motor berbasis web untuk antrean servis, pelacakan stok suku cadang, penugasan mekanik, dan pembuatan nota otomatis.",
    },
    longDescription: {
      en: "Web Bengkel Motor modernizes daily motorcycle workshop operations by replacing paper service logs with a unified web dashboard. Front-desk staff can register incoming vehicles, assign mechanics to service bays, track spare-part stock in real time, and generate transparent digital invoices for customers.",
      id: "Web Bengkel Motor memodernisasi operasional bengkel harian dengan menggantikan catatan kertas menjadi dashboard web terpadu. Staf dapat mencatat kendaraan masuk, menugaskan mekanik, memantau stok suku cadang secara real-time, dan mencetak nota digital.",
    },
    highlights: {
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
    architecture: {
      en: "Built around a modular MVC web architecture with relational database tables linking customers, motorcycles, work orders, mechanics, and spare-part line items.",
      id: "Dibangun dengan arsitektur web MVC modular dan relasi database terstruktur antara pelanggan, kendaraan, order servis, mekanik, dan item suku cadang.",
    },
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    thumbnail: "/images/projects/web-bengkel-motor.svg",
    year: "2025",
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/PieterAlva/web-bengkel-motor",
    liveUrl: "https://web-bengkel-motor.demo.vercel.app",
  },
  {
    id: "2",
    slug: "sistem-pelanggaran",
    code: "PRJ_02 // EDU_SYS",
    title: "Sistem Pelanggaran",
    category: "WEB DEVELOPMENT",
    shortTag: {
      en: "Student Discipline & Analytics",
      id: "Kedisiplinan & Analitik Siswa",
    },
    description: {
      en: "School discipline management system for recording student rule violations, calculating cumulative points, and coordinating counseling follow-ups.",
      id: "Sistem manajemen kedisiplinan sekolah untuk mencatat pelanggaran tata tertib siswa, menghitung akumulasi poin, dan memantau tindak lanjut bimbingan konseling.",
    },
    longDescription: {
      en: "Sistem Pelanggaran empowers teachers and student affairs (BK) teams to log discipline records transparently, monitor monthly behavioral trends, and trigger timely counseling interventions before points reach critical thresholds.",
      id: "Sistem Pelanggaran membantu guru dan tim Bimbingan Konseling (BK) mencatat riwayat pelanggaran secara transparan, memantau tren bulanan, serta mengambil langkah pembinaan sebelum poin mencapai batas kritis.",
    },
    highlights: {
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
    architecture: {
      en: "Structured with normalized student, violation-category, point-ledger, and counseling-resolution entities backed by server-side validation.",
      id: "Dirancang dengan entitas siswa, kategori pelanggaran, log poin, dan tindak lanjut konseling yang ternormalisasi dan tervalidasi di sisi server.",
    },
    stack: ["PHP", "Laravel", "MySQL", "Chart.js", "Bootstrap / Tailwind"],
    thumbnail: "/images/projects/sistem-pelanggaran.svg",
    year: "2025",
    role: "Lead Web Developer",
    githubUrl: "https://github.com/PieterAlva/sistem-pelanggaran",
    liveUrl: "https://sistem-pelanggaran.demo.vercel.app",
  },
  {
    id: "3",
    slug: "ppdb-siswa",
    code: "PRJ_03 // ADMISSION_PORTAL",
    title: "PPDB Siswa",
    category: "WEB DEVELOPMENT",
    shortTag: {
      en: "Online Student Admissions",
      id: "Portal Pendaftaran Siswa Baru",
    },
    description: {
      en: "End-to-end online student admission portal (PPDB) featuring multi-step registration, document verification, and real-time quota monitoring.",
      id: "Portal Penerimaan Peserta Didik Baru (PPDB) online dengan alur pendaftaran bertahap, verifikasi dokumen, dan pemantauan kuota secara real-time.",
    },
    longDescription: {
      en: "PPDB Siswa streamlines the annual new-student enrollment process by enabling prospective students to register online, upload required academic documents, and track their verification status without long on-site queues.",
      id: "PPDB Siswa menyederhanakan proses pendaftaran siswa baru setiap tahun dengan memungkinkan calon siswa mendaftar secara online, mengunggah dokumen persyaratan, dan memantau status verifikasi tanpa antrean fisik.",
    },
    highlights: {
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
    architecture: {
      en: "Designed with clear state transitions (Submitted -> Verified -> Accepted) and secure file upload handling for student admission documents.",
      id: "Dirancang dengan alur status terstruktur (Terdaftar -> Terverifikasi -> Diterima) dan penanganan unggahan berkas dokumen pendaftaran.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL", "REST API"],
    thumbnail: "/images/projects/ppdb-siswa.svg",
    year: "2025",
    role: "Full-Stack Web Developer",
    githubUrl: "https://github.com/PieterAlva/ppdb-siswa",
    liveUrl: "https://ppdb-siswa.demo.vercel.app",
  },
  {
    id: "4",
    slug: "website-prodi-rpl",
    code: "PRJ_04 // ACADEMIC_WEB",
    title: "Website Program Studi RPL",
    category: "WEB DEVELOPMENT",
    shortTag: {
      en: "Software Engineering Dept. Portal",
      id: "Website Program Studi RPL",
    },
    description: {
      en: "Official-style academic showcase website for the Software Engineering (RPL) study program highlighting curriculum, labs, and student works.",
      id: "Situs web resmi program studi Rekayasa Perangkat Lunak (RPL) yang menampilkan kurikulum, fasilitas laboratorium, profil dosen, dan karya mahasiswa.",
    },
    longDescription: {
      en: "Website Program Studi RPL presents the identity, curriculum roadmap, faculty profiles, and laboratory facilities of the Software Engineering department in a modern, accessible web experience tailored for prospective students and industry partners.",
      id: "Website Program Studi RPL menyajikan identitas, peta kurikulum, profil pengajar, dan fasilitas laboratorium jurusan Rekayasa Perangkat Lunak dalam tampilan web modern bagi calon mahasiswa maupun mitra industri.",
    },
    highlights: {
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
    architecture: {
      en: "Component-driven frontend architecture with structured content schemas for courses, lecturers, lab facilities, and departmental announcements.",
      id: "Arsitektur frontend berbasis komponen dengan skema konten terstruktur untuk mata kuliah, dosen, fasilitas lab, dan pengumuman.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    thumbnail: "/images/projects/website-prodi-rpl.svg",
    year: "2026",
    role: "Frontend & UI Engineer",
    githubUrl: "https://github.com/PieterAlva/website-prodi-rpl",
    liveUrl: "https://prodi-rpl.demo.vercel.app",
  },
  {
    id: "5",
    slug: "capstone-sistem-informasi-apotek",
    code: "PRJ_05 // PHARMACY_SYS",
    title: "Capstone Project: Sistem Informasi Apotek",
    category: "WEB DEVELOPMENT",
    shortTag: {
      en: "Pharmacy & Prescription System",
      id: "Sistem Informasi & Kasir Apotek",
    },
    description: {
      en: "Capstone web information system for pharmacy operations covering medicine inventory, batch expiry tracking, prescription processing, and point-of-sale billing.",
      id: "Proyek Capstone sistem informasi apotek berbasis web yang mencakup manajemen stok obat, pelacakan batch & kedaluwarsa, verifikasi resep, dan kasir POS.",
    },
    longDescription: {
      en: "Capstone Project Sistem Informasi Apotek is a comprehensive web-based pharmacy management platform engineered to streamline medicine stock control, supplier procurement, prescription verification, and cashier transactions with accurate batch and expiration date tracking.",
      id: "Capstone Project Sistem Informasi Apotek adalah platform manajemen apotek berbasis web yang dirancang untuk mempermudah kontrol stok obat, pengadaan supplier, verifikasi resep dokter, dan transaksi kasir dengan pelacakan batch serta tanggal kedaluwarsa.",
    },
    highlights: {
      en: [
        "Real-time medicine inventory ledger with batch number & expiry-date alerts.",
        "Integrated Point-of-Sale (POS) cashier module and digital receipt generation.",
        "Prescription & pharmacist verification workflow with dosage notes.",
        "Supplier restocking records and daily/monthly sales analytics reports.",
      ],
      id: [
        "Manajemen stok obat real-time lengkap dengan nomor batch & peringatan kedaluwarsa.",
        "Modul kasir Point-of-Sale (POS) terintegrasi dengan cetak struk digital.",
        "Alur verifikasi resep dan catatan dosis untuk apoteker.",
        "Pencatatan restock supplier serta laporan penjualan harian dan bulanan.",
      ],
    },
    architecture: {
      en: "Built with a relational schema connecting medicine SKUs, stock batches, suppliers, prescriptions, and sales transactions with role-based access for pharmacists and cashiers.",
      id: "Dibangun dengan skema relasional yang menghubungkan SKU obat, batch stok, supplier, resep, dan transaksi penjualan dengan akses berbasis peran.",
    },
    stack: ["Next.js", "TypeScript", "Laravel / REST API", "MySQL", "Tailwind CSS"],
    thumbnail: "/images/projects/sistem-informasi-apotek.svg",
    year: "2026",
    role: "Full-Stack Capstone Developer",
    githubUrl: "https://github.com/PieterAlva/sistem-informasi-apotek",
    liveUrl: "https://sistem-informasi-apotek.demo.vercel.app",
  },
  {
    id: "6",
    slug: "klik-kantin",
    code: "PRJ_06 // MOBILE_COMMERCE",
    title: "Klik Kantin",
    category: "MOBILE DEVELOPMENT",
    shortTag: {
      en: "Smart Campus Canteen App",
      id: "Aplikasi Pemesanan Kantin",
    },
    description: {
      en: "Mobile food-ordering application for campus and school canteens allowing students to pre-order meals and skip break-time queues.",
      id: "Aplikasi pemesanan makanan kantin kampus/sekolah berbasis mobile agar mahasiswa dan siswa bisa memesan lebih awal tanpa antre saat jam istirahat.",
    },
    longDescription: {
      en: "Klik Kantin solves crowded break-time canteen lines by letting students browse booth menus, customize orders, and receive a digital QR pickup ticket as soon as their meal is ready.",
      id: "Klik Kantin mengatasi antrean panjang di kantin saat jam istirahat dengan fitur jelajah menu per stan, kustomisasi pesanan, dan tiket QR digital ketika makanan siap diambil.",
    },
    highlights: {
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
    architecture: {
      en: "Built as a cross-platform mobile client synced with real-time order state updates and structured menu/transaction collections.",
      id: "Dibangun sebagai aplikasi mobile lintas platform dengan sinkronisasi status pesanan real-time dan koleksi menu/transaksi terstruktur.",
    },
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Figma"],
    thumbnail: "/images/projects/klik-kantin.svg",
    year: "2025",
    role: "Mobile App Developer",
    githubUrl: "https://github.com/PieterAlva/klik-kantin",
    liveUrl: "https://klik-kantin.demo.vercel.app",
  },
  {
    id: "7",
    slug: "rental-mobil",
    code: "PRJ_07 // MOBILE_BOOKING",
    title: "Rental Mobil",
    category: "MOBILE DEVELOPMENT",
    shortTag: {
      en: "Vehicle Fleet & Booking App",
      id: "Aplikasi Sewa & Armada Mobil",
    },
    description: {
      en: "Mobile car rental platform with real-time fleet availability, transparent daily pricing, and streamlined pickup scheduling.",
      id: "Aplikasi penyewaan mobil berbasis mobile dengan ketersediaan armada real-time, transparansi tarif harian, dan penjadwalan pengambilan unit.",
    },
    longDescription: {
      en: "Rental Mobil simplifies vehicle booking for travelers and local customers by presenting verified fleet specifications, transparent 24-hour rates, and date-based reservation management directly on mobile.",
      id: "Rental Mobil mempermudah pemesanan kendaraan dengan menampilkan spesifikasi armada terverifikasi, tarif sewa 24 jam yang transparan, dan manajemen reservasi berbasis tanggal langsung dari ponsel.",
    },
    highlights: {
      en: [
        "Filterable vehicle catalog by transmission, capacity, and daily rate.",
        "Interactive pickup & return date scheduler with instant cost calculation.",
        "Unit availability badges preventing double-bookings.",
        "Booking summary and digital rental agreement checklist.",
      ],
      id: [
        "Filter katalog kendaraan berdasarkan transmisi, kapasitas, dan tarif harian.",
        "Penjadwalan tanggal ambil & kembali dengan kalkulasi biaya otomatis.",
        "Indikator ketersediaan unit untuk mencegah bentrok jadwal sewa.",
        "Ringkasan reservasi dan daftar periksa sewa digital.",
      ],
    },
    architecture: {
      en: "Clean state-managed mobile UI paired with a REST API and relational booking ledger to enforce date-range availability constraints.",
      id: "Antarmuka mobile dengan manajemen state yang rapi terhubung ke REST API dan database relasional untuk validasi jadwal sewa.",
    },
    stack: ["Flutter", "Dart", "REST API", "MySQL", "UI/UX Design"],
    thumbnail: "/images/projects/rental-mobil.svg",
    year: "2025",
    role: "Mobile & UI Developer",
    githubUrl: "https://github.com/PieterAlva/rental-mobil",
    liveUrl: "https://rental-mobil.demo.vercel.app",
  },
  {
    id: "8",
    slug: "check-gizi",
    code: "PRJ_08 // HEALTH_MOBILE",
    title: "Check Gizi",
    category: "MOBILE DEVELOPMENT",
    shortTag: {
      en: "Nutrition & BMI Companion",
      id: "Aplikasi Analisis Gizi & BMI",
    },
    description: {
      en: "Personal health and nutrition tracking mobile app featuring BMI calculation, daily calorie rings, and balanced meal analysis.",
      id: "Aplikasi mobile pemantau kesehatan & nutrisi pribadi dengan fitur perhitungan BMI, target kalori harian, dan analisis keseimbangan gizi.",
    },
    longDescription: {
      en: "Check Gizi helps users build healthier daily eating habits by calculating Body Mass Index (BMI), estimating daily caloric needs, and visualizing macronutrient balance in an approachable mobile interface.",
      id: "Check Gizi membantu pengguna membangun pola makan sehat dengan menghitung Indeks Massa Tubuh (BMI), memperkirakan kebutuhan kalori harian, dan memvisualisasikan keseimbangan makronutrien.",
    },
    highlights: {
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
    architecture: {
      en: "Offline-friendly local storage combined with responsive nutrition calculation utilities and visual progress rings.",
      id: "Penyimpanan lokal yang ramah offline dipadukan dengan utilitas perhitungan nutrisi dan indikator visual progres harian.",
    },
    stack: ["Flutter", "Dart", "SQLite", "Material UI", "Figma"],
    thumbnail: "/images/projects/check-gizi.svg",
    year: "2026",
    role: "Mobile Developer & Designer",
    githubUrl: "https://github.com/PieterAlva/check-gizi",
    liveUrl: "https://check-gizi.demo.vercel.app",
  },
  {
    id: "9",
    slug: "tiny-predators",
    code: "PRJ_09 // UNITY_2D_GAME",
    title: "Tiny Predators",
    category: "GAME DEVELOPMENT",
    shortTag: {
      en: "2D Underwater Survival Game",
      id: "Game Survival Bawah Laut 2D",
    },
    description: {
      en: "Vibrant 2D underwater survival game built in Unity where a tiny fish eats smaller prey, dodges apex predators, and grows to rule the reef.",
      id: "Game survival bawah laut 2D penuh warna di Unity di mana ikan kecil memangsa ikan yang lebih kecil, menghindari predator besar, dan tumbuh menguasai terumbu karang.",
    },
    longDescription: {
      en: "Tiny Predators is an arcade-style 2D underwater survival experience built with Unity and C#. Players navigate a lively coral reef as a small fish, hunting smaller sea creatures to level up their size while using quick dash bursts to evade larger, quirky ocean predators.",
      id: "Tiny Predators adalah game arcade survival bawah laut 2D yang dibuat menggunakan Unity dan C#. Pemain berpetualang di terumbu karang sebagai ikan kecil, memangsa ikan yang lebih kecil untuk naik level ukuran sambil menggunakan dash cepat untuk menghindari predator besar.",
    },
    highlights: {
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
    architecture: {
      en: "Engineered in Unity 2D using C# scriptable fish profiles, modular spawner waves, 2D rigidbody movement, and an event-driven score/growth HUD.",
      id: "Dikembangkan di Unity 2D menggunakan C# ScriptableObject untuk profil ikan, sistem spawner gelombang modular, fisika Rigidbody 2D, dan HUD skor berbasis event.",
    },
    stack: ["Unity 2D", "C#", "2D Physics", "Sprite Animation", "Game Design"],
    thumbnail: "/images/projects/tiny-predators.svg",
    year: "2026",
    role: "Game Developer & Designer",
    githubUrl: "https://github.com/PieterAlva/tiny-predators",
    liveUrl: "https://tiny-predators.demo.vercel.app",
    featured: true,
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "edu-upitra",
    track: "EDUCATION_LOG",
    period: "2024 — PRESENT",
    title: {
      en: "B.Sc. in Software Engineering (Rekayasa Perangkat Lunak)",
      id: "S1 Rekayasa Perangkat Lunak (Software Engineering)",
    },
    organization: "Universitas Pignatelli Triputra",
    location: "Surakarta, Indonesia",
    status: "ACTIVE // CURRENT",
    summary: {
      en: "Focusing on full-stack web engineering, mobile application development, database architecture, and interactive 2D game development.",
      id: "Berfokus pada pengembangan web full-stack, aplikasi mobile, arsitektur basis data, dan pengembangan game 2D interaktif.",
    },
    tags: ["Software Engineering", "Web & Mobile", "Algorithms", "Unity 2D"],
  },
  {
    id: "edu-mikael",
    track: "EDUCATION_LOG",
    period: "2021 — 2024",
    title: {
      en: "Vocational High School — Mechanical Engineering",
      id: "SMK — Jurusan Teknik Mesin",
    },
    organization: "SMK Katolik Santo Mikael Surakarta",
    location: "Surakarta, Indonesia",
    status: "COMPLETED // FOUNDATION",
    summary: {
      en: "Developed precision engineering discipline, CAD/technical blueprint reading, and structured mechanical troubleshooting — the foundation for my transition into software architecture.",
      id: "Membangun disiplin rekayasa presisi, pembacaan gambar teknik/CAD, dan pemecahan masalah mekanis yang menjadi fondasi transisi menuju arsitektur perangkat lunak.",
    },
    tags: ["Mechanical Engineering", "Precision Systems", "CAD", "Problem Solving"],
  },
  {
    id: "career-lab-upitra",
    track: "CAREER_JOURNEY",
    period: "SEP — DEC 2026",
    title: {
      en: "Student Staff — Campus Laboratory",
      id: "Student Staff Laboratorium Kampus",
    },
    organization: "Universitas Pignatelli Triputra (UPITRA)",
    location: "Surakarta, Indonesia",
    status: "ACTIVE // STAFF",
    summary: {
      en: "Supporting campus software engineering laboratory operations, technical equipment readiness, and student practical sessions.",
      id: "Mendukung operasional laboratorium komputer kampus, kesiapan perangkat teknis, dan kelancaran kegiatan praktikum mahasiswa.",
    },
    tags: ["Lab Operations", "Technical Support", "UPITRA"],
  },
  {
    id: "career-atmi",
    track: "CAREER_JOURNEY",
    period: "JUL — SEP 2023",
    title: {
      en: "Industrial Internship",
      id: "Praktik Kerja Lapangan (Magang Industri)",
    },
    organization: "PT. ATMI IGI Surakarta",
    location: "Surakarta, Indonesia",
    status: "COMPLETED",
    summary: {
      en: "Completed industrial manufacturing and engineering internship during vocational high school, strengthening precision workflow discipline and teamwork.",
      id: "Menyelesaikan program magang industri manufaktur dan rekayasa selama masa SMK, memperkuat kedisiplinan kerja presisi dan kolaborasi tim.",
    },
    tags: ["Industrial Practice", "Precision Engineering", "Teamwork"],
  },
  {
    id: "ach-org-roles",
    track: "ACHIEVEMENT_DATABASE",
    period: "2022 — PRESENT",
    title: {
      en: "Campus & Student Leadership Organizations",
      id: "Pengalaman Organisasi & Kepemimpinan",
    },
    organization: "BEM UPITRA · KMK Santo Pignatelli · SMK Santo Mikael",
    location: "Surakarta, Indonesia",
    status: "VERIFIED",
    summary: {
      en: "Active in student leadership & campus communities: Ketua Campus Ministry SMK Santo Mikael, Anggota BEM UPITRA (Divisi Eksternal), Koordinator Divisi PPI & Anggota HUMAS KMK Santo Pignatelli, Anggota ISKS 39 & UKM Badminton (Divisi Perkap).",
      id: "Aktif dalam kepemimpinan & komunitas mahasiswa: Ketua Campus Ministry SMK Santo Mikael, Anggota BEM UPITRA (Divisi Eksternal), Koordinator Divisi PPI & Anggota HUMAS KMK Santo Pignatelli, serta Anggota ISKS 39 & UKM Badminton (Divisi Perkap).",
    },
    tags: ["Leadership", "BEM UPITRA", "Public Relations", "Team Coordination"],
  },
  {
    id: "ach-certs",
    track: "ACHIEVEMENT_DATABASE",
    period: "CERTIFICATIONS",
    title: {
      en: "Technical & Industry Certifications",
      id: "Sertifikasi Teknis & Program Industri",
    },
    organization: "Gemini Impact Campus · SAP · ASEAN Foundation",
    location: "Surakarta, Indonesia",
    status: "VERIFIED",
    summary: {
      en: "Completed programs & certifications including Gemini Impact Campus, AI Ready ASEAN Foundation, AI Hour Of Code, SAP University Program, AI & Optimization in Service Delivery, UI/UX Design Introduction, and Introduction to UX Research.",
      id: "Menyelesaikan berbagai program & sertifikasi seperti Gemini Impact Campus, AI Ready ASEAN Foundation, AI Hour Of Code, SAP University Program, AI & Optimization in Service Delivery, UI/UX Design Introduction, dan Introduction to UX Research.",
    },
    tags: ["Gemini Impact", "SAP Program", "UI/UX Research", "AI Ready ASEAN"],
  },
];

export const COMMS_LINKS = {
  email: "alvapradana1234@gmail.com",
  whatsapp: "https://wa.me/6289691803389",
  whatsappDisplay: "089691803389",
  instagram: "https://www.instagram.com/ptrlvaprdna_/",
  instagramHandle: "@ptrlvaprdna_",
  github: "https://github.com/PieterAlva",
  linkedin: "https://www.linkedin.com/in/pieter-alva-pradana-7135a7324/",
  cvUrl: "/CV-Pieter-Alva-Pradana.pdf",
};
