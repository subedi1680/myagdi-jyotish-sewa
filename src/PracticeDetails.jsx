import React from 'react';
import {guidanceLink} from './whatsapp';

const traditionalServiceImages = [
  '/service-puja-thali.webp',
  '/service-purana-manuscript.webp'
];

export function TraditionalServices({ne}) {
  const services = ne ? [
    ['कर्मकाण्ड', 'विभिन्न धार्मिक संस्कार तथा कर्मकाण्डका लागि सेवा उपलब्ध छ। कार्यक्रमको विवरण, स्थान र समयबारे अग्रिम सम्पर्क गरी समन्वय गर्नुहोस्।'],
    ['पुराण वाचन', 'पुराण वाचन तथा धार्मिक अनुष्ठानका लागि अग्रिम सम्पर्क गर्नुहोस्। आफ्नो कार्यक्रमअनुसार आवश्यक तयारी र उपलब्ध समय पक्का गर्नुहोस्।']
  ] : [
    ['Religious rituals', 'Services are available for religious ceremonies and traditional rites. Contact the practice beforehand to coordinate the ceremony, location, and date.'],
    ['Purana recitation', 'Arrange Purana recitation and religious observances by contacting the practice in advance to discuss preparation and availability.']
  ];
  return <section className="traditional-services" id="traditional-services" aria-labelledby="traditional-heading">
    <h2 id="traditional-heading">{ne ? 'धार्मिक संस्कार तथा पुराण वाचन' : 'Rituals and Purana recitation'}</h2>
    <div>
      {services.map(([title, description], index) => (
        <article key={title}>
          <img className="service-image" src={traditionalServiceImages[index]} width="800" height="500"
            alt="" loading="lazy" decoding="async" />
          <h3>{title}</h3>
          <p>{description}</p>
          <a href={guidanceLink(title, ne ? 'ne' : 'en')} target="_blank" rel="noreferrer">{ne ? 'कार्यक्रमबारे सम्पर्क गर्नुहोस्' : 'Discuss your ceremony'} ↗</a>
        </article>
      ))}
    </div>
  </section>;
}

export function PracticeFAQ({ne}) {
  const questions = ne ? [
    ['परामर्शमा कति समय लाग्छ?', 'निश्चित समयसीमा छैन; विषय र आवश्यकताअनुसार समय दिन सकिन्छ।'],
    ['अनलाइन परामर्श उपलब्ध छ?', 'हो, WhatsApp र Viber मार्फत अनलाइन परामर्श उपलब्ध छ। समय र माध्यम पक्का गर्न पहिले सम्पर्क गर्नुहोस्।'],
    ['जन्मकुण्डलीका लागि के विवरण चाहिन्छ?', 'जन्मकुण्डली अध्ययनका लागि जन्म मिति, जन्म समय र जन्म स्थान आवश्यक हुन्छ। परामर्शअघि यी विवरण तयार राख्नुहोस्।'],
    ['जन्म समय थाहा नभए के गर्ने?', 'जन्मकुण्डली अध्ययनका लागि जन्म समय आवश्यक हुन्छ। समय थाहा नभए परामर्श तय गर्नुअघि सेवासँग सम्पर्क गरी आफ्नो अवस्था बताउनुहोस्।'],
    ['कर्मकाण्ड वा पुराण वाचनका लागि कहिले सम्पर्क गर्ने?', 'कार्यक्रमअघि नै सम्पर्क गर्नुहोस्। कार्यक्रमको प्रकृति, स्थान, मिति र आवश्यक तयारीबारे छलफल गरी समय पक्का गर्नुहोस्।']
  ] : [
    ['How long does a consultation take?', 'There is no fixed time limit; the duration can vary with the questions and needs involved.'],
    ['Are online consultations available?', 'Yes. Online consultations are available through WhatsApp and Viber. Contact the practice first to confirm a time and your preferred platform.'],
    ['What details are needed for a birth chart?', 'Your birth date, birth time, and birth location are required for a birth chart reading. Please prepare these details before your consultation.'],
    ['What if I do not know my birth time?', 'Birth time is required for a birth chart reading. If it is unknown, contact the practice to explain your situation before arranging a consultation.'],
    ['When should I book a ritual or Purana recitation?', 'Please contact the practice ahead of your event to discuss the ceremony, location, date, and preparation, and confirm availability.']
  ];
  return <section className="practice-faq" aria-labelledby="faq-heading">
    <h2 id="faq-heading">{ne ? 'प्रायः सोधिने प्रश्नहरू' : 'Frequently asked questions'}</h2>
    {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
  </section>;
}
