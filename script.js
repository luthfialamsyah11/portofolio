(function () {
  "use strict";

  /* ==========================================================================
     1. Constants & Animation Timing (Calm, Unhurried Pace)
     ========================================================================== */
  const STORAGE_KEY = "luthfi_portfolio_lang";
  const FILTER_KEYS = ["all", "js", "web", "mobile", "desktop"];

  const ANIM_TIMING = {
    WORD_STAGGER_MS: 145,
    CARD_STAGGER_MS: 130,
    PROCESS_STAGGER_MS: 135,
    ROLE_CYCLE_MS: 5600,
    ROLE_FADE_MS: 1050,
  };

  /* ==========================================================================
     2. Bilingual Copy & Data (ID & EN)
     ========================================================================== */
  const I18N = {
    id: {
      pageTitle: "Luthfi Alamsyah Harahap — Web & Application Developer",
      nav: {
        projects: "Proyek",
        about: "Tentang",
        process: "Proses",
        cta: "Hubungi saya",
      },
      hero: {
        eyebrow: "PENGEMBANG WEB & APLIKASI  ·  KARAWANG, ID",
        headline: "Membangun aplikasi web & mobile yang siap produksi.",
        focusPrefix: "Keahlian:",
        rotatingRoles: [
          "JavaScript (ES6+) & TypeScript",
          "Full-Stack Web & Micro-SaaS",
          "React, Next.js & REST API Laravel",
          "Aplikasi Android Ionic & Capacitor",
        ],
        intro:
          "Halo, saya Luthfi Alamsyah Harahap — Web & Application Developer yang merancang platform full-stack berbasis JavaScript, Micro-SaaS, serta aplikasi Android lintas platform dengan arsitektur bersih.",
        primaryBtn: "Lihat proyek",
        secondaryBtn: "GitHub saya",
      },
      snapshot: {
        roleBadge: "WEB & APP DEVELOPER",
        caption: "Informatika · UBP Karawang",
        metric1: "repositori di GitHub",
        metric2: "full-stack & mobile",
      },
      work: {
        eyebrow: "PROYEK GITHUB  /  2025—26",
        title: "Proyek & aplikasi pilihan",
        subtitle:
          "Seluruh proyek dari repositori GitHub saya — mulai dari aplikasi berbasis JavaScript & TypeScript, sistem keamanan siber, mobile Android, hingga kasir desktop.",
        filters: {
          all: "Semua Proyek",
          js: "JavaScript & TS",
          web: "Web & Full-Stack",
          mobile: "Android & Hybrid",
          desktop: "Desktop GUI",
        },
        cardAction: "Baca studi kasus",
        liveShort: "Live",
        extraTitle: "REPOSITORI & EKSPERIMEN LAINNYA DI GITHUB",
        extraBadge: "TOTAL 8 / 8 REPOSITORI PUBLIK",
      },
      about: {
        eyebrow: "TENTANG SAYA",
        headline: "Kode yang bersih untuk solusi dunia nyata.",
        body:
          "Saya Luthfi Alamsyah Harahap, mahasiswa Informatika di Universitas Buana Perjuangan Karawang sekaligus Web & Application Developer. Dengan fondasi kuat di JavaScript modern (ES6+), TypeScript, dan backend Laravel, saya merancang perangkat lunak end-to-end mulai dari antarmuka interaktif hingga REST API dan aplikasi Android.",
        eduLabel: "PENDIDIKAN",
        eduValue: "Informatika — Universitas Buana Perjuangan Karawang",
        focusLabel: "FOKUS PENGEMBANGAN",
        focusValue: "JavaScript Web Apps, REST API & Hybrid Android (Ionic)",
        stat1: "repositori proyek publik",
        stat2: "aplikasi lintas platform",
        capHeading: "TECH STACK & KEAHLIAN UTAMA",
        skillGroups: [
          {
            label: "Bahasa Pemrograman Utama",
            items: [
              { name: "JavaScript (ES6+)", featured: true },
              { name: "TypeScript", featured: true },
              { name: "PHP 8", featured: false },
              { name: "Python 3", featured: false },
              { name: "SQL", featured: false },
            ],
          },
          {
            label: "Frontend Web & Mobile Android",
            items: [
              { name: "Vanilla JS & DOM", featured: true },
              { name: "React 19", featured: false },
              { name: "Next.js 14", featured: false },
              { name: "Ionic 8 / 9", featured: false },
              { name: "Angular", featured: false },
              { name: "Capacitor APK", featured: false },
              { name: "Tailwind CSS", featured: false },
            ],
          },
          {
            label: "Backend, Cloud & Otomasi",
            items: [
              { name: "Laravel REST API", featured: false },
              { name: "MySQL", featured: false },
              { name: "Firebase", featured: false },
              { name: "Supabase", featured: false },
              { name: "Git & GitHub Actions", featured: false },
            ],
          },
        ],
      },
      process: {
        eyebrow: "CARA SAYA MEMBANGUN",
        title: "Dari ide ke aplikasi siap pakai.",
        subtitle:
          "Alur pengembangan yang modular, terukur, dan berorientasi pada keandalan produksi.",
        steps: [
          {
            num: "01",
            title: "Analisis & Skema",
            detail: "Memetakan alur pengguna, aturan bisnis, matriks akses (RBAC), dan skema data.",
          },
          {
            num: "02",
            title: "Backend & Cloud",
            detail: "Membangun REST API Laravel, autentikasi aman, serta integrasi Firebase & Supabase.",
          },
          {
            num: "03",
            title: "UI JavaScript & Mobile",
            detail: "Merancang antarmuka interaktif berbasis JavaScript/TypeScript dengan React, Next.js, dan Ionic.",
          },
          {
            num: "04",
            title: "Uji & Deployment",
            detail: "Rilis aplikasi ke Vercel, server produksi, serta paket APK Android via Capacitor.",
          },
        ],
      },
      contact: {
        eyebrow: "TERTARIK BERKOLABORASI?",
        headline: "Mari bangun aplikasi yang berdampak.",
        note:
          "Terbuka untuk pengembangan web berbasis JavaScript, aplikasi Android, kolaborasi proyek, dan peluang karier.",
        cta: "Chat WhatsApp",
      },
      footer: {
        copyright: "© 2026 Luthfi Alamsyah Harahap · Web & Application Developer.",
        email: "Email",
        backToTop: "Kembali ke atas",
      },
      modal: {
        close: "Tutup",
        challenge: "TANTANGAN",
        role: "PERAN & TECH STACK",
        repoBtn: "Lihat repositori GitHub",
        demoBtn: "Buka Live Demo",
      },
    },
    en: {
      pageTitle: "Luthfi Alamsyah Harahap — Web & Application Developer",
      nav: {
        projects: "Projects",
        about: "About",
        process: "Process",
        cta: "Let's talk",
      },
      hero: {
        eyebrow: "WEB & APPLICATION DEVELOPER  ·  KARAWANG, ID",
        headline: "Building reliable, production-ready web & mobile apps.",
        focusPrefix: "Expertise:",
        rotatingRoles: [
          "JavaScript (ES6+) & TypeScript",
          "Full-Stack Web & Micro-SaaS",
          "React, Next.js & Laravel APIs",
          "Android Apps with Ionic & Capacitor",
        ],
        intro:
          "Hi, I'm Luthfi Alamsyah Harahap — a Web & Application Developer crafting JavaScript-powered full-stack platforms, Micro-SaaS tools, and cross-platform Android apps with clean architecture.",
        primaryBtn: "View projects",
        secondaryBtn: "My GitHub",
      },
      snapshot: {
        roleBadge: "WEB & APP DEVELOPER",
        caption: "Informatics · UBP Karawang",
        metric1: "GitHub repositories",
        metric2: "full-stack & mobile",
      },
      work: {
        eyebrow: "GITHUB PROJECTS  /  2025—26",
        title: "Featured projects & apps",
        subtitle:
          "All real-world projects from my GitHub — spanning JavaScript & TypeScript web apps, cybersecurity SaaS, Android mobile apps, and desktop POS.",
        filters: {
          all: "All Projects",
          js: "JavaScript & TS",
          web: "Web & Full-Stack",
          mobile: "Android & Hybrid",
          desktop: "Desktop GUI",
        },
        cardAction: "Read case study",
        liveShort: "Live",
        extraTitle: "MORE REPOSITORIES & EXPERIMENTS ON GITHUB",
        extraBadge: "ALL 8 / 8 PUBLIC REPOSITORIES",
      },
      about: {
        eyebrow: "ABOUT ME",
        headline: "Clean engineering for real-world problems.",
        body:
          "I'm Luthfi Alamsyah Harahap, an Informatics student at Universitas Buana Perjuangan Karawang and a Web & Application Developer. Grounded in modern JavaScript (ES6+), TypeScript, and Laravel backends, I design end-to-end software from interactive web UIs to REST APIs and Android apps.",
        eduLabel: "EDUCATION",
        eduValue: "Informatics — Universitas Buana Perjuangan Karawang",
        focusLabel: "ENGINEERING FOCUS",
        focusValue: "JavaScript Web Apps, REST APIs & Hybrid Android (Ionic)",
        stat1: "public project repositories",
        stat2: "cross-platform applications",
        capHeading: "CORE TECH STACK & CAPABILITIES",
        skillGroups: [
          {
            label: "Core Programming Languages",
            items: [
              { name: "JavaScript (ES6+)", featured: true },
              { name: "TypeScript", featured: true },
              { name: "PHP 8", featured: false },
              { name: "Python 3", featured: false },
              { name: "SQL", featured: false },
            ],
          },
          {
            label: "Web Frontend & Android Mobile",
            items: [
              { name: "Vanilla JS & DOM", featured: true },
              { name: "React 19", featured: false },
              { name: "Next.js 14", featured: false },
              { name: "Ionic 8 / 9", featured: false },
              { name: "Angular", featured: false },
              { name: "Capacitor APK", featured: false },
              { name: "Tailwind CSS", featured: false },
            ],
          },
          {
            label: "Backend, Cloud & Automation",
            items: [
              { name: "Laravel REST API", featured: false },
              { name: "MySQL", featured: false },
              { name: "Firebase", featured: false },
              { name: "Supabase", featured: false },
              { name: "Git & GitHub Actions", featured: false },
            ],
          },
        ],
      },
      process: {
        eyebrow: "HOW I BUILD",
        title: "From concept to production.",
        subtitle:
          "A structured, modular software engineering workflow built for maintainability.",
        steps: [
          {
            num: "01",
            title: "Scope & Schema",
            detail: "Map user workflows, business rules, role permissions (RBAC), and data models.",
          },
          {
            num: "02",
            title: "Backend & Cloud",
            detail: "Build secure Laravel REST APIs, authentication, and Firebase or Supabase services.",
          },
          {
            num: "03",
            title: "JavaScript & Mobile UI",
            detail: "Craft interactive JavaScript/TypeScript interfaces with React, Next.js, and Ionic Angular.",
          },
          {
            num: "04",
            title: "Ship & Deploy",
            detail: "Deploy to Vercel, production servers, and signed Android APKs via Capacitor CI/CD.",
          },
        ],
      },
      contact: {
        eyebrow: "HAVE A PROJECT IN MIND?",
        headline: "Let's build software that makes an impact.",
        note:
          "Open for JavaScript web development, Android mobile apps, team collaborations, and career opportunities.",
        cta: "Chat on WhatsApp",
      },
      footer: {
        copyright: "© 2026 Luthfi Alamsyah Harahap · Web & Application Developer.",
        email: "Email",
        backToTop: "Back to top",
      },
      modal: {
        close: "Close",
        challenge: "CHALLENGE",
        role: "ROLE & TECH STACK",
        repoBtn: "View GitHub Repository",
        demoBtn: "Open Live Demo",
      },
    },
  };

  const PROJECTS = [
    {
      id: "bentengsiber",
      year: "·  2026",
      categories: ["js", "web", "mobile"],
      previewBg: "#E8F0DD",
      accentColor: "#B9D85C",
      tags: ["JavaScript / TS", "Next.js 14", "Laravel 10", "Ionic 8"],
      jsTags: ["JavaScript / TS"],
      repoUrl: "https://github.com/luthfialamsyah11/fp-fiberapp",
      liveUrl: "https://bentengsiber.com",
      i18n: {
        id: {
          title: "BentengSiber & FiberOps",
          category: "KEAMANAN SIBER & FSM",
          previewHeader: "bentengsiber.com",
          screenTitle: "BentengSiber",
          screenDetail: "Audit postur keamanan siber pasif & operasional teknisi fiber ISP.",
          insightLabel: "ARSITEKTUR",
          insightValue: "Micro-SaaS & APK",
          metric: "2 Sistem",
          metricNote: "Web & Android",
          summary: "Platform audit keamanan siber pasif & operasional teknisi fiber ISP.",
          csBadge: "·  PRODUKSI · BENTENGSIBER.COM",
          csSummary:
            "Monorepo hibrida yang menyatukan Micro-SaaS pemindai keamanan siber pasif dan sistem manajemen teknisi lapangan (FSM) untuk jaringan fiber ISP.",
          challenge:
            "Menggabungkan platform audit keamanan B2B berbiaya serverless $0/bulan dengan sistem operasional teknisi lapangan yang membutuhkan pelacakan GPS dan validasi foto bukti kerja.",
          role:
            "Full-Stack & Mobile Developer · JavaScript/TypeScript, Next.js 14, Supabase, Laravel 10, Ionic 8 Angular, Capacitor",
          steps: [
            ["01", "Arsitektur ganda", "Merancang pemindai keamanan pasif Next.js + Supabase dan REST API Laravel + MySQL terpusat."],
            ["02", "Aplikasi teknisi", "Membangun PWA & APK Android Ionic Capacitor dengan rute GPS dan unggah bukti kerja."],
            ["03", "CI/CD & rilis", "Otomasi build APK via GitHub Actions dan pemetaan multi-subdomain di server produksi."],
          ],
          outcomeTitle: "Hasil & dampak",
          outcomeDetail:
            "Melayani domain publik bentengsiber.com dengan panel admin dispatcher, aplikasi teknisi Android, dan modul audit white-label.",
        },
        en: {
          title: "BentengSiber & FiberOps",
          category: "CYBERSECURITY & FSM",
          previewHeader: "bentengsiber.com",
          screenTitle: "BentengSiber",
          screenDetail: "Passive security posture scanner & ISP fiber field operations.",
          insightLabel: "ARCHITECTURE",
          insightValue: "Micro-SaaS & APK",
          metric: "2 Systems",
          metricNote: "Web & Android",
          summary: "Passive security posture scanner Micro-SaaS & ISP fiber field service ecosystem.",
          csBadge: "·  PRODUCTION · BENTENGSIBER.COM",
          csSummary:
            "A hybrid monorepo uniting a passive cybersecurity compliance Micro-SaaS scanner and a Field Service Management (FSM) platform for fiber ISP technicians.",
          challenge:
            "Combining a $0/month serverless B2B security audit platform with real-time technician field dispatch requiring GPS route tracking and photo proof-of-work.",
          role:
            "Full-Stack & Mobile Developer · JavaScript/TypeScript, Next.js 14, Supabase, Laravel 10, Ionic 8 Angular, Capacitor",
          steps: [
            ["01", "Dual architecture", "Engineered a passive Next.js + Supabase security scanner alongside a centralized Laravel + MySQL REST API."],
            ["02", "Technician app", "Built an Ionic Capacitor Android APK & PWA featuring GPS tracking and photo proof-of-work validation."],
            ["03", "CI/CD & domains", "Automated Android APK builds via GitHub Actions and mapped multi-subdomain production routing."],
          ],
          outcomeTitle: "Outcome & impact",
          outcomeDetail:
            "Live at bentengsiber.com serving a web dispatcher portal, Android field technician app, and white-label audit scanner.",
        },
      },
    },
    {
      id: "presensi-kp",
      year: "·  2026",
      categories: ["js", "web"],
      previewBg: "#DDEAF4",
      accentColor: "#84B4D1",
      tags: ["JavaScript / TS", "React 19", "Firebase"],
      jsTags: ["JavaScript / TS"],
      repoUrl: "https://github.com/luthfialamsyah11/absensi-kp",
      liveUrl: "https://absensi-kp-theta.vercel.app",
      i18n: {
        id: {
          title: "Presensi KP",
          category: "APLIKASI WEB",
          previewHeader: "absensi-kp-theta.vercel.app",
          screenTitle: "Presensi KP",
          screenDetail: "Presensi GPS harian, jadwal kerja, & logbook Kerja Praktik.",
          insightLabel: "EKSPOR LAPORAN",
          insightValue: "PDF · HTML · CSV",
          metric: "Live App",
          metricNote: "Vercel & Firebase",
          summary: "Aplikasi presensi harian, logbook kegiatan, & laporan A4 Kerja Praktik.",
          csBadge: "·  LIVE · VERCEL & FIREBASE",
          csSummary:
            "Aplikasi web presensi harian, logbook kegiatan, penjadwalan kerja, dan dokumentasi proyek Kerja Praktik UBP Karawang dengan isolasi data per akun Google.",
          challenge:
            "Mahasiswa KP membutuhkan pencatatan kehadiran WFO/WFH/Lapangan, perhitungan jam kerja otomatis, dan ekspor laporan resmi A4 langsung dari ponsel maupun laptop.",
          role:
            "Frontend & Cloud Developer · JavaScript (ES6+), TypeScript, React 19, Tailwind CSS, Firebase",
          steps: [
            ["01", "Multi-akun aman", "Mengamankan data presensi, jadwal kerja, dan proyek tiap akun dengan Google Auth & Firestore Rules."],
            ["02", "Logbook & RBAC", "Menyusun fitur filter riwayat harian, koordinat GPS opsional, serta dokumentasi matriks RBAC proyek."],
            ["03", "Generator laporan", "Membuat mesin ekspor laporan resmi ukuran A4 ke PDF, HTML, dan CSV tanpa dialog cetak."],
          ],
          outcomeTitle: "Hasil & dampak",
          outcomeDetail:
            "Telah tayang penuh di Vercel dengan dukungan 3 mode tema (Terang, Gelap, Sistem) dan alur pelaporan KP instan.",
        },
        en: {
          title: "Presensi KP",
          category: "WEB APPLICATION",
          previewHeader: "absensi-kp-theta.vercel.app",
          screenTitle: "Presensi KP",
          screenDetail: "Daily GPS check-in, shift schedules & internship logbook.",
          insightLabel: "REPORT EXPORT",
          insightValue: "PDF · HTML · CSV",
          metric: "Live App",
          metricNote: "Vercel & Firebase",
          summary: "Daily GPS attendance, activity logbook, & official A4 internship report app.",
          csBadge: "·  LIVE · VERCEL & FIREBASE",
          csSummary:
            "A multi-account web application for daily internship attendance, activity logbooks, shift schedules, and project documentation at UBP Karawang.",
          challenge:
            "Interns needed reliable WFO/WFH/Field check-ins, automatic work-hour calculation, and one-click official A4 report exports across mobile and desktop.",
          role:
            "Frontend & Cloud Developer · JavaScript (ES6+), TypeScript, React 19, Tailwind CSS, Firebase",
          steps: [
            ["01", "Account isolation", "Secured per-user attendance, schedules, and projects using Google Authentication and Firestore Rules."],
            ["02", "Logbook & RBAC", "Implemented daily filtering, optional GPS coordinates, and project RBAC permission matrices."],
            ["03", "Report generator", "Built a direct A4 export engine outputting formatted PDF, HTML, and CSV reports without print dialogs."],
          ],
          outcomeTitle: "Outcome & impact",
          outcomeDetail:
            "Deployed on Vercel with 3 theme modes (Light, Dark, System) and instant official internship report generation.",
        },
      },
    },
    {
      id: "buku-tamu",
      year: "·  2026",
      categories: ["js", "web"],
      previewBg: "#F4D7C8",
      accentColor: "#E8A27C",
      tags: ["Laravel API", "Ionic 9", "ExcelJS"],
      jsTags: ["ExcelJS"],
      repoUrl: "https://github.com/luthfialamsyah11/sistem-buku-tamu",
      liveUrl: null,
      i18n: {
        id: {
          title: "Sistem Buku Tamu",
          category: "SISTEM FULL-STACK",
          previewHeader: "Laravel API · Ionic",
          screenTitle: "Buku Tamu Digital",
          screenDetail: "Pencatatan pengunjung, jadwal ruang rapat, & tiket IT Support.",
          insightLabel: "MODUL UTAMA",
          insightValue: "RBAC & ExcelJS",
          metric: "REST API",
          metricNote: "Multi-Role",
          summary: "Sistem buku tamu digital, reservasi ruang rapat, & tiket IT Support.",
          csBadge: "·  FULL-STACK · REST API",
          csSummary:
            "Platform resepsionis dan operasional kantor digital yang mengintegrasikan pencatatan pengunjung, jadwal ruang rapat, dan tiket bantuan IT Support.",
          challenge:
            "Pencatatan tamu manual menyulitkan pelacakan kunjungan, ketersediaan ruang rapat, serta koordinasi penanganan kendala IT internal.",
          role:
            "Full-Stack Developer · Laravel REST API, JavaScript/TypeScript, Ionic 9, Angular 22, ExcelJS",
          steps: [
            ["01", "Desain REST API", "Membangun endpoint modular untuk Auth, Dashboard, Visitor, Room, Meeting, dan IT Support."],
            ["02", "Kontrol hak akses", "Menerapkan RoleMiddleware di Laravel untuk memisahkan wewenang resepsionis, staf, dan admin."],
            ["03", "UI & rekap Excel", "Merancang antarmuka lintas perangkat dengan Ionic 9 Angular 22 dan ekspor laporan via ExcelJS."],
          ],
          outcomeTitle: "Hasil & dampak",
          outcomeDetail:
            "Menyatukan administrasi tamu, agenda ruang rapat, dan permintaan IT Support dalam satu dashboard real-time.",
        },
        en: {
          title: "Digital Guestbook System",
          category: "FULL-STACK SYSTEM",
          previewHeader: "Laravel API · Ionic",
          screenTitle: "Office Guestbook",
          screenDetail: "Visitor check-ins, meeting room booking & IT Support tickets.",
          insightLabel: "CORE ENGINE",
          insightValue: "RBAC & ExcelJS",
          metric: "REST API",
          metricNote: "Multi-Role",
          summary: "Digital visitor check-in, meeting room reservation, & IT Support ticketing.",
          csBadge: "·  FULL-STACK · REST API",
          csSummary:
            "An integrated digital front-desk and office operations platform unifying visitor check-ins, meeting room scheduling, and internal IT Support tickets.",
          challenge:
            "Paper guestbooks made it difficult to audit visitor history, coordinate meeting room availability, and track internal IT troubleshooting requests.",
          role:
            "Full-Stack Developer · Laravel REST API, JavaScript/TypeScript, Ionic 9, Angular 22, ExcelJS",
          steps: [
            ["01", "Modular REST API", "Designed clean endpoints covering Auth, Dashboard, Visitors, Rooms, Meetings, and IT Support."],
            ["02", "Role-based access", "Enforced Laravel RoleMiddleware separating receptionist, staff, and administrator permissions."],
            ["03", "UI & Excel export", "Built a responsive Ionic 9 Angular 22 client with automated spreadsheet reporting via ExcelJS."],
          ],
          outcomeTitle: "Outcome & impact",
          outcomeDetail:
            "Streamlined front-desk visitor logs, meeting room bookings, and IT ticketing inside a single real-time dashboard.",
        },
      },
    },
    {
      id: "ionic-fiber",
      year: "·  2026",
      categories: ["js", "mobile"],
      previewBg: "#D7F0EA",
      accentColor: "#74C6B3",
      tags: ["JavaScript ES6+", "Ionic", "Capacitor"],
      jsTags: ["JavaScript ES6+"],
      repoUrl: "https://github.com/luthfialamsyah11/ionic_fiber",
      liveUrl: null,
      i18n: {
        id: {
          title: "FiberOps Mobile & Portal",
          category: "APLIKASI MOBILE",
          previewHeader: "JavaScript · Ionic",
          screenTitle: "FiberOps UI",
          screenDetail: "Portal publik interaktif JavaScript & aplikasi Android teknisi.",
          insightLabel: "PLATFORM",
          insightValue: "PWA & Capacitor",
          metric: "Android",
          metricNote: "3-Tier UI",
          summary: "Aplikasi mobile teknisi ISP & portal publik interaktif berbasis JavaScript.",
          csBadge: "·  HYBRID MOBILE · CAPACITOR",
          csSummary:
            "Arsitektur antarmuka tiga lapis yang mencakup landing page interaktif JavaScript Sci-Fi Neon, panel login admin Blade, dan aplikasi Android teknisi lapangan.",
          challenge:
            "Memisahkan jalur pengalaman pengunjung publik, admin dispatcher web, dan teknisi lapangan mobile tanpa mengorbankan konsistensi identitas visual.",
          role:
            "Mobile & Frontend Developer · JavaScript (ES6+), Ionic Angular, SCSS, Capacitor Android",
          steps: [
            ["01", "Portal interaktif", "Membangun landing page glassmorphism dengan animasi kursor neon JavaScript dan diagram SVG dinamis."],
            ["02", "Pemisahan alur", "Mengarahkan teknisi langsung ke instalasi aplikasi mobile sementara dispatcher masuk ke panel web."],
            ["03", "Integrasi native", "Membungkus aplikasi Angular Ionic ke paket Android native menggunakan Capacitor."],
          ],
          outcomeTitle: "Hasil & dampak",
          outcomeDetail:
            "Menghadirkan pengalaman pengguna yang mulus antara portal publik, dashboard admin, dan aplikasi teknisi di lapangan.",
        },
        en: {
          title: "FiberOps Mobile & Portal",
          category: "HYBRID MOBILE APP",
          previewHeader: "JavaScript · Ionic",
          screenTitle: "FiberOps UI",
          screenDetail: "Interactive JavaScript public portal & technician Android app.",
          insightLabel: "PLATFORM",
          insightValue: "PWA & Capacitor",
          metric: "Android",
          metricNote: "3-Tier UI",
          summary: "ISP technician Android/PWA app & interactive JavaScript Sci-Fi portal.",
          csBadge: "·  HYBRID MOBILE · CAPACITOR",
          csSummary:
            "A three-tier frontend ecosystem featuring an interactive JavaScript Sci-Fi Neon public portal, a Blade admin login suite, and an Android field technician app.",
          challenge:
            "Separating user flows for public visitors, web dispatchers, and mobile field technicians while preserving a cohesive cyber-glass visual identity.",
          role:
            "Mobile & Frontend Developer · JavaScript (ES6+), Ionic Angular, SCSS, Capacitor Android",
          steps: [
            ["01", "Interactive portal", "Crafted a glassmorphic landing page with JavaScript mouse-tracking neon glow and dynamic SVG diagrams."],
            ["02", "Role routing", "Guided field technicians directly to Android APK installation while routing dispatchers to the web panel."],
            ["03", "Native packaging", "Compiled the Angular Ionic client into a native Android package powered by Capacitor."],
          ],
          outcomeTitle: "Outcome & impact",
          outcomeDetail:
            "Delivered a unified visual language and friction-free navigation across public web, admin portal, and field mobile devices.",
        },
      },
    },
    {
      id: "skyglass-cuaca",
      year: "·  2026",
      categories: ["js", "mobile"],
      previewBg: "#E7E2F6",
      accentColor: "#A798DE",
      tags: ["Ionic 8", "TypeScript / JS", "Geolocation"],
      jsTags: ["TypeScript / JS"],
      repoUrl: "https://github.com/luthfialamsyah11/UTS-APPS",
      liveUrl: null,
      i18n: {
        id: {
          title: "SkyGlass Cuaca",
          category: "APLIKASI ANDROID",
          previewHeader: "UTS-APPS · APK",
          screenTitle: "SkyGlass",
          screenDetail: "Prakiraan cuaca lokal real-time berbasis sensor GPS perangkat.",
          insightLabel: "FITUR NATIVE",
          insightValue: "GPS & Haptics",
          metric: "v1.0.1",
          metricNote: "Android APK",
          summary: "Aplikasi prakiraan cuaca Android berbasis geolokasi GPS real-time.",
          csBadge: "·  ANDROID APK · GEOLOCATION",
          csSummary:
            "Aplikasi mobile Android (SkyGlass / RamalanCuaca) yang menyajikan informasi cuaca terkini secara akurat berdasarkan sensor lokasi perangkat pengguna.",
          challenge:
            "Menyajikan data cuaca berbasis koordinat GPS secara cepat di perangkat Android dengan respons sentuhan yang terasa alami seperti aplikasi native.",
          role:
            "Mobile Application Developer · JavaScript/TypeScript, Ionic 8, Angular 20, Capacitor Geolocation & Haptics",
          steps: [
            ["01", "Integrasi sensor", "Mengakses titik koordinat pengguna secara presisi menggunakan plugin @capacitor/geolocation."],
            ["02", "Antarmuka adaptif", "Membangun tampilan cuaca reaktif berbasis RxJS dan komponen modern Ionic 8."],
            ["03", "Build APK rilis", "Menyiapkan konfigurasi signing Android Gradle, splash screen multi-resolusi, dan umpan balik haptics."],
          ],
          outcomeTitle: "Hasil & dampak",
          outcomeDetail:
            "Aplikasi Android ringan dan responsif yang memadukan performa web modern Angular 20 dengan akses fitur perangkat native.",
        },
        en: {
          title: "SkyGlass Weather",
          category: "ANDROID APPLICATION",
          previewHeader: "UTS-APPS · APK",
          screenTitle: "SkyGlass",
          screenDetail: "Real-time local weather forecast powered by device GPS sensor.",
          insightLabel: "NATIVE BRIDGE",
          insightValue: "GPS & Haptics",
          metric: "v1.0.1",
          metricNote: "Android APK",
          summary: "Real-time GPS geolocation weather forecast Android app with native haptics.",
          csBadge: "·  ANDROID APK · GEOLOCATION",
          csSummary:
            "An Android weather forecast application (SkyGlass / RamalanCuaca) delivering real-time local conditions powered by native device geolocation.",
          challenge:
            "Fetching and rendering location-accurate weather forecasts quickly on Android devices with smooth, native-feeling touch feedback.",
          role:
            "Mobile Application Developer · JavaScript/TypeScript, Ionic 8, Angular 20, Capacitor Geolocation & Haptics",
          steps: [
            ["01", "Sensor integration", "Captured precise user coordinates through the @capacitor/geolocation native bridge."],
            ["02", "Reactive interface", "Built responsive forecast views using Angular 20 reactive streams (RxJS) and Ionic 8 components."],
            ["03", "Signed APK build", "Configured Android Gradle signing, multi-density splash assets, and native haptic feedback."],
          ],
          outcomeTitle: "Outcome & impact",
          outcomeDetail:
            "A lightweight, responsive Android weather app combining modern Angular 20 performance with native hardware access.",
        },
      },
    },
    {
      id: "pos-bangunan",
      year: "·  2025",
      categories: ["desktop"],
      previewBg: "#F6ECCF",
      accentColor: "#E0BD68",
      tags: ["Python", "Tkinter GUI", "CSV"],
      jsTags: [],
      repoUrl: "https://github.com/luthfialamsyah11/struktur-data",
      liveUrl: null,
      i18n: {
        id: {
          title: "POS Toko Bangunan",
          category: "APLIKASI DESKTOP",
          previewHeader: "Python · Tkinter GUI",
          screenTitle: "Maju Jaya POS",
          screenDetail: "Manajemen inventaris material, kasir, & cetak struk instan.",
          insightLabel: "OPERASIONAL",
          insightValue: "Stok & Struk",
          metric: "Desktop",
          metricNote: "Offline CRUD",
          summary: "Aplikasi desktop inventaris & kasir toko bangunan dengan cetak struk instan.",
          csBadge: "·  DESKTOP APP · PYTHON GUI",
          csSummary:
            "Aplikasi desktop kasir dan manajemen stok untuk Toko Bangunan Maju Jaya yang memadukan struktur data terurut, validasi stok otomatis, dan pencetakan struk.",
          challenge:
            "Mengelola daftar material konstruksi, pembaruan stok saat transaksi, pencarian barang instan, dan pencetakan bukti pembelian tanpa ketergantungan server.",
          role: "Python Application Developer · Python 3, Tkinter & TTK GUI, CSV Persistence",
          steps: [
            ["01", "Struktur data stok", "Merancang penyimpanan katalog material & riwayat transaksi berformat Rupiah yang cepat dan ringan."],
            ["02", "Kasir & validasi", "Menerapkan pengurangan stok otomatis saat pembelian disertai proteksi stok tidak mencukupi."],
            ["03", "Struk & riwayat", "Menambahkan jendela cetak struk instan dan tabel pelacakan riwayat transaksi lengkap."],
          ],
          outcomeTitle: "Hasil & dampak",
          outcomeDetail:
            "Mempercepat operasional pencatatan barang masuk-keluar dan transaksi penjualan harian dalam satu antarmuka desktop.",
        },
        en: {
          title: "Building Store POS",
          category: "DESKTOP POS APP",
          previewHeader: "Python · Tkinter GUI",
          screenTitle: "Maju Jaya POS",
          screenDetail: "Building material inventory, checkout & instant receipt print.",
          insightLabel: "OPERATIONS",
          insightValue: "Stock & Receipt",
          metric: "Desktop",
          metricNote: "Offline CRUD",
          summary: "Desktop building-supply inventory & point-of-sale app with instant receipts.",
          csBadge: "·  DESKTOP APP · PYTHON GUI",
          csSummary:
            "A desktop inventory management and point-of-sale application for Toko Bangunan Maju Jaya featuring live stock validation and receipt printing.",
          challenge:
            "Managing construction material stock, automatic inventory deduction on sale, instant keyword search, and receipt printing completely offline.",
          role: "Python Application Developer · Python 3, Tkinter & TTK GUI, CSV Persistence",
          steps: [
            ["01", "Data structures", "Structured fast product catalog and transaction log persistence with automatic Rupiah currency formatting."],
            ["02", "POS validation", "Implemented real-time stock deduction during checkout with out-of-stock guardrails."],
            ["03", "Receipts & history", "Added an instant printable receipt modal and a dedicated searchable sales history table."],
          ],
          outcomeTitle: "Outcome & impact",
          outcomeDetail:
            "Accelerated daily stock tracking and cashier checkout operations inside a single zero-dependency desktop interface.",
        },
      },
    },
  ];

  const EXTRA_REPOS = [
    {
      url: "https://github.com/luthfialamsyah11/pbo-1214-a-Luthfi-",
      meta: "PHP 8 · OOP · NAMESPACES · 2025",
      i18n: {
        id: {
          title: "Modul Arsitektur OOP PHP (pbo-1214-a-Luthfi-)",
          desc: "Eksplorasi pemrograman berorientasi objek, enkapsulasi class, static method, dan struktur namespace modular di PHP.",
        },
        en: {
          title: "PHP OOP Architecture Lab (pbo-1214-a-Luthfi-)",
          desc: "Object-oriented programming exploration covering class encapsulation, static methods, and modular PHP namespaces.",
        },
      },
    },
    {
      url: "https://github.com/luthfialamsyah11/luthfialamsyah11",
      meta: "PYTHON · GITHUB ACTIONS · DYNAMIC SVG · 2026",
      i18n: {
        id: {
          title: "GitHub Analytics & SVG Engine (luthfialamsyah11)",
          desc: "Mesin otomasi pembaruan statistik kontribusi GitHub dan generator dashboard SVG bertema dark-glass terjadwal via CI/CD.",
        },
        en: {
          title: "GitHub Analytics & SVG Engine (luthfialamsyah11)",
          desc: "Automated GitHub contribution analytics updater and scheduled dark-glass SVG dashboard generator via CI/CD workflows.",
        },
      },
    },
  ];

  /* ==========================================================================
     3. State & Cached DOM Elements
     ========================================================================== */
  const prefersReducedMotion =
    Boolean(window.matchMedia) && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentLang = localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "id";
  let currentFilter = "all";
  let activeProjectId = null;
  let lastFocusedEl = null;
  let hasInitialized = false;

  const dom = {
    siteHeader: document.getElementById("site-header"),
    scrollProgressBar: document.getElementById("scroll-progress-bar"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileNavDrawer: document.getElementById("mobile-nav-drawer"),
    heroRotatingRole: document.getElementById("hero-rotating-role"),
    projectFilters: document.getElementById("project-filters"),
    projectGrid: document.getElementById("project-grid"),
    extraReposGrid: document.getElementById("extra-repos-grid"),
    skillsMatrix: document.getElementById("skills-matrix"),
    processSteps: document.getElementById("process-steps"),
    backToTop: document.getElementById("back-to-top"),
    modalOverlay: document.getElementById("case-study-overlay"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalAccentDot: document.getElementById("modal-accent-dot"),
    modalCategory: document.getElementById("modal-category"),
    modalBadge: document.getElementById("modal-badge"),
    modalTitle: document.getElementById("modal-title"),
    modalSummary: document.getElementById("modal-summary"),
    modalChallenge: document.getElementById("modal-challenge"),
    modalRole: document.getElementById("modal-role"),
    modalTimeline: document.getElementById("modal-timeline"),
    modalOutcomeTitle: document.getElementById("modal-outcome-title"),
    modalOutcomeDetail: document.getElementById("modal-outcome-detail"),
    modalLinks: document.getElementById("modal-links"),
  };

  /* ==========================================================================
     4. Helpers
     ========================================================================== */
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     5. Mobile Navigation Drawer
     ========================================================================== */
  function setMobileMenuOpen(isOpen) {
    if (!dom.mobileMenuToggle || !dom.mobileNavDrawer) return;
    dom.mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    dom.mobileNavDrawer.hidden = !isOpen;
  }

  /* ==========================================================================
     6. Slow, Calm Text Animations
     ========================================================================== */
  const wordObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-words-visible");
                wordObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        )
      : null;

  function hydrateAnimatedWords(el, immediate) {
    const rawText = (el.textContent || "").trim();
    if (!rawText) return;

    if (prefersReducedMotion) {
      el.textContent = rawText;
      el.classList.add("is-words-visible");
      return;
    }

    el.classList.remove("is-words-visible");
    el.innerHTML = rawText
      .split(/\s+/)
      .map(
        (word, idx) =>
          `<span class="anim-word" style="--word-delay: ${
            idx * ANIM_TIMING.WORD_STAGGER_MS
          }ms;">${escapeHtml(word)}</span>`
      )
      .join(" ");

    if (immediate || !wordObserver) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.classList.add("is-words-visible");
        });
      });
    } else {
      wordObserver.observe(el);
    }
  }

  function refreshAnimatedHeadings(isLangSwitch) {
    document.querySelectorAll("[data-animate-words='true']").forEach((el) => {
      hydrateAnimatedWords(el, el.id === "hero-headline" || isLangSwitch);
    });
  }

  let roleIntervalId = null;
  let roleFadeTimeoutId = null;
  let roleIndex = 0;

  function startCalmRoleRotator() {
    if (!dom.heroRotatingRole) return;
    if (roleIntervalId) clearInterval(roleIntervalId);
    if (roleFadeTimeoutId) clearTimeout(roleFadeTimeoutId);

    const roles = I18N[currentLang].hero.rotatingRoles;
    if (!roles || !roles.length) return;

    roleIndex = 0;
    dom.heroRotatingRole.classList.remove("is-fading-out");
    dom.heroRotatingRole.textContent = roles[0];

    if (prefersReducedMotion) return;

    roleIntervalId = setInterval(() => {
      const activeRoles = I18N[currentLang].hero.rotatingRoles;
      dom.heroRotatingRole.classList.add("is-fading-out");

      roleFadeTimeoutId = setTimeout(() => {
        roleIndex = (roleIndex + 1) % activeRoles.length;
        dom.heroRotatingRole.textContent = activeRoles[roleIndex];
        dom.heroRotatingRole.classList.remove("is-fading-out");
      }, ANIM_TIMING.ROLE_FADE_MS);
    }, ANIM_TIMING.ROLE_CYCLE_MS);
  }

  /* ==========================================================================
     7. Section Renderers
     ========================================================================== */
  function getFilteredProjects() {
    if (currentFilter === "all") return PROJECTS;
    return PROJECTS.filter((proj) => proj.categories.includes(currentFilter));
  }

  function renderProjectFilters() {
    const labels = I18N[currentLang].work.filters;
    dom.projectFilters.innerHTML = FILTER_KEYS.map((key) => {
      const count =
        key === "all"
          ? PROJECTS.length
          : PROJECTS.filter((proj) => proj.categories.includes(key)).length;
      const isActive = key === currentFilter;

      return `
        <button
          type="button"
          role="tab"
          aria-selected="${String(isActive)}"
          data-filter="${escapeHtml(key)}"
          class="filter-tab${isActive ? " is-active" : ""}"
        >
          <span>${escapeHtml(labels[key])}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function renderProjects() {
    const dict = I18N[currentLang];
    dom.projectGrid.innerHTML = getFilteredProjects()
      .map((proj, idx) => {
        const d = proj.i18n[currentLang];
        const jsSet = new Set(proj.jsTags);
        const tagsHtml = proj.tags
          .map(
            (tag) =>
              `<span class="project-tag${
                jsSet.has(tag) ? " project-tag--js" : ""
              }">${escapeHtml(tag)}</span>`
          )
          .join("");

        const liveLinkHtml = proj.liveUrl
          ? `<a href="${escapeHtml(
              proj.liveUrl
            )}" target="_blank" rel="noopener noreferrer" class="icon-chip-link" data-direct-link="true">${escapeHtml(
              dict.work.liveShort
            )} ↗</a>`
          : "";

        return `
          <article
            class="project-card spotlight-card"
            style="--card-delay: ${idx * ANIM_TIMING.CARD_STAGGER_MS}ms;"
            tabindex="0"
            role="button"
            data-project-id="${escapeHtml(proj.id)}"
            aria-label="${escapeHtml(d.title)} — ${escapeHtml(dict.work.cardAction)}"
          >
            <div class="project-preview" style="background-color: ${proj.previewBg};">
              <div class="preview-header">
                <div class="preview-dots">
                  <span class="window-dot" style="background-color: ${proj.accentColor};"></span>
                  <span class="window-dot"></span>
                  <span class="window-dot"></span>
                  <span class="preview-label">${escapeHtml(d.previewHeader)}</span>
                </div>
                <span class="preview-metric-pill" style="background-color: ${proj.accentColor};">
                  ${escapeHtml(d.metric)}
                </span>
              </div>

              <div class="product-screen">
                <div class="screen-top-row">
                  <p class="screen-title">${escapeHtml(d.screenTitle)}</p>
                  <span class="screen-note">${escapeHtml(d.metricNote)}</span>
                </div>
                <p class="screen-detail">${escapeHtml(d.screenDetail)}</p>
                <div class="preview-insight">
                  <span class="insight-label">${escapeHtml(d.insightLabel)}</span>
                  <span class="insight-value">${escapeHtml(d.insightValue)}</span>
                </div>
              </div>
            </div>

            <div class="project-details">
              <div class="project-meta">
                <span class="project-type">${escapeHtml(d.category)}</span>
                <span class="project-year">${escapeHtml(proj.year)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(d.title)}</h3>
              <p class="project-summary">${escapeHtml(d.summary)}</p>
              <div class="project-tags">${tagsHtml}</div>
              <div class="project-footer-actions">
                <span class="case-study-link">
                  <span>${escapeHtml(dict.work.cardAction)}</span>
                  <span class="btn-arrow" aria-hidden="true">↗</span>
                </span>
                <div class="project-quick-links">
                  ${liveLinkHtml}
                  <a
                    href="${escapeHtml(proj.repoUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="icon-chip-link"
                    data-direct-link="true"
                  >GitHub ↗</a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderExtraRepos() {
    dom.extraReposGrid.innerHTML = EXTRA_REPOS.map((repo) => {
      const r = repo.i18n[currentLang];
      return `
        <a
          href="${escapeHtml(repo.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="extra-repo-card"
        >
          <span class="extra-repo-meta">${escapeHtml(repo.meta)}</span>
          <div class="extra-repo-title-row">
            <h3 class="extra-repo-title">${escapeHtml(r.title)}</h3>
            <span class="extra-repo-arrow" aria-hidden="true">↗</span>
          </div>
          <p class="extra-repo-desc">${escapeHtml(r.desc)}</p>
        </a>
      `;
    }).join("");
  }

  function renderSkillsMatrix() {
    dom.skillsMatrix.innerHTML = I18N[currentLang].about.skillGroups
      .map((group) => {
        const chipsHtml = group.items
          .map(
            (item) => `
              <span class="skill-chip${item.featured ? " skill-chip--featured" : ""}">
                ${item.featured ? '<span class="skill-chip-dot" aria-hidden="true"></span>' : ""}
                <span>${escapeHtml(item.name)}</span>
              </span>
            `
          )
          .join("");

        return `
          <div class="skill-group">
            <span class="skill-group-label">${escapeHtml(group.label)}</span>
            <div class="skill-chips">${chipsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderProcessSteps() {
    dom.processSteps.innerHTML = I18N[currentLang].process.steps
      .map(
        (step, idx) => `
          <article
            class="process-card reveal-on-scroll is-visible"
            style="--scroll-delay: ${idx * ANIM_TIMING.PROCESS_STAGGER_MS}ms;"
          >
            <div class="process-card-top">
              <span class="process-number-badge">${escapeHtml(step.num)}</span>
              <h3 class="process-title">${escapeHtml(step.title)}</h3>
            </div>
            <p class="process-detail">${escapeHtml(step.detail)}</p>
          </article>
        `
      )
      .join("");
  }

  /* ==========================================================================
     8. Case Study Modal
     ========================================================================== */
  function populateModal(projectId) {
    const proj = PROJECTS.find((p) => p.id === projectId);
    if (!proj) return;

    const dict = I18N[currentLang];
    const d = proj.i18n[currentLang];

    dom.modalAccentDot.style.backgroundColor = proj.accentColor;
    dom.modalCategory.textContent = d.category;
    dom.modalBadge.textContent = d.csBadge;
    dom.modalTitle.textContent = d.title;
    dom.modalSummary.textContent = d.csSummary;
    dom.modalChallenge.textContent = d.challenge;
    dom.modalRole.textContent = d.role;

    dom.modalTimeline.innerHTML = d.steps
      .map(
        ([num, title, desc]) => `
          <div class="timeline-step-card">
            <span class="timeline-step-num">${escapeHtml(num)}</span>
            <h4 class="timeline-step-title">${escapeHtml(title)}</h4>
            <p class="timeline-step-desc">${escapeHtml(desc)}</p>
          </div>
        `
      )
      .join("");

    dom.modalOutcomeTitle.textContent = d.outcomeTitle;
    dom.modalOutcomeDetail.textContent = d.outcomeDetail;

    const demoBtnHtml = proj.liveUrl
      ? `
        <a
          href="${escapeHtml(proj.liveUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="pill-btn pill-btn--paper"
        >
          <span>${escapeHtml(dict.modal.demoBtn)}</span>
          <span class="btn-arrow" aria-hidden="true">↗</span>
        </a>
      `
      : "";

    dom.modalLinks.innerHTML = `
      <a
        href="${escapeHtml(proj.repoUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="pill-btn pill-btn--dark"
      >
        <span>${escapeHtml(dict.modal.repoBtn)}</span>
        <span class="btn-arrow btn-arrow--lime" aria-hidden="true">↗</span>
      </a>
      ${demoBtnHtml}
    `;
  }

  function openModal(projectId, triggerEl) {
    activeProjectId = projectId;
    lastFocusedEl = triggerEl || document.activeElement;
    populateModal(projectId);
    dom.modalOverlay.hidden = false;
    document.body.classList.add("modal-open");
    dom.modalCloseBtn.focus();
  }

  function closeModal() {
    dom.modalOverlay.hidden = true;
    document.body.classList.remove("modal-open");
    activeProjectId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ==========================================================================
     9. Language Switcher
     ========================================================================== */
  function applyLanguage(lang) {
    const nextLang = lang === "en" ? "en" : "id";
    const isSwitch = hasInitialized && nextLang !== currentLang;

    currentLang = nextLang;
    localStorage.setItem(STORAGE_KEY, currentLang);
    document.documentElement.lang = currentLang;

    if (isSwitch && !prefersReducedMotion) {
      document.body.classList.remove("is-switching-lang");
      void document.body.offsetWidth;
      document.body.classList.add("is-switching-lang");
    }

    const dict = I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNestedValue(dict, el.getAttribute("data-i18n"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    refreshAnimatedHeadings(isSwitch);
    startCalmRoleRotator();
    renderProjectFilters();
    renderProjects();
    renderExtraRepos();
    renderSkillsMatrix();
    renderProcessSteps();

    if (activeProjectId) {
      populateModal(activeProjectId);
    }

    hasInitialized = true;
  }

  /* ==========================================================================
     10. Scroll Observers & Event Listeners
     ========================================================================== */
  function initScrollReveal() {
    const scrollEls = document.querySelectorAll(".reveal-on-scroll");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      scrollEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    scrollEls.forEach((el) => observer.observe(el));
  }

  let scrollTicking = false;

  function updateScrollProgressAndHeader() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    dom.scrollProgressBar.style.width = `${progress}%`;
    dom.siteHeader.classList.toggle("is-scrolled", scrollTop > 16);
    scrollTicking = false;
  }

  function initNavScrollSpy() {
    const sections = ["work", "about", "process"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll("[data-nav-link]");

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle(
                "is-active",
                link.getAttribute("data-nav-link") === activeId
              );
            });
          }
        });
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  function bindEvents() {
    dom.mobileMenuToggle.addEventListener("click", () => {
      const expanded = dom.mobileMenuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!expanded);
    });

    dom.mobileNavDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && !dom.mobileNavDrawer.hidden) {
        setMobileMenuOpen(false);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    dom.projectFilters.addEventListener("click", (e) => {
      const tab = e.target.closest(".filter-tab");
      if (!tab) return;
      const nextFilter = tab.getAttribute("data-filter");
      if (nextFilter && nextFilter !== currentFilter) {
        currentFilter = nextFilter;
        renderProjectFilters();
        renderProjects();
      }
    });

    dom.projectGrid.addEventListener("click", (e) => {
      if (e.target.closest("[data-direct-link='true']")) return;
      const card = e.target.closest(".project-card");
      if (card) {
        openModal(card.getAttribute("data-project-id"), card);
      }
    });

    dom.projectGrid.addEventListener("keydown", (e) => {
      if (e.target.closest("[data-direct-link='true']")) return;
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".project-card");
        if (card) {
          e.preventDefault();
          openModal(card.getAttribute("data-project-id"), card);
        }
      }
    });

    dom.modalOverlay.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close-modal") || e.target.closest("[data-close-modal]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.modalOverlay.hidden) {
          closeModal();
        } else if (!dom.mobileNavDrawer.hidden) {
          setMobileMenuOpen(false);
        }
      }
    });

    dom.backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(updateScrollProgressAndHeader);
        }
      },
      { passive: true }
    );
  }

  // Initialize application
  bindEvents();
  applyLanguage(currentLang);
  initScrollReveal();
  initNavScrollSpy();
  updateScrollProgressAndHeader();
})();
