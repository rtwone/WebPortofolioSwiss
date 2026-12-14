import React, { useState, useEffect, useMemo } from 'react';
import { MapPin, ArrowUpRight, ArrowDown, Github } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

import { orbit } from './PortfolioArt';

function actionLabel(label) {
  return label.replace(/\s*[\u0019?\u2193\u2197]\s*$/, '');
}

export default function Hero() {
  const { siteContent, projects, t } = usePortfolioData();
  const hero = siteContent?.hero || {};
  const disciplines = Array.isArray(hero.disciplines) ? hero.disciplines : [];

  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(document.getElementById('home'));
    return () => observer.disconnect();
  }, []);

  const rolesList = useMemo(() => {
    const raw = hero.subtitle || 'Software Engineer & Visual Designer';
    const split = raw
      .split(/[,|]/)
      .map((item) => item.trim())
      .filter(Boolean);
    return split.length > 0
      ? split
      : ['Software Engineer', 'Visual Designer', 'Full-Stack Developer'];
  }, [hero.subtitle]);

  const [roleIndex, setRoleIndex] = useState(0);

  // Ganti role secara otomatis dengan interval
  useEffect(() => {
    if (rolesList.length <= 1 || !visible) return undefined;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rolesList.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [rolesList, visible]);

  // Jaga index tetap valid jika jumlah role berubah
  const currentRole = rolesList[roleIndex % rolesList.length] || rolesList[0];

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView();
  };

  const [first, ...rest] = (hero.name || 'Irfan Hariyanto').trim().split(/\s+/);

  return (
    <section id="home" aria-labelledby="portfolio-name" className="folio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="folio-cover">
          <div className="folio-copy">
            <h1 id="portfolio-name">{first}{rest.length > 0 && <><br />{rest.join(' ')}</>}</h1>
            <div className="occupation">
              <span key={currentRole}>{currentRole}</span>
            </div>
            <h2 className="sr-only">{t.hero.executiveSummary}</h2>
            <p>{hero.summary}</p>
            <div className="cover-actions" role="group" aria-label={t.hero.directNavigation}>
              <a href="#projects" onClick={e => scrollToSection(e, '#projects')}>
                {actionLabel(hero.primaryCtaText || 'Explore Selected Works')} <ArrowDown size={18} />
              </a>
              <a href="#contact" onClick={e => scrollToSection(e, '#contact')}>
                {actionLabel(hero.secondaryCtaText || 'Contact / Collaboration')} <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <figure>
            {orbit}
            <figcaption><span>{hero.editionBadge}</span><span>{hero.archiveLabel}</span></figcaption>
          </figure>
        </div>
        <div className="folio-info">
          <span><MapPin size={16} />{hero.locationText}</span>
          <span><span className="sr-only">{t.hero.academicAffiliation}</span>{hero.affiliation}</span>
          <a href={hero.githubUrl || 'https://github.com/rtwone'} target="_blank" rel="noreferrer">
            <span className="sr-only">{t.hero.primaryRepo}</span><Github size={16} />{hero.githubLabel || 'github.com/rtwone'}<ArrowUpRight size={15} />
          </a>
          <span>{String(projects.length).padStart(2,'0')} {t.hero.worksCount}</span>
        </div>
        <div className="folio-index">
          <div><small>{hero.stampLabel}</small><h2>{hero.stampTitle}</h2><p>{hero.stampDescription}</p></div>
          <ul>{disciplines.map(({code, label}, i) => <li key={code || i}><span>{code}</span>{label}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
