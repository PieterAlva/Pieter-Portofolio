export type ProjectCategory =
  | "WEB DEVELOPMENT"
  | "MOBILE DEVELOPMENT"
  | "GAME DEVELOPMENT";

export interface ProjectItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  category: ProjectCategory;
  shortTag: string;
  description: string;
  longDescription: string;
  highlights: string[];
  architecture: string;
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
  description: string;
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
  title: string;
  organization: string;
  location: string;
  status: string;
  summary: string;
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
  originStory:
    "My engineering mindset was forged in the workshop before it ever touched a compiler. Studying Mechanical Engineering at SMK Katolik Santo Mikael Surakarta taught me precision, systematic troubleshooting, and how physical mechanisms fit together under real-world tolerances.",
  transitionStory:
    "Transitioning into Software Engineering at Universitas Pignatelli Triputra expanded that mechanical discipline into digital architecture. Today, I apply the same structured problem-solving to full-stack web platforms, cross-platform mobile applications, and interactive 2D games.",
  interests: [
    "Full-Stack Web Architecture & Developer Tooling",
    "Human-Centered Mobile Product Engineering",
    "2D Game Mechanics & Interactive Worlds in Unity",
    "Clean UI Systems & Terminal-Inspired Interfaces",
  ],
  strengths: [
    "Analytical systems thinking rooted in mechanical & software engineering",
    "Rapid prototyping from Figma wireframes to production code",
    "Cross-domain adaptability across web, mobile, and game engines",
    "Detail-oriented UI craft and maintainable TypeScript codebases",
  ],
};

