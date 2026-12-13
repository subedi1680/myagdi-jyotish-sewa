import React, {useEffect, useRef} from 'react';
import './introduction.css';

const introduction = {
  ne: {
    label: 'अध्ययन, साधना र अनुभव',
    points: [
      ['वैदिक शिक्षा', 'महर्षि वेद विज्ञान विश्व विद्यापीठ, गाजियाबादबाट मध्यमा तह उत्तीर्ण।'],
      ['गुरु परम्परामा ज्योतिष अध्ययन', 'पिताजी ज्यो. पं. कृष्णलाल सुबेदीबाट ज्योतिषको अध्ययन तथा गुरुकुल आश्रम, पाङ्ग, पर्वतमा ज्यो. पं. येदु बाँस्तोला, ज्योतिर्विद् गुरु गौरिश्वोर रिजाल र दैवज्ञ ज्यो. खगराज रिजाल (भास्वोती) को सान्निध्यमा गुरुकुल पद्धतिअनुसार ज्योतिषीय अध्ययन पूरा।'],
      ['औपचारिक शैक्षिक योग्यता', 'वि.सं. २०६४ मा नेपाली विषयमा शिक्षाशास्त्र स्नातक (बि.एड.) उत्तीर्ण।'],
      ['करिब तीन दशकको सेवा', 'पोखरा, कास्कीमा करिब तीन दशकदेखि ज्योतिषीय भविष्यवाणी, वस्तु सोध, कर्मकाण्ड तथा पुराण वाचनमा निरन्तर संलग्न।']
    ],
    portrait: 'ढाका टोपी र परम्परागत पोशाकमा ज्योतिष परामर्शदाताको परिचय तस्बिर',
    prayer: 'देवस्थलमा हात जोडेर प्रार्थना गर्दै गरेको तस्बिर',
    caption: 'श्रद्धा, साधना र परम्परासँग जोडिएको सेवा।'
  },
  en: {
    label: 'STUDY, PRACTICE & EXPERIENCE',
    points: [
      ['Vedic education', 'Completed the Madhyama qualification at Maharshi Ved Vigyan Vishwa Vidyapeeth, Ghaziabad.'],
      ['Jyotish studies and teachers', 'Studied Jyotish with his father, Jyotish Pandit Krishnalal Subedi, and completed traditional Gurukul studies at Gurukul Ashram, Pang, Parbat, under Jyotish Pandit Yedu Bastola, Jyotirvid Guru Gaurishwor Rijal, and Daivagya Jyotish Khagraj Rijal (Bhaswoti).'],
      ['Academic qualification', 'Completed a Bachelor of Education (B.Ed.) in Nepali in 2064 B.S.'],
      ['Nearly three decades of service', 'Has practised in Pokhara, Kaski, for nearly three decades, offering astrological predictions, vastu enquiry, religious rituals, and Purana recitation.']
    ],
    portrait: 'Portrait of the Jyotish practitioner wearing a Dhaka topi and traditional clothing',
    prayer: 'Hands joined in prayer before a devotional shrine',
    caption: 'A practice grounded in devotion and tradition.'
  }
};

export default function Introduction({ne}) {
  const text = introduction[ne ? 'ne' : 'en'];
  const section = useRef(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const items = section.current.querySelectorAll('[data-intro-reveal]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('intro-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    items.forEach(item => {
      item.classList.add('intro-pending');
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);
  return <section ref={section} className="practitioner-intro" id="introduction" aria-labelledby="practitioner-name">
    <div className="practitioner-profile">
      <div className="intro-photo-scene" data-intro-reveal>
        <div className="intro-photo-decor" aria-hidden="true">
          <div className="halo h-one"/>
          <div className="halo h-two"/>
          <span className="petal p1">✦</span>
          <span className="petal p2">✧</span>
          <span className="petal p3">✦</span>
        </div>
        <figure className="practitioner-portrait intro-photo-float">
          <img
            src="/practitioner-portrait-400.webp"
            srcSet="/practitioner-portrait-400.webp 400w, /practitioner-portrait-800.webp 800w"
            sizes="(max-width: 700px) min(280px, calc(88vw - 60px)), (max-width: 1200px) calc(34vw - 60px), 344px"
            width="1200"
            height="1200"
            loading="lazy"
            decoding="async"
            alt={text.portrait}
          />
        </figure>
      </div>
      <div className="practitioner-copy">
        <p className="practitioner-label">{text.label}</p><h2 id="practitioner-name" className="practitioner-name">{ne ? 'ज्यो. पं. खगेश्वोर सुवेदी' : 'Jyotish Pandit Khageshwor Subedi'}</h2>
        <ul className="practitioner-points">
          {text.points.map(([title, detail], index) => <li key={index} data-intro-reveal style={{'--intro-delay': `${index * 70}ms`}}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>)}
        </ul>
      </div>
    </div>
    <div className="intro-prayer-scene" data-intro-reveal><figure className="practitioner-prayer">
      <img
        src="/prayer-practice-1360.webp"
        srcSet="/prayer-practice-640.webp 640w, /prayer-practice-1360.webp 1360w"
        sizes="(max-width: 700px) calc(88vw - 20px), (max-width: 1200px) calc(90vw - 20px), 1060px"
        width="1360"
        height="765"
        loading="lazy"
        decoding="async"
        alt={text.prayer}
      />
      <figcaption>{text.caption}</figcaption>
    </figure></div>
  </section>;
}
