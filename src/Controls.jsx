import React,{useState,useEffect,useRef} from 'react';
import {sitePages} from './site';

export function Preferences({ne, theme, setTheme}) {
  return <div className="preferences">
    <div className="slide-switch language-options" data-right={!ne} role="group" aria-label={ne ? 'भाषा' : 'Language'}>
      <span className="slide-thumb" aria-hidden="true" />
      <a lang="ne" hrefLang="ne" href={sitePages.ne.path} aria-current={ne ? 'page' : undefined}>नेपाली</a>
      <a lang="en" hrefLang="en" href={sitePages.en.path} aria-current={ne ? undefined : 'page'}>English</a>
    </div>
    <div className="slide-switch" data-right={theme === 'dark'} role="group" aria-label={ne ? 'रङ मोड' : 'Color theme'}>
      <span className="slide-thumb" aria-hidden="true" />
      <button aria-pressed={theme === 'light'} onClick={() => setTheme('light')}><span aria-hidden="true">☀ </span>{ne ? 'उज्यालो' : 'Light'}</button>
      <button aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}><span aria-hidden="true">☾ </span>{ne ? 'गाढा' : 'Dark'}</button>
    </div>
  </div>;
}
export function Accessibility({ne,paused,setPaused}){const[open,S]=useState(false),[large,B]=useState(()=>{try{return localStorage.getItem('myagdi-large-text')==='true'}catch{return false}});const trigger=useRef(null),close=useRef(null),box=useRef(null);useEffect(()=>{document.documentElement.dataset.largeText=String(large);try{localStorage.setItem('myagdi-large-text',String(large))}catch{}},[large]);useEffect(()=>{if(!open)return;close.current?.focus();const escape=e=>{if(e.key==='Escape'){S(false);trigger.current?.focus()}};const outside=e=>{if(!box.current?.contains(e.target))S(false)};document.addEventListener('keydown',escape);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',escape);document.removeEventListener('pointerdown',outside)}},[open]);return <aside className="accessibility-widget" ref={box} aria-label={ne?'पहुँचयोग्यता':'Accessibility'}>{open&&<section id="accessibility-panel" className="accessibility-panel" aria-labelledby="accessibility-title"><div className="accessibility-heading"><h2 id="accessibility-title">{ne?'पहुँचयोग्यता':'Accessibility'}</h2><button ref={close} aria-label={ne?'बन्द गर्नुहोस्':'Close accessibility settings'} onClick={()=>{S(false);trigger.current?.focus()}}>×</button></div><button className="accessibility-option" aria-pressed={paused} onClick={()=>{setPaused(!paused);try{localStorage.setItem('myagdi-motion',!paused?'paused':'playing')}catch{}}}><span>{ne?'एनिमेसन रोक्नुहोस्':'Pause animations'}</span><span className="mini-toggle" aria-hidden="true" data-on={paused}/></button><button className="accessibility-option" aria-pressed={large} onClick={()=>B(!large)}><span>{ne?'ठूलो अक्षर':'Larger text'}</span><span className="mini-toggle" aria-hidden="true" data-on={large}/></button><p>{ne?'किबोर्डबाट Tab प्रयोग गरेर अगाडि बढ्नुहोस्। Esc ले यो प्यानल बन्द गर्छ।':'Use Tab to move between controls. Press Esc to close this panel.'}</p></section>}<button ref={trigger} className="accessibility-launcher" aria-label={ne?'पहुँचयोग्यता':'Accessibility'} title={ne?'पहुँचयोग्यता':'Accessibility'} aria-expanded={open} aria-controls="accessibility-panel" onClick={()=>S(!open)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="5" r="2" fill="currentColor"/><path d="M4 9l8 2 8-2M12 11v5m0 0-4 5m4-5 4 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></button></aside>}
