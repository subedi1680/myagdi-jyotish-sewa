import React,{useState,useEffect,useRef} from 'react';
import {sitePages} from './site';

export function Preferences({ne, theme, setTheme}) {
  return <div className="preferences">
    <a hrefLang={ne ? 'en' : 'ne'} lang={ne ? 'en' : 'ne'} href={ne ? sitePages.en.path : sitePages.ne.path}>
      {ne ? 'English' : 'नेपाली'}
    </a>
    <button type="button" aria-label={ne ? 'गाढा मोड' : 'Dark mode'} aria-pressed={theme === 'dark'}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" fill="none">
        {theme === 'dark' ? <><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></> :
          <path d="M20.8 14a9 9 0 0 1-10.9-11A9.2 9.2 0 1 0 20.8 14Z"/>}
      </svg>
    </button>
  </div>;
}
export function Accessibility({ne,paused,setPaused}){const[open,S]=useState(false),[large,B]=useState(()=>{try{return localStorage.getItem('myagdi-large-text')==='true'}catch{return false}});const trigger=useRef(null),close=useRef(null),box=useRef(null);useEffect(()=>{document.documentElement.dataset.largeText=String(large);try{localStorage.setItem('myagdi-large-text',String(large))}catch{}},[large]);useEffect(()=>{if(!open)return;close.current?.focus();const escape=e=>{if(e.key==='Escape'){S(false);trigger.current?.focus()}};const outside=e=>{if(!box.current?.contains(e.target))S(false)};document.addEventListener('keydown',escape);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',escape);document.removeEventListener('pointerdown',outside)}},[open]);return <aside className="accessibility-widget" ref={box} aria-label={ne?'पहुँचयोग्यता':'Accessibility'}>{open&&<section id="accessibility-panel" className="accessibility-panel" aria-labelledby="accessibility-title"><div className="accessibility-heading"><h2 id="accessibility-title">{ne?'पहुँचयोग्यता':'Accessibility'}</h2><button ref={close} aria-label={ne?'बन्द गर्नुहोस्':'Close accessibility settings'} onClick={()=>{S(false);trigger.current?.focus()}}>×</button></div><button className="accessibility-option" aria-pressed={paused} onClick={()=>{setPaused(!paused);try{localStorage.setItem('myagdi-motion',!paused?'paused':'playing')}catch{}}}><span>{ne?'एनिमेसन रोक्नुहोस्':'Pause animations'}</span><span className="mini-toggle" aria-hidden="true" data-on={paused}/></button><button className="accessibility-option" aria-pressed={large} onClick={()=>B(!large)}><span>{ne?'ठूलो अक्षर':'Larger text'}</span><span className="mini-toggle" aria-hidden="true" data-on={large}/></button><p>{ne?'किबोर्डबाट Tab प्रयोग गरेर अगाडि बढ्नुहोस्। Esc ले यो प्यानल बन्द गर्छ।':'Use Tab to move between controls. Press Esc to close this panel.'}</p></section>}<button ref={trigger} className="accessibility-launcher" aria-label={ne?'पहुँचयोग्यता':'Accessibility'} title={ne?'पहुँचयोग्यता':'Accessibility'} aria-expanded={open} aria-controls="accessibility-panel" onClick={()=>S(!open)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="5" r="2" fill="currentColor"/><path d="M4 9l8 2 8-2M12 11v5m0 0-4 5m4-5 4 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></button></aside>}
