import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES_INDEX, SERVICES_CATALOG, SITE_BASE_URL } from '../src/lib/servicesData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMeta(html, { title, description, keywords, canonicalUrl, extraJsonLd = '' }) {
  let out = html;

  // Ensure strictly ONE <title> tag exists
  let titleReplaced = false;
  out = out.replace(/<title>[\s\S]*?<\/title>/gi, () => {
    if (titleReplaced) return '';
    titleReplaced = true;
    return `<title>${escapeHtml(title)}</title>`;
  });

  if (description) {
    out = out.replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    );
  }

  if (title) {
    out = out.replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`
    );
  }

  if (keywords) {
    out = out.replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="keywords" content="${escapeHtml(keywords)}" />`
    );
  }

  if (canonicalUrl) {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    );
  }

  if (extraJsonLd) {
    out = out.replace(
      '</head>',
      `    <script type="application/ld+json">${extraJsonLd}</script>\n  </head>`
    );
  }

  return out;
}

function injectRootContent(html, innerHtml) {
  return html.replace('<div id="root"></div>', `<div id="root">${innerHtml}</div>`);
}

function buildHomepageMarkup() {
  const serviceLinks = SERVICES_CATALOG.map(
    (s) =>
      `<li><a href="${s.path}">${escapeHtml(s.title.id)}</a> — ${escapeHtml(s.metaDescription.id)}</li>`
  ).join('\n          ');

  return `
    <header>
      <nav aria-label="Navigasi Utama">
        <a href="/">Irfan Hariyanto</a>
        <a href="/#about">Tentang</a>
        <a href="/#skills">Keahlian</a>
        <a href="/projects">Proyek</a>
        <a href="/#experience">Pengalaman</a>
        <a href="/#contact">Kontak</a>
      </nav>
    </header>
    <main>
      <section id="home">
        <h1>Irfan Hariyanto — Software Engineer &amp; Visual Designer</h1>
        <p>Software Engineer &amp; Visual Designer berbasis di Sumenep, Jawa Timur. Fokus pada pengembangan website Full-Stack (React, Next.js, Laravel, C#), Bot WhatsApp Otomatis (Node.js &amp; Baileys), dan Desain Komunikasi Visual.</p>
      </section>
      <section id="services">
        <h2>Layanan Utama</h2>
        <ul>
          ${serviceLinks}
        </ul>
      </section>
      <section id="projects">
        <h2>Karya &amp; Proyek Pilihan</h2>
        <ul>
          <li><strong>RSUD System (2026)</strong> — Sistem manajemen rumah sakit berbasis desktop menggunakan C# Windows Forms dan MySQL.</li>
          <li><strong>Baileys Base (2026)</strong> — Kerangka kerja bot WhatsApp modular berbasis Node.js, TypeScript, dan Baileys Multi-Device.</li>
          <li><strong>HIMATIKA Visual Identity &amp; Digital Media (2026)</strong> — Sistem identitas visual, feed Instagram, poster publikasi, dan pedoman branding digital HIMATIKA Universitas Wiraraja.</li>
          <li><strong>Film Pendek | Vlogger Sial (2024)</strong> — Film pendek bergenre horor-vlog.</li>
        </ul>
        <p><a href="/projects">Lihat arsip lengkap semua proyek</a></p>
      </section>
      <section id="contact">
        <h2>Kontak &amp; Kolaborasi</h2>
        <p>Tersedia untuk proyek freelance dan kolaborasi remote maupun tatap muka di Sumenep, Jawa Timur.</p>
        <ul>
          <li><a href="https://github.com/rtwone">GitHub (@rtwone)</a></li>
          <li><a href="https://linkedin.com/in/irfanhariyanto">LinkedIn (Irfan Hariyanto)</a></li>
          <li><a href="https://instagram.com/irfvnny">Instagram (@irfvnny)</a></li>
        </ul>
      </section>
    </main>
  `;
}

function buildProjectsMarkup() {
  return `
    <header>
      <nav aria-label="Navigasi Arsip">
        <a href="/">Beranda — Irfan Hariyanto</a>
        <a href="/layanan/web-development">Jasa Pembuatan Website</a>
        <a href="/layanan/bot-whatsapp">Jasa Bot WhatsApp</a>
        <a href="/layanan/desain-grafis">Jasa Desain Grafis</a>
      </nav>
    </header>
    <main>
      <h1>Arsip Proyek — Irfan Hariyanto</h1>
      <p>Kumpulan proyek pengembangan perangkat lunak Full-Stack Web, Desktop C#, Bot WhatsApp Node.js Baileys, Desain Komunikasi Visual, dan karya multimedia.</p>
      <ul>
        <li><strong>RSUD System (2026 · Development)</strong> — Sistem manajemen rumah sakit berbasis desktop menggunakan C# Windows Forms, MySQL, dan XAMPP.</li>
        <li><strong>Baileys Base (2026 · Development)</strong> — Boilerplate bot WhatsApp modular berbasis Node.js, TypeScript, JavaScript, dan Baileys.</li>
        <li><strong>HIMATIKA Visual Identity &amp; Digital Media (2026 · Visual Design)</strong> — Identitas visual, feed Instagram, dan poster publikasi HIMATIKA Universitas Wiraraja.</li>
        <li><strong>Film Pendek | Vlogger Sial (2024 · Other)</strong> — Karya film pendek bergenre horor-vlog.</li>
      </ul>
    </main>
  `;
}

