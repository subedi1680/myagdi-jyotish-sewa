import React from 'react';
import {practicePhone, practicePhoneLabel} from './site';

const destination = encodeURIComponent('Myagdi Jyotish Sewa, Pokhara, Nepal');
const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + destination;

export default function Visit({ ne, address, whatsapp, action }) {
  const heading = ne ? 'पोखरामा भेट्नुहोस्' : 'Visit us in Pokhara';
  return (
    <section className="visit-practice" id="location" aria-labelledby="visit-heading">
      <div className="visit-inner">
        <div className="visit-details">
          <h2 id="visit-heading">{heading}</h2>
          <address>{address}</address>
          <a className="visit-directions" href={directions} target="_blank" rel="noreferrer">
            {ne ? 'आउने बाटो हेर्नुहोस्' : 'Get directions'} ↗
          </a>
          <div className="visit-booking">
            <p>{ne ? 'आउनुअघि परामर्शको समय पक्का गर्न फोन वा WhatsApp मार्फत सम्पर्क गर्नुहोस्।' : 'Before your visit, call or message the practice to confirm your consultation time.'}</p>
            <a className="button" href={whatsapp} target="_blank" rel="noreferrer">{action} ↗</a>
            <a className="visit-phone" href={'tel:' + practicePhone}>{practicePhoneLabel}</a>
          </div>
          <a className="contact-action" href="/khageshwor-subedi.vcf" download>
            {ne ? 'फोनमा सम्पर्क सुरक्षित गर्नुहोस्' : 'Save contact to phone'} ↓
          </a>
          <details id="contact-card">
            <summary>{ne ? 'सम्पर्क कार्ड' : 'Visiting card'}</summary>
            <img src="/myagdi-contact.png" width="1120" height="640" loading="eager"
              alt={ne ? 'म्याग्दी ज्योतिष सेवाको सम्पर्क कार्ड र वेबसाइटको क्यूआर कोड' : 'Myagdi Jyotish Sewa visiting card with website QR code'} />
            <a href="/myagdi-contact.png" download>{ne ? 'कार्ड डाउनलोड गर्नुहोस्' : 'Download card'}</a>
            <button type="button" onClick={() => window.print()}>{ne ? 'प्रिन्ट गर्नुहोस्' : 'Print card'}</button>
          </details>
        </div>
        <iframe className="visit-map" loading="lazy" title={ne ? 'पोखरामा म्याग्दी ज्योतिष सेवाको नक्सा' : 'Map of Myagdi Jyotish Sewa in Pokhara'}
          src={'https://maps.google.com/maps?q=' + destination + '&z=16&hl=' + (ne ? 'ne' : 'en') + '&output=embed'}
          referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}
