import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import ArchiveHeader from '../components/ArchiveHeader';
import './services.css';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { SERVICES_CATALOG, SERVICES_INDEX, SITE_BASE_URL, getServiceBySlug } from '../lib/servicesData';
import Footer from '../components/Footer';
import NotFoundPage from './NotFoundPage';

export default function ServicePage() {
  const { slug } = useParams();
  const { projects, language } = usePortfolioData();

  const service = slug ? getServiceBySlug(slug) : SERVICES_INDEX;
  const lang = language === 'en' ? 'en' : 'id';
  const en = lang === 'en';

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  // Apply route-specific SEO tags & Service JSON-LD structured data
  useEffect(() => {
    if (!service) return undefined;

    const title = service.metaTitle[lang];
    const description = service.metaDescription[lang];
    const canonicalUrl = `${SITE_BASE_URL}${service.path}`;

    document.title = title;

    const setMeta = (selector, attr, val) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr[0], attr[1]);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setMeta('meta[name="description"]', ['name', 'description'], description);
    setMeta('meta[name="keywords"]', ['name', 'keywords'], service.keywords);
    setMeta('meta[property="og:title"]', ['property', 'og:title'], title);
    setMeta('meta[property="og:description"]', ['property', 'og:description'], description);
    setMeta('meta[property="og:url"]', ['property', 'og:url'], canonicalUrl);
    setMeta('meta[name="twitter:title"]', ['name', 'twitter:title'], title);
    setMeta('meta[name="twitter:description"]', ['name', 'twitter:description'], description);

    let linkCanonical = document.head.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    if (!slug) return undefined;

    const schemaId = 'json-ld-service';
    let scriptEl = document.getElementById(schemaId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title[lang],
      description,
      url: canonicalUrl,
      provider: {
        '@type': 'Person',
        name: 'Irfan Hariyanto',
        url: `${SITE_BASE_URL}/`,
      },
      areaServed: ['Sumenep', 'Jawa Timur', 'Indonesia'],
    });

    return () => {
      const existing = document.getElementById(schemaId);
      if (existing) existing.remove();
    };
  }, [service, lang, slug]);

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedProjects = projects.filter((p) => p.category === service.categoryFilter).slice(0, 3);
  const otherServices = SERVICES_CATALOG.filter((item) => item !== service);
  const actions = (
    <div className="cover-actions">
      <Link to="/#contact">
        {en ? 'Start a Project' : 'Konsultasi Proyek'} <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
      <Link to="/projects">{en ? 'View All Works' : 'Lihat Semua Karya'}</Link>
    </div>
  );

  return (
    <div className="theme-portfolio services min-h-screen flex flex-col">
      <ArchiveHeader label={SERVICES_INDEX.title[lang].toUpperCase()} />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {slug ? (
          <>
            <div className="service-intro">
              <div>
                <Link className="service-label" to="/layanan">{service.badge[lang]}</Link>
                <h1>{service.title[lang]}</h1>
                <p>{service.subtitle[lang]}</p>
                {actions}
              </div>
              <ServicePrint slug={slug} />
            </div>
            <section className="service-pair">
              <div>
                <h2>{en ? 'What You Get' : 'Cakupan Layanan'}</h2>
                <ul>
                  {service.deliverables[lang].map((item) => (
                    <li key={item}><Check size={19} aria-hidden="true" />{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{en ? 'Core Tools & Stack' : 'Teknologi & Perangkat'}</h2>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span key={tech} className="skill-pill border px-3 py-1.5 text-sm font-medium">{tech}</span>
                  ))}
                </div>
              </div>
            </section>
            {relatedProjects.length > 0 && (
              <section>
                <div className="service-heading">
                  <h2>{en ? 'Related Portfolio Works' : 'Portofolio Terkait'}</h2>
                  <Link to="/projects">{en ? 'All Projects' : 'Semua Proyek'} <ArrowUpRight size={17} /></Link>
                </div>
                <div className="service-grid">
                  {relatedProjects.map((project) => (
                    <article key={project.id}>
                      <span className="service-label">{project.category} / {project.year}</span>
                      <h3>{project.title}</h3>
                      <p className="line-clamp-3">{project.description}</p>
                      {(project.live_url || project.repo_url) && (
                        <a href={project.live_url || project.repo_url} target="_blank" rel="noreferrer">
                          {en ? 'Open Project' : 'Buka Proyek'} <ArrowUpRight size={17} />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
            <section className="service-pair service-faq" key={slug}>
              <h2>{en ? 'Frequently Asked Questions' : 'Pertanyaan Umum (FAQ)'}</h2>
              <div>
                {service.faqs[lang].map((faq) => (
                  <details key={faq.q}>
                    <summary>{faq.q}<Plus size={20} aria-hidden="true" /></summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="service-heading service-title">
            <h1>{service.title[lang]}</h1>
            {actions}
          </div>
        )}
        <section className="service-list" aria-label={SERVICES_INDEX.title[lang]}>
          {slug && (
            <div className="service-heading">
              <h2>{en ? 'Explore Other Services' : 'Layanan Lainnya'}</h2>
              <Link to="/layanan">{en ? 'All Services' : 'Semua Layanan'} <ArrowUpRight size={17} /></Link>
            </div>
          )}
          <div className="service-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="service-card">
                {!slug && <ServicePrint slug={item.slug} />}
                <span className="service-label">{item.badge[lang]}</span>
                <div className="flex items-start justify-between gap-3">
                  <h2>{item.title[lang]}</h2>
                  <ArrowUpRight size={26} aria-hidden="true" />
                </div>
                {!slug && <p>{item.subtitle[lang]}</p>}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ServicePrint({ slug }) {
  return (
    <svg className="service-print" viewBox="0 0 400 250" aria-hidden="true">
      <circle className="sun-disc" cx="257" cy="102" r="85" />
      <g stroke="currentColor" strokeWidth="2" fill="none">
        {Array.from({ length: 32 }, (_, i) => {
          if (slug === 'desain-grafis') {
            return <ellipse key={i} cx="185" cy="129" rx="116" ry="45" transform={`rotate(${i * 5.625} 185 129)`} />;
          }
          if (slug === 'bot-whatsapp') {
            const y = 125 + 52 * Math.sin(i * Math.PI / 16);
            return <ellipse key={i} cx={62 + i * 8.75} cy={y} rx="29" ry={43 + i * 0.65} />;
          }
          return <rect key={i} x={70 + i * 3.7} y={99 - i * 2.4} width="128" height="124" transform="skewX(-9)" />;
        })}
      </g>
    </svg>
  );
}
