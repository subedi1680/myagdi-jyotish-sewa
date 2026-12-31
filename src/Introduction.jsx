import React from 'react';

const introduction = {
  ne: {
    label: 'अध्ययन, साधना र अनुभव',
    paragraphs: [
      'पोखरामा करिब तीन दशकदेखि उहाँले जन्मकुण्डली अध्ययन, वास्तु परामर्श, कर्मकाण्ड र पुराण वाचन गर्दै आउनुभएको छ।',
      'आफ्ना पिताजी ज्यो. पं. कृष्णलाल सुबेदीसँग ज्योतिष सिक्नुभएका उहाँले पर्वतको पाङ्गस्थित गुरुकुल आश्रममा ज्यो. पं. येदु बाँस्तोला, ज्योतिर्विद् गौरिश्वोर रिजाल र दैवज्ञ ज्यो. खगराज रिजाल (भास्वोती) को सान्निध्यमा अध्ययन पूरा गर्नुभयो।',
      'उहाँले गाजियाबादको महर्षि वेद विज्ञान विश्व विद्यापीठबाट मध्यमा र वि.सं. २०६४ मा नेपाली विषयमा शिक्षाशास्त्र स्नातक (बि.एड.) उत्तीर्ण गर्नुभयो।'
    ],
    portrait: 'देवस्थलमा प्रार्थना गर्दै पं. खगेश्वोर सुवेदी',
  },
  en: {
    label: 'Study and practice',
    paragraphs: [
      'For nearly three decades, Pandit Khageshwor Subedi has read birth charts, advised on Vastu, conducted rituals and recited the Puranas in Pokhara.',
      'He studied Jyotish with his father, Pandit Krishnalal Subedi. At Gurukul Ashram in Pang, Parbat, he continued his studies under Pandit Yedu Bastola, Jyotirvid Gaurishwor Rijal and Daivagya Khagraj Rijal (Bhaswoti).',
      'He completed the Madhyama qualification at Maharshi Ved Vigyan Vishwa Vidyapeeth in Ghaziabad and earned a Bachelor of Education in Nepali in 2064 B.S.'
    ],
    portrait: 'Pandit Khageshwor Subedi in prayer at the shrine',
  }
};

export default function Introduction({ne}) {
  const text = introduction[ne ? 'ne' : 'en'];
  return <section className="practitioner-intro" id="introduction" aria-labelledby="practitioner-name">
    <div className="practitioner-profile">
      <div className="intro-photo-scene">
        <figure className="practitioner-portrait marked-photo">
          <img
            src="/prayer-practice-1360.webp"
            srcSet="/prayer-practice-640.webp 640w, /prayer-practice-1360.webp 1360w"
            sizes="(max-width: 760px) 100vw, 40vw"
            width="1360" height="765"
            loading="lazy"
            decoding="async"
            alt={text.portrait}
          />
        </figure>
      </div>
      <div className="practitioner-copy">
        <p className="practitioner-label">{text.label}</p><h2 id="practitioner-name" className="practitioner-name">{ne ? 'ज्यो. पं. खगेश्वोर सुवेदी' : 'Jyotish Pandit Khageshwor Subedi'}</h2>
        {text.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <a href="#gurus">{ne ? 'गुरु वन्दना' : 'Honouring his gurus'} ↓</a>
      </div>
    </div>
  </section>;
}
