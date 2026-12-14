/**
 * Shared SEO & content catalog for dedicated Service Landing Pages.
 * Imported by both `src/pages/ServicePage.jsx` (runtime) and
 * `scripts/prerender-seo.mjs` (build-time static HTML generation).
 */

export const SITE_BASE_URL = 'https://www.irfanhariyanto.my.id';

export const SERVICES_CATALOG = [
  {
    slug: 'web-development',
    path: '/layanan/web-development',
    categoryFilter: 'Development',
    accent: '#2563eb',
    metaTitle: {
      id: 'Jasa Pembuatan Website & Aplikasi Web Sumenep — Irfan Hariyanto',
      en: 'Full-Stack Web & Application Development — Irfan Hariyanto',
    },
    metaDescription: {
      id: 'Jasa pembuatan website profesional, company profile, sistem informasi, dan aplikasi web full-stack (React, Next.js, Laravel, MySQL, C#) di Sumenep, Jawa Timur & remote seluruh Indonesia.',
      en: 'Professional full-stack web development, company profiles, information systems, and custom web applications using React, Next.js, Laravel, MySQL, and C# by Irfan Hariyanto.',
    },
    keywords:
      'jasa pembuatan website Sumenep, jasa web developer Madura, full-stack developer Jawa Timur, jasa sistem informasi, React developer Indonesia, Irfan Hariyanto',
    badge: {
      id: 'LAYANAN 01 // WEB & SOFTWARE ENGINEERING',
      en: 'SERVICE 01 // WEB & SOFTWARE ENGINEERING',
    },
    title: {
      id: 'Jasa Pembuatan Website & Aplikasi Web',
      en: 'Full-Stack Web & Application Development',
    },
    subtitle: {
      id: 'Membangun website cepat, responsif, SEO-friendly, dan sistem informasi berbasis web maupun desktop yang dirancang khusus untuk kebutuhan bisnis, instansi, dan organisasi Anda.',
      en: 'Building fast, responsive, SEO-friendly websites and custom web/desktop information systems tailored for businesses, institutions, and organizations.',
    },
    deliverables: {
      id: [
        'Website Company Profile, Portofolio, & Landing Page berkecepatan tinggi',
        'Sistem Informasi Manajemen (Dashboard Admin, CRUD Database, & Autentikasi)',
        'Integrasi REST API, Supabase, PostgreSQL, MySQL, dan Deployment Vercel',
        'Optimasi SEO Teknis (Core Web Vitals, Meta Tags, Sitemap, & Structured Data)',
      ],
      en: [
        'High-speed Company Profiles, Portfolios, and Conversion Landing Pages',
        'Management Information Systems (Admin Dashboard, Database CRUD, & Auth)',
        'REST API, Supabase, PostgreSQL, MySQL Integration & Cloud Deployment',
        'Technical SEO Optimization (Core Web Vitals, Meta Tags, Sitemap, & Schema)',
      ],
    },
    techStack: ['React.js', 'Next.js', 'TypeScript', 'Laravel', 'Tailwind CSS', 'Supabase', 'MySQL', 'C# WinForms'],
    faqs: {
      id: [
        {
          q: 'Berapa lama pengerjaan satu website?',
          a: 'Landing page atau company profile umumnya selesai dalam 5–10 hari kerja, sedangkan aplikasi web kustom dengan dashboard admin membutuhkan 2–4 minggu tergantung kompleksitas fitur.',
        },
        {
          q: 'Apakah melayani klien di luar Sumenep / Jawa Timur?',
          a: 'Ya. Selain tatap muka di area Sumenep & Madura, seluruh proses diskusi, revisi, dan serah terima proyek dapat dilakukan secara remote untuk klien di seluruh Indonesia.',
        },
      ],
      en: [
        {
          q: 'How long does it take to build a website?',
          a: 'Landing pages and company profiles typically take 5–10 business days, while custom web apps with admin dashboards take 2–4 weeks depending on scope.',
        },
        {
          q: 'Do you work with remote clients?',
          a: 'Yes. I collaborate remotely with clients across Indonesia and internationally, with transparent milestones and clean documentation.',
        },
      ],
    },
  },
  {
    slug: 'bot-whatsapp',
    path: '/layanan/bot-whatsapp',
    categoryFilter: 'Development',
    accent: '#059669',
    metaTitle: {
      id: 'Jasa Pembuatan Bot WhatsApp Otomatis (Baileys Node.js) — Irfan Hariyanto',
      en: 'WhatsApp Bot Automation & Multi-Device Systems — Irfan Hariyanto',
    },
    metaDescription: {
      id: 'Jasa pembuatan bot WhatsApp otomatis berbasis Node.js & Baileys Multi-Device untuk auto-reply pelanggan, notifikasi transaksi, manajemen grup, dan integrasi AI/database.',
      en: 'Custom WhatsApp bot development powered by Node.js & Baileys Multi-Device for customer auto-reply, transaction alerts, group automation, and AI/database integration.',
    },
    keywords:
      'jasa pembuatan bot WhatsApp, bot WhatsApp Baileys Node.js, jasa bot WA otomatis, WhatsApp automation Indonesia, Chitanda Eru Bot, Irfan Hariyanto',
    badge: {
      id: 'LAYANAN 02 // WHATSAPP BOT AUTOMATION',
      en: 'SERVICE 02 // WHATSAPP BOT AUTOMATION',
    },
    title: {
      id: 'Jasa Pembuatan Bot WhatsApp Otomatis',
      en: 'WhatsApp Bot & Messaging Automation',
    },
    subtitle: {
      id: 'Pengembangan sistem bot WhatsApp Multi-Device berbasis Node.js & Baileys yang modular, stabil 24/7, serta siap diintegrasikan dengan AI, database, maupun webhook bisnis Anda.',
      en: 'Modular, 24/7 multi-device WhatsApp bot systems built on Node.js & Baileys, ready to integrate with AI assistants, databases, and business webhooks.',
    },
    deliverables: {
      id: [
        'Bot Auto-Reply Customer Service 24/7 & Katalog Produk Interaktif',
        'Integrasi Notifikasi Otomatis (Order, Pembayaran, Form Website, & Reminder)',
        'Arsitektur Plugin Modular berbasis Baileys MD + Manajemen Sesi Stabil',
        'Integrasi AI Assistant (Gemini / OpenAI) & Sinkronisasi Database MySQL/Supabase',
      ],
      en: [
        '24/7 Customer Service Auto-Reply & Interactive Product Catalog Bots',
        'Automated Alerts (Orders, Payments, Website Forms, & Reminders)',
        'Modular Plugin Architecture on Baileys MD with Stable Session Handling',
        'AI Assistant Integration (Gemini / OpenAI) & MySQL/Supabase Sync',
      ],
    },
    techStack: ['Node.js', 'TypeScript', 'JavaScript', 'Baileys MD', 'REST API', 'MySQL', 'Supabase', 'AI API'],
    faqs: {
      id: [
        {
          q: 'Apakah bot WhatsApp bisa berjalan 24 jam tanpa HP menyala?',
          a: 'Ya. Menggunakan protokol WhatsApp Multi-Device (Baileys), bot dijalankan di server/VPS sehingga tetap aktif 24/7 meskipun ponsel utama sedang offline.',
        },
        {
          q: 'Apakah fitur bot bisa disesuaikan dengan alur bisnis saya?',
          a: 'Bisa sepenuhnya. Mulai dari balasan otomatis berbasis kata kunci, integrasi Google Sheets/Database, hingga asisten AI yang menjawab pertanyaan pelanggan secara natural.',
        },
      ],
      en: [
        {
          q: 'Can the WhatsApp bot run 24/7 without keeping my phone online?',
          a: 'Yes. Using WhatsApp Multi-Device (Baileys), the bot runs on a server/VPS and stays online 24/7 independently.',
        },
        {
          q: 'Can commands and workflows be customized?',
          a: 'Completely. From keyword auto-replies and database/spreadsheet sync to AI-powered conversational assistants.',
        },
      ],
    },
  },
  {
    slug: 'desain-grafis',
    path: '/layanan/desain-grafis',
    categoryFilter: 'Visual Design',
    accent: '#dc2626',
    metaTitle: {
      id: 'Jasa Desain Grafis & Visual Branding Sumenep — Irfan Hariyanto',
      en: 'Graphic Design & Visual Branding Services — Irfan Hariyanto',
    },
    metaDescription: {
      id: 'Jasa desain grafis profesional di Sumenep, Jawa Timur: identitas visual, desain feed Instagram, poster acara, publikasi organisasi, dan antarmuka UI/UX bergaya Swiss Editorial.',
      en: 'Professional graphic design and visual branding in Sumenep, East Java: visual identity systems, Instagram feeds, event posters, and Swiss Editorial UI/UX design.',
    },
    keywords:
      'desainer grafis Sumenep, jasa desain grafis Sumenep, jasa desain feed Instagram, jasa desain poster Madura, visual branding Jawa Timur, Irfan Hariyanto',
    badge: {
      id: 'LAYANAN 03 // VISUAL DESIGN & BRANDING',
      en: 'SERVICE 03 // VISUAL DESIGN & BRANDING',
    },
    title: {
      id: 'Jasa Desain Grafis & Visual Branding',
      en: 'Graphic Design & Visual Branding',
    },
    subtitle: {
      id: 'Perancangan identitas visual yang konsisten, tata letak feed media sosial Instagram, poster publikasi acara, hingga desain antarmuka UI/UX dengan tipografi editorial yang kuat.',
      en: 'Crafting cohesive visual identities, Instagram social media grids, event posters, and editorial UI/UX interfaces with strong typographic hierarchy.',
    },
    deliverables: {
      id: [
        'Sistem Identitas Visual & Pedoman Branding Digital untuk Organisasi/UMKM',
        'Desain Feed & Story Instagram Terkurasi dengan Grid Konsisten',
        'Poster Publikasi Acara Akademik, Seminar, Konser, & Materi Promosi',
        'Desain UI/UX Website & Prototipe Interaktif dengan Standar Keterbacaan Tinggi',
      ],
      en: [
        'Visual Identity Systems & Digital Branding Guidelines for Brands/Orgs',
        'Curated Instagram Feed & Story Layouts with Cohesive Grid Systems',
        'Event Posters, Academic Publications, & Promotional Campaign Materials',
        'High-Readability Website UI/UX Design & Interactive Prototypes',
      ],
    },
    techStack: ['Figma', 'Canva', 'Adobe Photoshop', 'Adobe Illustrator', 'CapCut', 'Swiss Grid Typography'],
    faqs: {
      id: [
        {
          q: 'File apa saja yang didapatkan setelah desain selesai?',
          a: 'Anda akan menerima file siap publikasi beresolusi tinggi (PNG/JPG/PDF) sesuai rasio platform, serta file sumber atau template yang dapat diedit sesuai kesepakatan.',
        },
        {
          q: 'Apakah bisa pesan paket desain rutin untuk media sosial?',
          a: 'Bisa. Tersedia pengerjaan per proyek (poster/event) maupun paket pengelolaan desain feed Instagram bulanan untuk organisasi, himpunan, dan brand.',
        },
      ],
      en: [
        {
          q: 'What file formats are delivered?',
          a: 'You receive high-resolution publish-ready files (PNG/JPG/PDF) sized for each platform, plus editable source/template files as agreed.',
        },
        {
          q: 'Do you offer recurring social media design packages?',
          a: 'Yes, both one-off event designs and monthly Instagram feed packages are available for organizations and brands.',
        },
      ],
    },
  },
];

export function getServiceBySlug(slug) {
  return SERVICES_CATALOG.find((s) => s.slug === slug) || null;
}

export const SERVICES_INDEX = {
  path: '/layanan',
  title: { id: 'Layanan', en: 'Services' },
  metaTitle: { id: 'Layanan | Irfan Hariyanto', en: 'Services | Irfan Hariyanto' },
  metaDescription: {
    id: 'Jelajahi layanan pembuatan website, otomasi WhatsApp, dan desain grafis oleh Irfan Hariyanto.',
    en: 'Explore web development, WhatsApp automation and graphic design services by Irfan Hariyanto.',
  },
  keywords: SERVICES_CATALOG.map((item) => item.title.id).join(', '),
};
