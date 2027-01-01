import React, {useCallback, useEffect, useRef, useState} from 'react';
import {content} from './content';
import {PracticeSeal, Portrait, WhatsAppLink} from './Identity';
import ConsultationArt from './ConsultationArt';
import Patro from './Patro';
import Visit from './Visit';
import GuruTribute from './GuruTribute';
import Introduction from './Introduction';
import Welcome from './Welcome';
import {TraditionalServices, PracticeFAQ} from './PracticeDetails';
import ConsultationProcess from './ConsultationProcess';
import {editorial} from './editorial';
import {Preferences,Accessibility} from './Controls';
import {guidanceLink} from './whatsapp';
import {practicePhone, practicePhoneLabel, sitePages} from './site';

export default function Devotional({lang, year}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const [welcome, setWelcome] = useState(false);
  const [theme, setTheme] = useState('light');
  const [paused, setPaused] = useState(false);
  const closeWelcome = useCallback(() => setWelcome(false), []);
  const ne = lang === 'ne';
  const t = content[lang];
  const copy = editorial[lang];
  const [topic, setTopic] = useState(null);
  const whatsapp = topic?.lang === lang ? topic.link : 'https://wa.me/' + practicePhone.slice(1) + '?text=' + encodeURIComponent(t.message);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disableMotion = reducedMotion;
    try {
      setTheme(localStorage.getItem('myagdi-theme') === 'dark' ? 'dark' : 'light');
      disableMotion ||= localStorage.getItem('myagdi-motion') === 'paused';
    } catch {}
    setPaused(disableMotion);

    if (disableMotion || window.location.hash) return;
    try {
      if (sessionStorage.getItem('myagdi-welcome-seen')) return;
      sessionStorage.setItem('myagdi-welcome-seen', 'true');
      setWelcome(true);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function changeTheme(value) {
    setTheme(value);
    try { localStorage.setItem('myagdi-theme', value); } catch {}
  }

  return (
    <div className="devotional" data-paused={paused}>
      <img className="print-card" src="/myagdi-contact.png" alt="" />
      {welcome && <Welcome ne={ne} paused={paused} onComplete={closeWelcome} />}
      <div inert={welcome || undefined}>
        <a className="skip-link" href="#main-content">{ne ? 'मुख्य सामग्रीमा जानुहोस्' : 'Skip to main content'}</a>
        <header onKeyDown={event => {
          if (menuOpen && event.key === 'Escape') {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}>
          <a href={sitePages[lang].path} className="brand">
            <PracticeSeal />
            <span>{t.brand}<small lang={ne ? 'en' : 'ne'}>{t.sub}</small></span>
          </a>
          <button type="button" ref={menuButton} className="menu-toggle" aria-controls="practice-nav"
            aria-expanded={menuOpen} aria-label={ne ? 'मेनु' : 'Menu'} onClick={() => setMenuOpen(!menuOpen)}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d={menuOpen ? 'M5 5L19 19M5 19L19 5' : 'M2 5H22M2 12H22M2 19H22'} />
            </svg>
          </button>
          <nav id="practice-nav" aria-label={copy.sectionNavLabel} data-open={menuOpen}
            onClick={event => { if (event.target.closest('a')) setMenuOpen(false); }}>
            <a href="#consultations">{copy.consultationsLink}</a>
            <a className="mobile-link" href="#traditional-services">{ne ? 'कर्मकाण्ड तथा पुराण वाचन' : 'Rituals and Purana recitation'}</a>
            <a href="#introduction">{ne ? 'परिचय' : 'Practitioner'}</a>
            <a href="#gurus">{ne ? 'गुरु वन्दना' : 'Gurus'}</a>
            <a href="#location">{ne ? 'सम्पर्क' : 'Contact'}</a>
            <div className="menu-contact">
              <a href={'tel:' + practicePhone}>{copy.callAction} {practicePhoneLabel}</a>
              <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
            </div>
          </nav>
          <Preferences ne={ne} theme={theme} setTheme={changeTheme} />
        </header>
        <main id="main-content" tabIndex="-1">
          <section className="dev-hero">
            <div className="dev-copy">
              <p className="invocation" lang="sa">॥ श्री गणेशाय नमः ॥</p>
              <h1>{copy.headline[0]} <br /><em>{copy.headline[1]}</em></h1>
              <p>{copy.introduction}</p>
              <p className="hero-availability">{copy.availability}</p>
              <div className="dev-actions">
                <a className="button" href={whatsapp} target="_blank" rel="noreferrer">{copy.whatsappAction}</a>
                <a className="dev-call" href={'tel:' + practicePhone}>{copy.callAction} <span>{practicePhoneLabel}</span></a>
              </div>
            </div>
            <figure className="portrait">
              <Portrait ne={ne} />
              <figcaption>
                <a href="#introduction">{ne ? 'ज्यो. पं. खगेश्वोर सुवेदी' : 'Jyotish Pandit Khageshwor Subedi'}</a>
                <span>{t.place}</span>
              </figcaption>
            </figure>
          </section>
          <Patro lang={lang} />
          <section className="simple-services" id="consultations">
            <h2>{copy.servicesTitle}</h2>
            <div>
              {t.services.slice(0, 3).map(([name], i) => {
                return (
                  <a key={name} aria-label={ne ? `${name} — WhatsApp मा खोल्नुहोस् (नयाँ ट्याब)` : `${name} — open WhatsApp (new tab)`}
                    href={guidanceLink(name, lang, i)} target="_blank" rel="noreferrer">
                    <ConsultationArt index={i} />
                    <h3>{name}</h3>
                    <p>{copy.descriptions[i]}</p>
                    <span className="guidance-cta">{copy.categoryAction}<span aria-hidden="true">↗</span></span>
                  </a>
                );
              })}
            </div>
          </section>
          <TraditionalServices ne={ne} />
          <Introduction ne={ne} />
          <GuruTribute ne={ne} />
          <ConsultationProcess ne={ne} setTopic={setTopic} />
          <PracticeFAQ ne={ne} />
          <Visit ne={ne} address={t.address} whatsapp={whatsapp} action={copy.action} />
        </main>
        <footer id="site-footer">
          <span>© {year} {t.brand}</span>
          <span className="footer-peace" lang="sa">ॐ शान्तिः शान्तिः शान्तिः</span>
          <span className="footer-credit" lang="en">Website created by Er. Rajan Subedi</span>
        </footer>
        <WhatsAppLink href={whatsapp} label={copy.whatsappAction} />
        <Accessibility ne={ne} paused={paused} setPaused={setPaused} />
      </div>
    </div>
  );
}