function buildServiceMarkup(service) {
  const deliverables = service.deliverables.id
    .map((d) => `<li>${escapeHtml(d)}</li>`)
    .join('\n          ');
  const faqs = service.faqs.id
    .map((f) => `<dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd>`)
    .join('\n          ');
  const others = SERVICES_CATALOG.filter((s) => s.slug !== service.slug)
    .map((s) => `<li><a href="${s.path}">${escapeHtml(s.title.id)}</a></li>`)
    .join('\n          ');

  return `
    <header>
      <nav aria-label="Navigasi Layanan">
        <a href="/">Beranda — Irfan Hariyanto</a>
        <a href="/projects">Arsip Proyek</a>
      </nav>
    </header>
    <main>
      <h1>${escapeHtml(service.title.id)}</h1>
      <p>${escapeHtml(service.subtitle.id)}</p>
      <section>
        <h2>Cakupan Layanan</h2>
        <ul>
          ${deliverables}
        </ul>
      </section>
      <section>
        <h2>Teknologi &amp; Perangkat</h2>
        <p>${escapeHtml(service.techStack.join(', '))}</p>
      </section>
      <section>
        <h2>Pertanyaan Umum (FAQ)</h2>
        <dl>
          ${faqs}
        </dl>
      </section>
      <section>
        <h2>Layanan Lainnya</h2>
        <ul>
          ${others}
        </ul>
      </section>
    </main>
  `;
}

function run() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(`dist/index.html not found at ${BASE_HTML_PATH}`);
  }

  const templateHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');

  // 1. Prerender homepage (dist/index.html)
  const homeHtml = injectRootContent(
    replaceMeta(templateHtml, {
      title: 'Irfan Hariyanto — Software Engineer & Visual Designer',
      description:
        'Irfan Hariyanto — Software Engineer & Visual Designer berbasis di Sumenep, Jawa Timur. Layanan pembuatan website Full-Stack, Bot WhatsApp otomatis, dan Desain Komunikasi Visual.',
      canonicalUrl: `${SITE_BASE_URL}/`,
    }),
    buildHomepageMarkup()
  );
  fs.writeFileSync(BASE_HTML_PATH, homeHtml, 'utf-8');

  // 2. Prerender /projects (dist/projects/index.html)
  const projectsDir = path.join(DIST_DIR, 'projects');
  fs.mkdirSync(projectsDir, { recursive: true });
  const projectsHtml = injectRootContent(
    replaceMeta(templateHtml, {
      title: 'Arsip Proyek — Irfan Hariyanto | Software Engineer & Visual Designer',
      description:
        'Daftar lengkap proyek pengembangan website, aplikasi desktop, bot WhatsApp Node.js Baileys, dan desain grafis karya Irfan Hariyanto.',
      canonicalUrl: `${SITE_BASE_URL}/projects`,
    }),
    buildProjectsMarkup()
  );
  fs.writeFileSync(path.join(projectsDir, 'index.html'), projectsHtml, 'utf-8');

  const servicesDir = path.join(DIST_DIR, 'layanan');
  fs.mkdirSync(servicesDir, { recursive: true });
  const links = SERVICES_CATALOG.map((item) =>
    `<li><a href="${item.path}">${escapeHtml(item.title.id)}</a><p>${escapeHtml(item.subtitle.id)}</p></li>`
  ).join('');
  const servicesHtml = injectRootContent(
    replaceMeta(templateHtml, {
      title: SERVICES_INDEX.metaTitle.id,
      description: SERVICES_INDEX.metaDescription.id,
      keywords: SERVICES_INDEX.keywords,
      canonicalUrl: SITE_BASE_URL + SERVICES_INDEX.path,
    }),
    `<main><h1>Layanan</h1><ul>${links}</ul></main>`
  );
  fs.writeFileSync(path.join(servicesDir, 'index.html'), servicesHtml, 'utf-8');

  // 3. Prerender each service page (dist/layanan/<slug>/index.html)
  for (const service of SERVICES_CATALOG) {
    const outDir = path.join(DIST_DIR, 'layanan', service.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const canonicalUrl = `${SITE_BASE_URL}${service.path}`;
    const serviceJsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title.id,
      description: service.metaDescription.id,
      url: canonicalUrl,
      provider: {
        '@type': 'Person',
        name: 'Irfan Hariyanto',
        url: `${SITE_BASE_URL}/`,
      },
      areaServed: ['Sumenep', 'Jawa Timur', 'Indonesia'],
    });
    const serviceHtml = injectRootContent(
      replaceMeta(templateHtml, {
        title: service.metaTitle.id,
        description: service.metaDescription.id,
        keywords: service.keywords,
        canonicalUrl,
        extraJsonLd: serviceJsonLd,
      }),
      buildServiceMarkup(service)
    );
    fs.writeFileSync(path.join(outDir, 'index.html'), serviceHtml, 'utf-8');
  }

  console.log(
    `[prerender-seo] Generated static SEO HTML for /, /projects, /layanan, and ${SERVICES_CATALOG.length} service pages.`
  );
}

run();
