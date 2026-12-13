import React, {useEffect, useRef, useState} from 'react';
import './welcome.css';

export default function Welcome({ne, paused, onComplete}) {
  const [leaving, setLeaving] = useState(false);
  const panel = useRef(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setLeaving(true), 3050);
    const escape = event => {
      if (event.key === 'Escape') setLeaving(true);
    };
    document.addEventListener('keydown', escape);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', escape);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    restoreFocus.current = panel.current?.contains(document.activeElement);
    const timer = window.setTimeout(() => {
      onComplete();
      if (restoreFocus.current) {
        requestAnimationFrame(() => document.getElementById('main-content')?.focus({preventScroll:true}));
      }
    }, paused ? 0 : 450);
    return () => window.clearTimeout(timer);
  }, [leaving, paused, onComplete]);

  return <div ref={panel} className={`welcome-screen${leaving ? ' welcome-leaving' : ''}`} data-paused={paused}>
    <div className="welcome-content">
      <span className="welcome-om" lang="sa">ॐ</span>
      <blockquote lang="sa">सर्वे भवन्तु सुखिनः।<br/>सर्वे सन्तु निरामयाः॥</blockquote>
      <p lang={ne ? 'ne' : 'en'}>{ne ? 'सबै सुखी होऊन्। सबै निरोगी होऊन्।' : 'May all be happy. May all be free from illness.'}</p>
      <span className="welcome-line" aria-hidden="true"/>
    </div>
    <button className="welcome-skip" onClick={() => setLeaving(true)}>{ne ? 'वेबसाइटमा प्रवेश गर्नुहोस्' : 'Enter the website'} →</button>
  </div>;
}