export const TECH_STACK: TechGroup[] = [
  {
    id: "backend",
    label: "BACKEND",
    code: "MOD_01 // SERVER_CORE",
    description: "API design, server-side business logic, authentication, and data validation.",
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
    description: "Responsive interfaces, component systems, and motion-driven web experiences.",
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
    description: "Cross-platform mobile apps focused on everyday utility and smooth UX.",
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
    description: "Relational schemas, query optimization, and cloud-hosted data stores.",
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
    description: "Wireframing, interactive prototyping, and cohesive visual identity systems.",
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
    description: "Version control, game engines, cloud hosting, and CI-ready workflows.",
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
    shortTag: "Workshop & Service Management",
    description:
      "Digital workshop management platform for motorcycle service queuing, spare-part inventory tracking, mechanic assignment, and automated billing.",
    longDescription:
      "Web Bengkel Motor modernizes daily motorcycle workshop operations by replacing paper service logs with a unified web dashboard. Front-desk staff can register incoming vehicles, assign mechanics to service bays, track spare-part stock in real time, and generate transparent digital invoices for customers.",
    highlights: [
      "Real-time service bay queue and repair status tracking (Queue, In-Bay, Done).",
      "Spare-part inventory ledger with automatic stock deduction per work order.",
      "Customer service history lookup by license plate number.",
      "Automated digital invoice generation and daily revenue summaries.",
    ],
    architecture:
      "Built around a modular MVC web architecture with relational database tables linking customers, motorcycles, work orders, mechanics, and spare-part line items.",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    thumbnail: "/images/projects/web-bengkel-motor.svg",
    year: "2025",
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/pieteralva/web-bengkel-motor",
    liveUrl: "https://web-bengkel-motor.demo.vercel.app",
  },
  {
    id: "2",
    slug: "sistem-pelanggaran",
    code: "PRJ_02 // EDU_SYS",
    title: "Sistem Pelanggaran",
    category: "WEB DEVELOPMENT",
    shortTag: "Student Discipline & Analytics",
    description:
      "School discipline management system for recording student rule violations, calculating cumulative points, and coordinating counseling follow-ups.",
    longDescription:
      "Sistem Pelanggaran empowers teachers and student affairs (BK) teams to log discipline records transparently, monitor monthly behavioral trends, and trigger timely counseling interventions before points reach critical thresholds.",
    highlights: [
      "Role-based access for administrators, homeroom teachers, and counselors.",
      "Automated point accumulation and severity threshold notifications.",
      "Monthly behavioral analytics dashboard with visual trend breakdowns.",
      "Exportable student discipline reports for parent-teacher consultations.",
    ],
    architecture:
      "Structured with normalized student, violation-category, point-ledger, and counseling-resolution entities backed by server-side validation.",
    stack: ["PHP", "Laravel", "MySQL", "Chart.js", "Bootstrap / Tailwind"],
    thumbnail: "/images/projects/sistem-pelanggaran.svg",
    year: "2025",
    role: "Lead Web Developer",
    githubUrl: "https://github.com/pieteralva/sistem-pelanggaran",
    liveUrl: "https://sistem-pelanggaran.demo.vercel.app",
  },
  {
    id: "3",
    slug: "ppdb-siswa",
    code: "PRJ_03 // ADMISSION_PORTAL",
    title: "PPDB Siswa",
    category: "WEB DEVELOPMENT",
    shortTag: "Online Student Admissions",
    description:
      "End-to-end online student admission portal (PPDB) featuring multi-step registration, document verification, and real-time quota monitoring.",
    longDescription:
      "PPDB Siswa streamlines the annual new-student enrollment process by enabling prospective students to register online, upload required academic documents, and track their verification status without long on-site queues.",
    highlights: [
      "Guided 3-step registration flow with NISN and track selection.",
      "Admin verification panel for validating uploaded transcripts and certificates.",
      "Live admission quota counter per study program.",
      "Printable registration proof and automated acceptance status updates.",
    ],
    architecture:
      "Designed with clear state transitions (Submitted -> Verified -> Accepted) and secure file upload handling for student admission documents.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL", "REST API"],
    thumbnail: "/images/projects/ppdb-siswa.svg",
    year: "2025",
    role: "Full-Stack Web Developer",
    githubUrl: "https://github.com/pieteralva/ppdb-siswa",
    liveUrl: "https://ppdb-siswa.demo.vercel.app",
  },
  {
    id: "4",
    slug: "website-prodi-rpl",
    code: "PRJ_04 // ACADEMIC_WEB",
    title: "Website Program Studi RPL",
    category: "WEB DEVELOPMENT",
    shortTag: "Software Engineering Dept. Portal",
    description:
      "Official-style academic showcase website for the Software Engineering (RPL) study program highlighting curriculum, labs, and student works.",
    longDescription:
      "Website Program Studi RPL presents the identity, curriculum roadmap, faculty profiles, and laboratory facilities of the Software Engineering department in a modern, accessible web experience tailored for prospective students and industry partners.",
    highlights: [
      "Interactive curriculum overview across Web, Mobile, and Cloud tracks.",
      "Student project gallery and research lab showcase.",
      "News, academic calendar, and announcement publishing module.",
      "Responsive layout optimized for desktop and mobile visitors.",
    ],
    architecture:
      "Component-driven frontend architecture with structured content schemas for courses, lecturers, lab facilities, and departmental announcements.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    thumbnail: "/images/projects/website-prodi-rpl.svg",
    year: "2026",
    role: "Frontend & UI Engineer",
    githubUrl: "https://github.com/pieteralva/website-prodi-rpl",
    liveUrl: "https://prodi-rpl.demo.vercel.app",
  },
  {
    id: "5",
    slug: "capstone-sistem-informasi-apotek",
    code: "PRJ_05 // PHARMACY_SYS",
    title: "Capstone Project: Sistem Informasi Apotek",
    category: "WEB DEVELOPMENT",
    shortTag: "Pharmacy & Prescription System",
    description:
      "Capstone web information system for pharmacy operations covering medicine inventory, batch expiry tracking, prescription processing, and point-of-sale billing.",
    longDescription:
      "Capstone Project Sistem Informasi Apotek is a comprehensive web-based pharmacy management platform engineered to streamline medicine stock control, supplier procurement, prescription verification, and cashier transactions with accurate batch and expiration date tracking.",
    highlights: [
      "Real-time medicine inventory ledger with batch number & expiry-date alerts.",
      "Integrated Point-of-Sale (POS) cashier module and digital receipt generation.",
      "Prescription & pharmacist verification workflow with dosage notes.",
      "Supplier restocking records and daily/monthly sales analytics reports.",
    ],
    architecture:
      "Built with a relational schema connecting medicine SKUs, stock batches, suppliers, prescriptions, and sales transactions with role-based access for pharmacists and cashiers.",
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
    shortTag: "Smart Campus Canteen App",
    description:
      "Mobile food-ordering application for campus and school canteens allowing students to pre-order meals and skip break-time queues.",
    longDescription:
      "Klik Kantin solves crowded break-time canteen lines by letting students browse booth menus, customize orders, and receive a digital QR pickup ticket as soon as their meal is ready.",
    highlights: [
      "Multi-booth menu browsing with live item availability.",
      "Cart management and instant order status notifications.",
      "QR-code pickup ticket system for fast booth handoff.",
      "Vendor-side order queue view to pace kitchen preparation.",
    ],
    architecture:
      "Built as a cross-platform mobile client synced with real-time order state updates and structured menu/transaction collections.",
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Figma"],
    thumbnail: "/images/projects/klik-kantin.svg",
    year: "2025",
    role: "Mobile App Developer",
    githubUrl: "https://github.com/pieteralva/klik-kantin",
    liveUrl: "https://klik-kantin.demo.vercel.app",
  },
  {
    id: "7",
    slug: "rental-mobil",
    code: "PRJ_07 // MOBILE_BOOKING",
    title: "Rental Mobil",
    category: "MOBILE DEVELOPMENT",
    shortTag: "Vehicle Fleet & Booking App",
    description:
      "Mobile car rental platform with real-time fleet availability, transparent daily pricing, and streamlined pickup scheduling.",
    longDescription:
      "Rental Mobil simplifies vehicle booking for travelers and local customers by presenting verified fleet specifications, transparent 24-hour rates, and date-based reservation management directly on mobile.",
    highlights: [
      "Filterable vehicle catalog by transmission, capacity, and daily rate.",
      "Interactive pickup & return date scheduler with instant cost calculation.",
      "Unit availability badges preventing double-bookings.",
      "Booking summary and digital rental agreement checklist.",
    ],
    architecture:
      "Clean state-managed mobile UI paired with a REST API and relational booking ledger to enforce date-range availability constraints.",
    stack: ["Flutter", "Dart", "REST API", "MySQL", "UI/UX Design"],
    thumbnail: "/images/projects/rental-mobil.svg",
    year: "2025",
    role: "Mobile & UI Developer",
    githubUrl: "https://github.com/pieteralva/rental-mobil",
    liveUrl: "https://rental-mobil.demo.vercel.app",
  },
  {
    id: "8",
    slug: "check-gizi",
    code: "PRJ_08 // HEALTH_MOBILE",
    title: "Check Gizi",
    category: "MOBILE DEVELOPMENT",
    shortTag: "Nutrition & BMI Companion",
    description:
      "Personal health and nutrition tracking mobile app featuring BMI calculation, daily calorie rings, and balanced meal analysis.",
    longDescription:
      "Check Gizi helps users build healthier daily eating habits by calculating Body Mass Index (BMI), estimating daily caloric needs, and visualizing macronutrient balance in an approachable mobile interface.",
    highlights: [
      "Instant BMI calculator with personalized health category feedback.",
      "Daily calorie ring and macronutrient progress indicators.",
      "Local food nutrition reference for practical meal logging.",
      "Clean, distraction-free mobile dashboard built for daily check-ins.",
    ],
    architecture:
      "Offline-friendly local storage combined with responsive nutrition calculation utilities and visual progress rings.",
    stack: ["Flutter", "Dart", "SQLite", "Material UI", "Figma"],
    thumbnail: "/images/projects/check-gizi.svg",
    year: "2026",
    role: "Mobile Developer & Designer",
    githubUrl: "https://github.com/pieteralva/check-gizi",
    liveUrl: "https://check-gizi.demo.vercel.app",
  },
  {
    id: "9",
    slug: "tiny-predators",
    code: "PRJ_09 // UNITY_2D_GAME",
    title: "Tiny Predators",
    category: "GAME DEVELOPMENT",
    shortTag: "2D Underwater Survival Game",
    description:
      "Vibrant 2D underwater survival game built in Unity where a tiny fish eats smaller prey, dodges apex predators, and grows to rule the reef.",
    longDescription:
      "Tiny Predators is an arcade-style 2D underwater survival experience built with Unity and C#. Players navigate a lively coral reef as a small fish, hunting smaller sea creatures to level up their size while using quick dash bursts to evade larger, quirky ocean predators.",
    highlights: [
      "Size-based progression loop: eat smaller fish to grow and unlock higher tiers.",
      "Dynamic predator AI with patrol, chase, and alert-zone behaviors.",
      "Responsive 2D swimming physics with dash boost and bubble particle trails.",
      "Hand-crafted colorful underwater reef environment contrasting dark HUDs.",
    ],
    architecture:
      "Engineered in Unity 2D using C# scriptable fish profiles, modular spawner waves, 2D rigidbody movement, and an event-driven score/growth HUD.",
    stack: ["Unity 2D", "C#", "2D Physics", "Sprite Animation", "Game Design"],
    thumbnail: "/images/projects/tiny-predators.svg",
    year: "2026",
    role: "Game Developer & Designer",
    githubUrl: "https://github.com/pieteralva/tiny-predators",
    liveUrl: "https://tiny-predators.demo.vercel.app",
    featured: true,
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "edu-upitra",
    track: "EDUCATION_LOG",
    period: "2024 — PRESENT",
    title: "B.Sc. in Software Engineering (Rekayasa Perangkat Lunak)",
    organization: "Universitas Pignatelli Triputra",
    location: "Surakarta, Indonesia",
    status: "ACTIVE // CURRENT",
    summary:
      "Focusing on full-stack web engineering, mobile application development, database architecture, and interactive 2D game development.",
    tags: ["Software Engineering", "Web & Mobile", "Algorithms", "Unity 2D"],
  },
  {
    id: "edu-mikael",
    track: "EDUCATION_LOG",
    period: "2021 — 2024",
    title: "Vocational High School — Mechanical Engineering",
    organization: "SMK Katolik Santo Mikael Surakarta",
    location: "Surakarta, Indonesia",
    status: "COMPLETED // FOUNDATION",
    summary:
      "Developed precision engineering discipline, CAD/technical blueprint reading, and structured mechanical troubleshooting — the foundation for my transition into software architecture.",
    tags: ["Mechanical Engineering", "Precision Systems", "CAD", "Problem Solving"],
  },
  {
    id: "career-lab-upitra",
    track: "CAREER_JOURNEY",
    period: "SEP — DEC 2026",
    title: "Student Staff — Campus Laboratory",
    organization: "Universitas Pignatelli Triputra (UPITRA)",
    location: "Surakarta, Indonesia",
    status: "ACTIVE // STAFF",
    summary:
      "Supporting campus software engineering laboratory operations, technical equipment readiness, and student practical sessions.",
    tags: ["Lab Operations", "Technical Support", "UPITRA"],
  },
  {
    id: "career-atmi",
    track: "CAREER_JOURNEY",
    period: "JUL — SEP 2023",
    title: "Industrial Internship",
    organization: "PT. ATMI IGI Surakarta",
    location: "Surakarta, Indonesia",
    status: "COMPLETED",
    summary:
      "Completed industrial manufacturing and engineering internship during vocational high school, strengthening precision workflow discipline and teamwork.",
    tags: ["Industrial Practice", "Precision Engineering", "Teamwork"],
  },
  {
    id: "ach-org-roles",
    track: "ACHIEVEMENT_DATABASE",
    period: "2022 — PRESENT",
    title: "Campus & Student Leadership Organizations",
    organization: "BEM UPITRA · KMK Santo Pignatelli · SMK Santo Mikael",
    location: "Surakarta, Indonesia",
    status: "VERIFIED",
    summary:
      "Active in student leadership & campus communities: Ketua Campus Ministry SMK Santo Mikael, Anggota BEM UPITRA (Divisi Eksternal), Koordinator Divisi PPI & Anggota HUMAS KMK Santo Pignatelli, Anggota ISKS 39 & UKM Badminton (Divisi Perkap).",
    tags: ["Leadership", "BEM UPITRA", "Public Relations", "Team Coordination"],
  },
  {
    id: "ach-certs",
    track: "ACHIEVEMENT_DATABASE",
    period: "CERTIFICATIONS",
    title: "Technical & Industry Certifications",
    organization: "Gemini Impact Campus · SAP · ASEAN Foundation",
    location: "Surakarta, Indonesia",
    status: "VERIFIED",
    summary:
      "Completed programs & certifications including Gemini Impact Campus, AI Ready ASEAN Foundation, AI Hour Of Code, SAP University Program, AI & Optimization in Service Delivery, UI/UX Design Introduction, and Introduction to UX Research.",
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
