import React from 'react';
import Preparation from './Preparation';

function stepNumber(index, ne) {
  const number = String(index + 1).padStart(2, '0');
  return ne ? number.replace(/[0-9]/g, digit => '०१२३४५६७८९'[Number(digit)]) : number;
}

export default function ConsultationProcess({ne, setTopic}) {
  const steps = ne ? [
    ['सम्पर्क गर्नुहोस्', 'आफ्नो जिज्ञासा वा चाहिएको सेवा बताउन फोन वा WhatsApp मार्फत सम्पर्क गर्नुहोस्।'],
    ['आवश्यक विवरण तयार राख्नुहोस्', 'जन्मकुण्डली परामर्शका लागि जन्म मिति, समय र स्थानको विवरण आवश्यक हुन्छ; यी विवरण तयार राख्नुहोस्।'],
    ['समय पक्का गर्नुहोस्', 'सेवासँग उपलब्ध समय र आवश्यक तयारीबारे बुझेर भेटघाट पक्का गर्नुहोस्।']
  ] : [
    ['Get in touch', 'Call or message on WhatsApp to share your questions or the service you need.'],
    ['Prepare your details', 'For a birth chart consultation, your birth date, time, and place are required. Please have these details ready.'],
    ['Confirm your appointment', 'Confirm availability and any preparation directly with the practice before your visit.']
  ];
  return <section className="consultation-process" aria-labelledby="process-heading">
    <h2 id="process-heading">{ne ? 'परामर्शको सरल प्रक्रिया' : 'How consultation works'}</h2>
    <ol>{steps.map(([title, description], index) => <li key={index}>
      <span className="process-number" aria-hidden="true">{stepNumber(index, ne)}</span>
      <h3>{title}</h3><p>{description}</p>
    </li>)}</ol>
    <Preparation ne={ne} setTopic={setTopic} />
  </section>;
}
