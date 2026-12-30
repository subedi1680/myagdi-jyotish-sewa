import React, {useCallback, useEffect, useState} from 'react';
import {content} from './content';
import Visit from './Visit';
import Introduction from './Introduction';
import Welcome from './Welcome';
import {TraditionalServices, PracticeFAQ} from './PracticeDetails';
import ConsultationProcess from './ConsultationProcess';
import './visit.css';
import {editorial} from './editorial';
import {Preferences,Accessibility} from './Controls';
import {guidanceLink} from './whatsapp';
import {practicePhone, practicePhoneLabel, sitePages} from './site';

import ConsultationArt from './ConsultationArt';

export default function Devotional({lang, year}) {
  const [welcome, setWelcome] = useState(false);
  const [theme, setTheme] = useState('light');
  const [paused, setPaused] = useState(false);
  const closeWelcome = useCallback(() => setWelcome(false), []);
  const ne = lang === 'ne';
  const t = content[lang];
  const copy = editorial[lang];
  const whatsapp = 'https://wa.me/' + practicePhone.slice(1) + '?text=' + encodeURIComponent(t.message);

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
      {welcome && <Welcome ne={ne} paused={paused} onComplete={closeWelcome} />}
      <div inert={welcome || undefined}>
        <a className="skip-link" href="#main-content">{ne ? 'मुख्य सामग्रीमा जानुहोस्' : 'Skip to main content'}</a>
        <header>
          <a href={sitePages[lang].path} className="brand">
            <span className="om">ॐ</span>
            <span>{t.brand}<small lang={ne ? 'en' : 'ne'}>{t.sub}</small></span>
          </a>
          <Preferences ne={ne} theme={theme} setTheme={changeTheme} />
        </header>
        <main id="main-content" tabIndex="-1">
          <section className="dev-hero">
            <div className="dev-copy">
              <div className="blessing">
                <span aria-label="Hindu auspicious swastika">卐</span>
                <span lang="sa">श्री गणेशाय नमः</span>
                <span aria-hidden="true">卐</span>
              </div>
              <p className="dev-kicker">{ne ? 'परम्परागत ज्ञान • व्यक्तिगत मार्गदर्शन' : 'TRADITIONAL WISDOM • PERSONAL GUIDANCE'}</p>
              <h1>{copy.headline[0]} <br /><em>{copy.headline[1]}</em></h1>
              <p>{copy.introduction}</p>
              <p className="hero-availability">{copy.availability}</p>
              <div className="dev-actions">
                <a className="button" href={whatsapp} target="_blank" rel="noreferrer">{copy.whatsappAction}</a>
                <a className="dev-call" href={'tel:' + practicePhone}>{copy.callAction} <span>{practicePhoneLabel}</span></a>
              </div>
              <nav className="hero-links" aria-label={copy.sectionNavLabel}>
                <a href="#consultations">{copy.consultationsLink}</a>
                <a href="#introduction">{copy.practitionerLink}</a>
                <a href="#location">{copy.visitLink}</a>
              </nav>
            </div>
            <div className="shrine-scene">
              <div aria-hidden="true" className="halo h-one" />
              <div aria-hidden="true" className="halo h-two" />
              <figure className="shrine">
                <img
                  src="/ganesh-640.webp"
                  srcSet="/ganesh-360.webp 360w, /ganesh-640.webp 640w, /ganesh-960.webp 960w"
                  sizes="(max-width: 360px) calc(88vw - 66px), (max-width: 700px) 249px, (max-width: 1000px) calc(41vw - 96px), 314px"
                  width="1086" height="1448" fetchPriority="high"
                  alt={ne ? 'सुनौलो सिंहासनमा विराजमान, कमल र मिठाई लिएका तथा आशीर्वाद दिइरहेका श्री गणेशको चित्र' : 'Original illustration of Lord Ganesha seated on a golden throne, holding a lotus and sweets with one hand raised in blessing'}
                />
                <figcaption lang="sa">ॐ गं गणपतये नमः</figcaption>
              </figure>
              <span aria-hidden="true" className="petal p1">✦</span>
              <span aria-hidden="true" className="petal p2">✧</span>
              <span aria-hidden="true" className="petal p3">✦</span>
            </div>
          </section>
          <Introduction ne={ne} />
          <section className="simple-services" id="consultations">
            <h2>{copy.servicesTitle}</h2>
            <p className="guidance-intro">{copy.servicesIntro}</p>
            <div>
              {t.services.slice(0, 3).map(([name], i) => {
                return (
                  <a key={name} aria-label={ne ? `${name} — WhatsApp मा खोल्नुहोस् (नयाँ ट्याब)` : `${name} — open WhatsApp (new tab)`}
                    href={guidanceLink(name, lang)} target="_blank" rel="noreferrer">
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
          <ConsultationProcess ne={ne} />
          <PracticeFAQ ne={ne} />
          <Visit ne={ne} address={t.address} whatsapp={whatsapp} action={copy.action} />
        </main>
        <footer id="site-footer">
          <span>© {year} {t.brand}</span>
          <span className="footer-peace" lang="sa">ॐ शान्तिः शान्तिः शान्तिः</span>
          <span className="footer-credit" lang="en">Website created by Er. Rajan Subedi</span>
        </footer>
        <Accessibility ne={ne} paused={paused} setPaused={setPaused} />
      </div>
    </div>
  );
}


