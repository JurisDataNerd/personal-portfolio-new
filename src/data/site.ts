/**
 * Site content — edit this file to customize your portfolio.
 * Projects, contacts, copy, socials, and services all live here.
 */

export interface ProjectItem {
  id: string;
  slug: string;
  role: string;
  year: string;
  status: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  tags: string[];
  fullDescription: string;
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  nextProject: {
    title: string;
    year: string;
    role: string;
    href: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  points?: string[];
  logo?: string;
  tags: string[];
}

export interface QuoteItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: string;
}

export interface SkillMarqueeItem {
  name: string;
  icon: string;
  category: string;
}

export interface FeaturedInItem {
  id: string;
  title: string;
  publisher: string;
  date: string;
  category: string;
  url: string;
  image: string;
  imageAlt: string;
  summary: string;
}

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.fauzanarisanto.my.id",
  name: "Fauzan Arisanto",
  shortName: "Fauzan",
  lastName: "Arisanto",
  title: "Fullstack Web Developer",
  description:
    "Fauzan Arisanto is a fullstack web developer designing and building digital experiences with a focus on craft, motion, and interaction.",
  location: "based in indonesia",
  email: "arisantofauzan@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/JurisDataNerd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fauzanarisanto/" },
    { label: "Instagram", href: "https://www.instagram.com/fauzanarisanto/" },
    { label: "Twitter", href: "https://x.com/darkprince_oo" },
  ],
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
  /** Hero marquee lines — large scrolling role titles */
  marquee: ["Fullstack developer", "Software engineer", "Information & Technology enthusiast"],
  about: {
    title: "About",
    paragraphs: [
      "I design and develop digital experiences with a focus on craft, motion, and interaction — creating interfaces where every detail is intentional.",
      "Based in Indonesia, I work at the intersection of creativity and engineering. From complex backend architecture to frontend motion polish, I bring ideas to life with meticulous attention to detail.",
    ],
  },
  experience: {
    title: "Experiences",
    items: [
      {
        id: "01",
        role: "Head of Information & Technology",
        company: "PT Gadjah Medika Cendekia",
        period: "September 2025 — Present",
        location: "Yogyakarta, Indonesia",
        logo: "/medskill.webp",
        description:
          "Led technology development and engineering for MedSkill LMS and Praxis OSCE medical platforms, scaling systems to 1,000+ medical students across Indonesia.",
        points: [
          "Scaled MedSkill LMS to 1,000+ medical students across Indonesia for UKMPPD board preparation.",
          "Architected Praxis OSCE with AI Visual Standardized Patients across 10+ clinical exam stations.",
        ],
        tags: ["React", "Node.js", "Supabase", "PostgreSQL", "Express", "Payment Gateway"],
      },
      {
        id: "02",
        role: "Co-Founder",
        company: "Kairav Studio",
        period: "2026 — Present",
        location: "Yogyakarta, Indonesia",
        logo: "/kairav.png",
        description:
          "Co-founded Kairav Studio, a software house startup delivering custom websites, full-stack system integration, AI adoption, and IoT solutions from ideation to production.",
        points: [
          "Co-founded a software house startup built around turning product ideas into production-ready digital systems.",
          "Led full-stack delivery across custom websites, system integration, applied AI adoption, and IoT solutions.",
        ],
        tags: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "AI Integration", "IoT"],
      },
      {
        id: "03",
        role: "Fullstack Game & Web Developer",
        company: "Engineering Career Center (ECC)",
        period: "September 2026 — November 2026",
        location: "Yogyakarta, Indonesia",
        logo: "/ecc-logo.webp",
        description:
          "Architected and developed ECC Future Quest, an interactive 2D RPG learning management and talent assessment platform for 100+ participants in the SIAP IMPACT 2026 bootcamp by ECC & Kemendukbangga (BKKBN).",
        points: [
          "Developed ECC Future Quest for 100+ participants across a 3-stage innovation bootcamp funnel.",
          "Integrated Phaser 3 with React 18, powering 50+ interactive gamified quiz battles and quests.",
        ],
        tags: ["React 18", "TypeScript", "Phaser 3", "Vite", "Supabase", "PostgreSQL", "TailwindCSS"],
      },
      {
        id: "04",
        role: "Lead IT & Digital Support",
        company: "GENIUS UNU 2026 — PKKMB UNU Jogja",
        period: "August 2026 — September 2026",
        location: "Yogyakarta, Indonesia",
        logo: "/genius-logo-with-tagline.webp",
        description:
          "Architected and deployed a multi-portal real-time gamification and campus orientation platform for UNU Yogyakarta's 2026 orientation (PKKMB), engaging 400+ freshmen across 6 active zones.",
        points: [
          "Led a team of 5+ student developers to build and deploy real-time gamification for 400+ freshmen.",
          "Streamed live WebSocket leaderboard telemetry with sub-second (<200ms) latency across 9 checkpoints.",
        ],
        tags: ["Vue 3", "Nuxt 4", "Bun", "Elysia.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "WebSockets", "Docker"],
      },
      {
        id: "05",
        role: "Laboratory Assistant",
        company: "UNU Yogyakarta",
        period: "November 2025 - January 2026",
        location: "Yogyakarta, Indonesia",
        logo: "/unu.webp",
        description:
          "Lead Assistant for Web Programming & Programming Algorithms, mentoring 180+ students across 5 classes in full-stack web development and computer science fundamentals.",
        points: [
          "Mentored 180+ students across 5 classes in Web Programming (Next.js, PostgreSQL) and Algorithms (Python).",
          "Designed 14 practicum lab modules and evaluated 40+ final fullstack student capstone projects.",
        ],
        tags: ["Next.js", "Python", "Node.js", "PostgreSQL", "Data Structures", "Algorithms"],
      },
      {
        id: "06",
        role: "Cyber Security Track Mentor",
        company: "Informatics Study Jam — Himatika UNU Jogja",
        period: "2025",
        location: "Yogyakarta, Indonesia",
        logo: "/himatika.webp",
        description:
          "Mentored informatics students in Linux system administration, network defense fundamentals, and ethical hacking practices.",
        points: [
          "Mentored 35+ informatics students in Linux system administration and core network defense concepts.",
          "Conducted 8 hands-on lab sessions on vulnerability auditing and command-line ethical hacking tools.",
        ],
        tags: ["Cyber Security", "Linux", "Network Security", "Penetration Testing", "Ethical Hacking"],
      },
    ] as ExperienceItem[],

  },

  projects: {
    title: "Featured Work",
    hint: "[Scroll to explore more]",
    items: [
      {
        id: "01",
        slug: "kairav-studio",
        role: "Co-Founder & Fullstack Engineer",
        year: "2026",
        status: "On-going",
        title: "Kairav Studio",
        subtitle: "Software House Startup — Website, System Integration, AI & IoT",
        description:
          "A software house startup turning ideas into production-ready systems — delivering custom websites, full-stack system integration, AI adoption, and IoT solutions.",
        href: "/projects/kairav-studio",
        image: "/images/kairav-01.webp",
        imageAlt: "Kairav Studio Software House Showcase",
        gallery: [
          "/images/kairav-01.webp",
        ],
        tags: [
          "Next.js",
          "React",
          "TypeScript",
          "TailwindCSS",
          "Node.js",
          "PostgreSQL",
          "Framer Motion",
          "AI Integration",
          "IoT",
        ],
        fullDescription:
          "Kairav Studio is a software house startup built around the philosophy 'Dari ide sampai sistem yang jalan' (From idea to running system). As Co-Founder, I lead product architecture and full-stack delivery across four core pillars: bespoke websites and landing pages, end-to-end system integration, practical AI adoption, and IoT-connected software ecosystems — shipping real-world platforms including GENIUS UNU Jogja 2026 and ECC SIAP IMPACT Future Quest.",
        features: [
          "Custom Website & Web App Engineering: High-craft interfaces, interactive motion, and scalable full-stack architectures",
          "End-to-End System Integration: Connecting APIs, databases, payment gateways, and multi-portal workflows",
          "Applied AI Adoption: Practical LLM workflows, automation, and intelligent product features tailored to business needs",
          "IoT & Connected Solutions: Bridging hardware telemetry, real-time dashboards, and cloud infrastructure",
        ],
        nextProject: {
          title: "Paparisa Coffee POS",
          year: "2026",
          role: "Full-Stack & Mobile Engineer",
          href: "/projects/paparisa-coffee-pos",
        },
      },
      {
        id: "02",
        slug: "paparisa-coffee-pos",
        role: "Full-Stack & Mobile Engineer",
        year: "2026",
        status: "Completed",
        title: "Paparisa Coffee POS",
        subtitle: "Offline-First POS, QR Self-Order & Mobile Cashier Suite",
        description:
          "An offline-first Point of Sale ecosystem built for Paparisa Coffee in Banda Neira, combining a Next.js 15 PWA cashier & analytics dashboard, a QR self-order menu, and an Expo React Native Android app with SQLite sync and Bluetooth ESC/POS thermal printing.",
        href: "/projects/paparisa-coffee-pos",
        image: "/images/paparisa-3.png",
        imageAlt: "Paparisa Coffee POS Cashier & Analytics Suite Showcase",
        gallery: [
          "/images/paparisa-3.png",
          "/images/paparisa-2.png",
          "/images/paparisa-1.png",
        ],
        tags: [
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Prisma",
          "PostgreSQL",
          "Supabase",
          "Expo",
          "React Native",
          "SQLite",
          "IndexedDB",
          "Recharts",
        ],
        fullDescription:
          "An offline-first Point of Sale ecosystem built for Paparisa Coffee in Banda Neira, combining a Next.js 15 PWA cashier & analytics dashboard, a public QR self-order digital menu (/menu), and an Expo React Native Android app with local SQLite synchronization and 58mm Bluetooth ESC/POS thermal receipt printing. Engineered for island-grade network reliability with Service Worker + IndexedDB outbox queuing, WIT-aligned shift management, stock movement ledger, 4-role RBAC, and Recharts financial analytics.",
        features: [
          "Offline-first web POS via Service Worker + IndexedDB outbox queue and background sync",
          "WIT-aligned shift management, stock movement ledger, 4-role RBAC, and Recharts financial analytics",
          "Public QR digital menu (/menu) with drink customization and QRIS/Cash/Transfer checkout",
          "Expo React Native Android app with expo-sqlite local storage and 58mm Bluetooth ESC/POS receipt printing",
        ],
        liveUrl: "https://paparisa-pos.vercel.app/",
        nextProject: {
          title: "ECC Future Quest",
          year: "2026",
          role: "Lead Fullstack Developer",
          href: "/projects/ecc-future-quest",
        },
      },
      {
        id: "03",
        slug: "ecc-future-quest",
        role: "Lead Fullstack Developer",
        year: "2026",
        status: "Completed",
        title: "ECC Future Quest",
        subtitle: "Gamified 2D RPG Learning & Talent Selection Platform",
        description:
          "An interactive 2D RPG learning and talent-selection web platform developed for SIAP IMPACT 2026 by ECC & Kemendukbangga (BKKBN), onboarding and evaluating 100+ participants across 3 competitive stages.",
        href: "/projects/ecc-future-quest",
        image: "/images/ecc-future-quest-1.png",
        imageAlt: "ECC Future Quest 2D RPG Platform Showcase",
        gallery: [
          "/images/ecc-future-quest-1.png",
          "/images/ecc-future-quest-2.png",
          "/images/ecc-future-quest-3.png",
          "/images/ecc-future-quest-4.png",
        ],
        tags: [
          "React 18",
          "TypeScript",
          "Phaser 3",
          "Vite",
          "Supabase",
          "PostgreSQL",
          "TailwindCSS",
          "Bun",
          "Python",
        ],
        fullDescription:
          "ECC Future Quest is a full-stack, gamified learning and talent-selection web application developed for SIAP IMPACT 2026, a prestigious national innovation bootcamp initiated by ECC in partnership with Kemendukbangga (Ministry of Population and Family Development / BKKBN). The platform successfully onboarded and evaluated 100+ top participants across a 3-stage competitive bootcamp funnel (Discover, Build, and Pitch), narrowing them down to final cohorts through gamified deliverables, interactive quiz monster battles, and real-time assessments.",
        features: [
          "Immersive 2D RPG Exploration: Custom Phaser 3 engine with top-down tilemaps, WASD / virtual touch-joystick controls, and interactive in-game quest boards",
          "Knowledge Quest & Quiz Battles: Interactive battle system where participants fight Quiz Monsters and Stage Bosses by answering technical questions to earn XP",
          "Multi-Stage Bootcamp Milestones: 3 sequential bootcamp stages (Discover, Build, Pitch) with automated deadline trackers and dynamic progression locks",
          "Role-Based Access Control (RBAC): Dedicated environments for Participant Journey (RPG map & XP leaderboard), Mentor Workspace (review queue & rubrics), and Admin Operations (talent pool directory)",
        ],
        githubUrl: "https://github.com/fauzanarisanto",
        liveUrl: "https://bootcamp-siapimpact.ecc.co.id/",
        nextProject: {
          title: "Medskill Indonesia LMS",
          year: "2025",
          role: "Fullstack Developer",
          href: "/projects/medskill-lms",
        },
      },
      {
        id: "04",
        slug: "medskill-lms",
        role: "Fullstack Developer",
        year: "2025",
        status: "Completed",
        title: "Medskill Indonesia LMS",
        subtitle: "Medical E-Learning Platform",
        description:
          "An all-in-one medical learning management platform with automated credit tracking, interactive clinical quizzes, and adaptive video streaming.",
        href: "/projects/medskill-lms",
        image: "/images/medskill-1.png",
        imageAlt: "Medskill Indonesia LMS Showcase",
        gallery: [
          "/images/medskill-1.png",
          "/images/medskill-2.png",
          "/images/medskill-3.png",
          "/images/medskill-4.png",
          "/images/medskill-5.png",
        ],
        tags: ["React 19", "TypeScript", "Node.js", "Express", "PostgreSQL", "Supabase", "TailwindCSS", "Framer Motion", "Cloudflare R2", "Midtrans Payment Gateway"],
        fullDescription:
          "This project pushed back on the idea that online medical training is just dry static content. Through research-driven design and systematic experimentation, I explored how healthcare education can come alive through interaction — blending real-time progress analytics, interactive diagnostic quizzes, and adaptive video streaming into an experience that invites medical professionals to actively master clinical skills.",
        features: [
          "Interactive course player with adaptive video playback & chapter bookmarks",
          "Real-time diagnostic quiz engine with detailed performance analytics",
          "Automated PDF certificate generation & QR code verification",
          "Comprehensive administrator analytics suite and user role permissions",
        ],
        githubUrl: "https://github.com/fauzanarisanto",
        liveUrl: "https://medskillindonesia.com",
        nextProject: {
          title: "Praxis by Medskill",
          year: "2025",
          role: "OSCE Simulation Platform",
          href: "/projects/praxis-osce",
        },
      },
      {
        id: "05",
        slug: "praxis-osce",
        role: "Lead Developer",
        year: "2026",
        status: "On-going",
        title: "Praxis by Medskill",
        subtitle: "OSCE Simulation Platform",
        description:
          "An interactive clinical exam simulator enabling medical students to practice OSCE stations with virtual patient interactions, timers, and instant rubrics.",
        href: "/projects/praxis-osce",
        image: "/images/praxis-1.png",
        imageAlt: "Praxis by Medskill OSCE Simulation Showcase",
        gallery: [
          "/images/praxis-1.png",
          "/images/praxis-2.png",
          "/images/praxis-3.png",
        ],
        tags: ["React 19", "TypeScript", "WebSockets", "Node.js", "TailwindCSS", "Framer Motion"],
        fullDescription:
          "Praxis by Medskill Indonesia is a specialized OSCE (Objective Structured Clinical Examination) simulation suite. Designed to emulate real medical board examination stations, students navigate step-by-step diagnostic checklists, physical examination hot-spots, vitals monitors, and timed evaluation rubrics.",
        features: [
          "Interactive patient simulation canvas with clickable physical exam points",
          "Live vitals monitor feed (ECG, Blood Pressure, SpO2, Respiratory Rate)",
          "Station countdown timer with automated step scoring and feedback",
          "Comprehensive guideline repository & student performance logbook",
        ],
        githubUrl: "https://github.com/fauzanarisanto",
        liveUrl: "https://osce.medskillindonesia.com",
        nextProject: {
          title: "Genius UNU 2026",
          year: "2026",
          role: "Gamified Campus Orientation Platform",
          href: "/projects/genius-unu",
        },
      },
      {
        id: "06",
        slug: "genius-unu",
        role: "Lead IT & Digital Support",
        year: "2026",
        status: "Completed",
        title: "Genius UNU 2026",
        subtitle: "Real-Time Gamified Orientation & Campus Exploration Platform",
        description:
          "A real-time gamified campus orientation ecosystem featuring multi-role mobile web portals, interactive RPG quest modules, QR-based check-ins, and dynamic live leaderboards for 400+ university freshmen.",
        href: "/projects/genius-unu",
        image: "/images/genius-unu.jpg",
        imageAlt: "Genius UNU 2026 Gamified Campus Exploration Platform Showcase",
        gallery: [
          "/images/genius-unu.jpg",
        ],
        tags: [
          "Vue 3",
          "Nuxt 4",
          "Bun",
          "Elysia.js",
          "TypeScript",
          "PostgreSQL",
          "Drizzle ORM",
          "WebSockets",
          "Docker",
          "TailwindCSS",
        ],
        fullDescription:
          "Architected and deployed a multi-portal, high-concurrency gamification platform for Universitas Nahdlatul Ulama (UNU) Yogyakarta's 2026 orientation event (PKKMB). The system modernized physical campus exploration by turning 6 active building floors into a retro RPG-themed questline, enabling 400+ incoming freshmen to complete verified interactive challenges, scan QR stamps, and compete on a live real-time leaderboard.",
        features: [
          "Monorepo Architecture & Micro-Portals: Built a unified Bun-powered monorepo housing a mobile-first Vue 3 user PWA, an administrative Nuxt 4 portal with granular RBAC, and a lightweight Elysia/Hono backend microservice with shared type-safe domain contracts",
          "Interactive Gamification Engine: Developed a plug-and-play mini-game runtime across 9 physical checkpoints with 51 verified knowledge questions, retro RPG mechanics, XP progression, and instant golden stamp unlocks",
          "Role-Based Onboarding & Attendance Flow: Implemented end-to-end QR code validation workflows serving 3 distinct operator roles: Super Admins (live telemetry), Student Mentors/Buddies (mobile FGD evaluation), and Student Club (Ormawa) PICs (booth stamping & attendance verification)",
          "Real-Time Data Streaming: Leveraged WebSockets and optimized PostgreSQL queries via Drizzle ORM to broadcast instant leaderboard score adjustments and stamp verification events for 400+ concurrent participants with sub-second latency",
          "Resilient Production Deployment: Containerized the entire ecosystem with Docker Compose, orchestrating isolated backend, database, and client services with zero downtime and automated database seeding pipelines",
        ],
        githubUrl: "https://github.com/JurisDataNerd",
        nextProject: {
          title: "ChainAid Web3 Donation",
          year: "2024",
          role: "Web3 & Smart Contract Integration",
          href: "/projects/chainaid",
        },
      },
      {
        id: "07",
        slug: "chainaid",
        role: "Web3 & Smart Contract Integration",
        year: "2024",
        status: "Completed",
        title: "ChainAid Web3 Donation",
        subtitle: "Transparent Crypto Philanthropy",
        description:
          "A decentralized Web3 donation platform ensuring 100% financial transparency using smart contracts and real-time transaction tracking.",
        href: "/projects/chainaid",
        image: "/images/chainaid-1.png",
        imageAlt: "ChainAid Web3 Donation Showcase",
        gallery: ["/images/chainaid-1.png",
          "/images/chainaid-2.png",
          "/images/chainaid-3.png",
          "/images/chainaid-4.png",
        ],
        tags: ["Next.js", "Solidity", "Ethers.js / Viem", "TailwindCSS", "Framer Motion"],
        fullDescription:
          "ChainAid Web3 Donation provides an immutable, transparent ledger for global charitable causes. Donors connect Web3 wallets (MetaMask, WalletConnect) to stream crypto contributions directly to audited smart contract vaults with real-time distribution tracking.",
        features: [
          "Web3 wallet connection with multi-chain support (Ethereum, Polygon)",
          "Real-time streaming transaction visualizer powered by smart contract events",
          "Transparent fund allocation breakdown (Distributed vs. Reserve)",
          "Instant campaign creation with verified multisig governance",
        ],
        githubUrl: "https://github.com/JurisDataNerd/frontend_chainaid_web3",
        liveUrl: "https://chainaidsepolia.vercel.app/",
        nextProject: {
          title: "Agrinuklir Smart Farming Education",
          year: "2025",
          role: "Project Manager",
          href: "/projects/agrinuklir",
        }
      },
      {
        id: "08",
        slug: "agrinuklir",
        role: "Project Manager",
        year: "2025",
        status: "Completed",
        title: "AgriNuklir",
        subtitle: "Smart Farming Education with Nuclear Technology",
        description:
          "A web-based educational platform designed to introduce the peaceful use of nuclear technology in agriculture for students, young farmers, and rural communities. - Awarded Top 13 National Finalist at Global Hackatom Indonesia 2025.",
        href: "/projects/agrinuklir",
        image: "/images/agrinuklir-1.png",
        imageAlt: "AgriNuklir Platform Showcase",
        gallery: [
          "/images/agrinuklir-1.png",
          "/images/agrinuklir-2.png",
          "/images/agrinuklir-3.png",
          "/images/agrinuklir-4.png",
        ],
        tags: ["React", "Vite", "Supabase", "Netlify"],
        fullDescription:
          "Developed in association with Universitas Nahdlatul Ulama Yogyakarta (UNU Jogja), AgriNuklir aims to close the literacy gap and reduce misconceptions regarding nuclear technology in Indonesia. The platform empowers users with interactive learning tools to adopt science-based smart farming, successfully earning a spot as a Top 13 National Finalist at Global Hackatom Indonesia 2025.",
        features: [
          "Structured learning modules with localized nuclear-agriculture content",
          "Rule-based AI chatbot to answer questions interactively",
          "Hands-on simulations exploring nuclear techniques in farming scenarios",
          "Score-based quizzes, certificates, and community discussion forums",
        ],
        githubUrl: "https://github.com/JurisDataNerd",
        liveUrl: "https://agrinuklir.netlify.app",
        nextProject: {
          title: "Sistem Informasi Manajemen Kos (SISEMOK)",
          year: "2025",
          role: "Fullstack Developer",
          href: "/projects/sisemok",
        },
      },
      {
        id: "09",
        slug: "sisemok",
        role: "Fullstack Developer",
        year: "2025",
        status: "Completed",
        title: "Sistem Informasi Manajemen Kos (SISEMOK)",
        subtitle: "Web-based Boarding House Management System",
        description:
          "A comprehensive web application designed to streamline the management of boarding houses, including tenant tracking, payment processing, and maintenance requests. - Awarded 1st Place in the 2025 Informatics Studios 2.0 Final Project Competition at Universitas Nahdlatul Ulama Yogyakarta (UNU Jogja).",
        href: "/projects/sisemok",
        image: "/images/sisemok-1.png",
        imageAlt: "SISEMOK Platform Showcase",
        gallery: [
          "/images/sisemok-1.png",
          "/images/sisemok-2.png"
        ],
        tags: ["PHP", "MySQL", "TailwindCSS"],
        fullDescription:
          "SISEMOK is a web-based application that simplifies the management of boarding houses. It allows landlords to efficiently track tenants, manage payments, and handle maintenance requests, all in one platform. The system is designed to improve operational efficiency and enhance the tenant experience. Awarded 1st Place in the 2025 Informatics Studios 2.0 Final Project Competition at Universitas Nahdlatul Ulama Yogyakarta (UNU Jogja).",
        features: [
          "Tenant management with detailed profiles and history",
          "Automated payment tracking and invoicing system",
          "Maintenance request submission and tracking",
          "User-friendly dashboard for landlords and tenants",
        ],
        githubUrl: "https://github.com/JurisDataNerd/SiSemok",
        nextProject: {
          title: "Santri : Seeds of Hope",
          year: "2025",
          role: "Game Developer",
          href: "/projects/santri-seeds-of-hope",
        },
      },
      {
        id: "10",
        slug: "santri-seeds-of-hope",
        role: "Game Developer",
        year: "2025",
        status: "Completed",
        title: "Santri : Seeds of Hope",
        subtitle: "A Digital Behavioral Intervention for SDG 12",
        description:
          "An interactive RPG simulation designed as a behaviour-changing tool for the Nahdlatul Ulama ecosystem. Presented via a project video (YouTube).",
        href: "/projects/santri-seeds-of-hope",
        image: "/images/santri-1.png",
        imageAlt: "SANTRI: The Seeds of Hope Video Preview",
        gallery: ["/images/santri-1.png",
          "/images/santri-2.png",
          "/images/santri-3.png",
          "/images/santri-4.png",
        ],
        tags: ["Game Design", "Behavioral Intervention", "SDG 12", "Replit AI"],
        fullDescription:
          `"SANTRI: The Seeds of Hope" is an interactive RPG simulation designed as a "behavior-changing tool" for the 150-million-member Nahdlatul Ulama (NU) ecosystem. Developed using Replit AI in an agile methodology, the game bridges traditional Pesantren values with modern environmentalism.

      Innovation & Features:
      - Invisible Learning: Players master complex UN frameworks through localized RPG diplomacy.
      - Green Ledger Mechanic: Success is achieved by presenting real-world evidence and blueprints to community leaders.
      - The Final Commitment: A groundbreaking fourth-wall-breaking finale where players must type a tangible, real-world environmental pledge to complete their journey.

      SDG 12 (11/11) Alignment:
      We have meticulously mapped and embedded all 11 sub-targets of SDG 12 (Responsible Consumption & Production): 12.1 - 12.8 cover SCP policies, resource management, food waste, and education. 12.a - 12.c target tech transfer, sustainable tourism, and fossil-fuel subsidy rationalization.`,
        features: [
          "Interactive RPG simulation blending local culture and environmental education",
          "Invisible-learning design to teach UN frameworks through gameplay",
          "Green Ledger mechanic requiring real-world evidence submissions",
          "Final pledge mechanic that asks players for a tangible environmental commitment",
          "Project awarded Top 10 Finalist and Special Jury Recognition at QS Impact Youth Summit 2025",
        ],
        liveUrl: "https://seeds-of-hope-eight.vercel.app/",
        nextProject: {
          title: "Kairav Studio",
          year: "2026",
          role: "Co-Founder & Fullstack Engineer",
          href: "/projects/kairav-studio",
        },
      },
    ] as ProjectItem[],
  },
  featuredIn: {
    title: "Featured In",
    tag: "Press & Mentions",
    items: [
      {
        id: "unu-medskill-leadership",
        title: "From Internship to Leadership: Entrusted to Lead Technology Development at a Medical Startup",
        publisher: "UNU Jogja Press",
        date: "August 2026",
        category: "Leadership & MedTech",
        url: "https://unu-jogja.ac.id/en/news/berawal-dari-magang-mahasiswa-informatika-unu",
        image: "/images/press/unu-magang-medskill.webp",
        imageAlt: "Fauzan Arisanto featured in UNU Jogja News regarding MedSkill leadership",
        summary:
          "Official coverage detailing the progression from software engineering intern to heading tech development and platform architecture at MedSkill LMS.",
      },
      {
        id: "unu-qs-impact-challenge",
        title: "Supporting Indonesia Emas: Earns Special Jury Recognition at QS Impact Challenge with Educational Game",
        publisher: "UNU Jogja Press",
        date: "July 2026",
        category: "Global Challenge · SDG 12",
        url: "https://unu-jogja.ac.id/en/news/supporting-indonesia-emas-vision-unu-jogja-earns",
        image: "/images/press/unu-qs-impact.webp",
        imageAlt: "SANTRI educational game recognition at QS Impact Skills Challenge",
        summary:
          "Honored with Special Jury Recognition at the international QS Impact Skills Challenge 2026 for developing SANTRI: The Seeds of Hope, a gamified sustainability simulation.",
      },
      {
        id: "unu-informatics-studio",
        title: "UNU Jogja Informatics Students Showcase Digital Innovation Through Informatics Studio 2.0",
        publisher: "UNU Jogja Press",
        date: "July 2025",
        category: "Exhibition · 1st Place",
        url: "https://unu-jogja.ac.id/en/news/unu-jogja-informatics-students-showcase-digital-innovation",
        image: "/images/press/unu-informatics-studio.webp",
        imageAlt: "Informatics Studio 2.0 digital innovation exhibition featuring SISEMOK",
        summary:
          "Showcase of advanced student-led digital software and web engineering, spotlighting the 1st place award-winning SISEMOK smoking cessation platform.",
      },
      {
        id: "unu-labsos-deployment",
        title: "UNU Jogja Sends 125 Students to 32 Labsos Partners, Promoting Collaboration and Real-World Impact",
        publisher: "UNU Jogja Press",
        date: "February 2026",
        category: "Field Action & Community Impact",
        url: "https://unu-jogja.ac.id/id/news/unu-jogja-lepas-125-mahasiswa-ke-32-mitra-labsos",
        image: "/images/press/unu-labsos-pelepasan.webp",
        imageAlt: "UNU Jogja Social Laboratory deployment to 32 partners",
        summary:
          "Institutional deployment mobilizing tech and social innovation across regional partners, fostering collaborative real-world problem solving.",
      },
    ] as FeaturedInItem[],
  },
  quote: {
    text: "The web is loud, and most brands just blend into it. I work across design, frontend, and backend all at once — building digital experiences that feel as sharp as they look. Nothing gets handed off between teams or lost in translation, because I build every layer myself. That's how the identity we create together actually holds up once it's live. If your product deserves to be seen, let's make sure people can't look away.",
  },
  quotes: [
    {
      id: "jensen-1",
      quote: "Greatness is not intelligence. Greatness comes from character, and character isn't formed out of smart people — it is formed out of people who suffered.",
      author: "Jensen Huang",
      role: "Founder & CEO, NVIDIA",
      category: "Mindset & Resilience",
    },
    {
      id: "jobs-1",
      quote: "Design is not just what it looks like and feels like. Design is how it works.",
      author: "Steve Jobs",
      role: "Co-founder, Apple",
      category: "Design & Craft",
    },
    {
      id: "torvalds-1",
      quote: "Talk is cheap. Show me the code.",
      author: "Linus Torvalds",
      role: "Creator of Linux & Git",
      category: "Engineering Truth",
    },
    {
      id: "huang-2",
      quote: "Software is eating the world, but AI is eating software. Run, don't walk. Either you are running for food, or you are running from becoming food.",
      author: "Jensen Huang",
      role: "Founder & CEO, NVIDIA",
      category: "Velocity & AI Era",
    },
    {
      id: "graham-1",
      quote: "Make something people want. Relentlessly resourceful builders win because they never surrender when things seem impossible.",
      author: "Paul Graham",
      role: "Co-founder, Y Combinator",
      category: "Product Philosophy",
    },
    {
      id: "jobs-2",
      quote: "The people who are crazy enough to think they can change the world are the ones who do.",
      author: "Steve Jobs",
      role: "Co-founder, Apple",
      category: "Conviction",
    },
    {
      id: "kay-1",
      quote: "The best way to predict the future is to invent it. People who are really serious about software should make their own hardware.",
      author: "Alan Kay",
      role: "Computer Science Pioneer",
      category: "Innovation",
    },
    {
      id: "ive-1",
      quote: "Simplicity is not the lack of clutter. Simplicity is essentially describing the purpose and place of an object and product.",
      author: "Jony Ive",
      role: "Former Chief Design Officer, Apple",
      category: "Minimalist Craft",
    },
    {
      id: "naval-1",
      quote: "Code and media are permissionless leverage. You can create software that works for you while you sleep.",
      author: "Naval Ravikant",
      role: "Entrepreneur & Investor",
      category: "Leverage & Code",
    },
    {
      id: "nadella-1",
      quote: "Our industry does not respect tradition — it only respects innovation. Don't be a know-it-all, be a learn-it-all.",
      author: "Satya Nadella",
      role: "CEO, Microsoft",
      category: "Continuous Learning",
    },
  ] as QuoteItem[],
  skills: {
    title: "Skills & Technologies",
    subtitle: "Technologies & Engineering Stack",
    marquee: [
      { name: "React", icon: "react", category: "Frontend" },
      { name: "Next.js", icon: "nextdotjs", category: "Frontend" },
      { name: "TypeScript", icon: "typescript", category: "Frontend" },
      { name: "TailwindCSS", icon: "tailwindcss", category: "Frontend" },
      { name: "Figma", icon: "figma", category: "Design & UI" },

      { name: "Node.js", icon: "nodejs", category: "Backend" },
      { name: "PostgreSQL", icon: "postgresql", category: "Backend" },
      { name: "Supabase", icon: "supabase", category: "Backend" },
      { name: "MongoDB", icon: "mongodb", category: "Backend" },
      { name: "Express.js", icon: "express", category: "Backend" },

      { name: "Linux", icon: "linux", category: "OS & DevOps" },
      { name: "Docker", icon: "docker", category: "DevOps & Containers" },
      { name: "GitHub", icon: "github", category: "Version Control" },
      { name: "VS Code", icon: "visual-studio-code", category: "Developer Tools" },
      { name: "Vercel", icon: "vercel", category: "Deployment" },
      { name: "Cloudflare", icon: "cloudflare", category: "Infrastructure" },

      { name: "ChatGPT", icon: "openai", category: "AI Tooling" },
      { name: "Claude", icon: "claude", category: "AI Tooling" },
      { name: "Qwen AI", icon: "qwen", category: "AI Models" },
      { name: "DeepSeek", icon: "deepseek", category: "AI Models" },
      { name: "GitHub Copilot", icon: "github-copilot", category: "AI Assistant" },
      { name: "Python", icon: "python", category: "Language & AI" },
    ] as SkillMarqueeItem[],






    closing:
      "Engineering is not just about writing code; it's about crafting reliable systems, fluid user interactions, and meaningful digital products. From high-throughput APIs to pixel-perfect micro-animations, I build end-to-end applications that perform effortlessly under scale.",
  },
  contact: {
    id: "contact",
    intro:
      "For enquiries, collaboration requests or job opportunities, don't hesitate to reach out!",
    cta: "Get in touch",
  },
  footer: {
    credit: "Designed & Developed by Fauzan Arisanto",
    brand: "Fauzan Arisanto",
  },
  portrait: {
    src: "/images/fauzan.png",
    alt: "Portrait of Fauzan Arisanto",
  },
} as const;

export type Site = typeof site;
export type Project = (typeof site.projects.items)[number];
export type Experience = (typeof site.experience.items)[number];
export type SkillCategory = SkillMarqueeItem;
export type FeaturedIn = FeaturedInItem;


