import {practicePhone} from './site';

const questions = {
  en: [
    'When could we meet, and what birth details should I bring?',
    'What birth details do you need for both people? Can we arrange a time for Kundali matching?',
    'Could we schedule a consultation to discuss my career options?',
    'Can we discuss a suitable date, the venue and the materials needed for the ceremony?',
    'Could we discuss dates, the length of the recitation and how to prepare the venue?'
  ],
  ne: [
    'भेट्न कुन समय मिल्छ र जन्मसम्बन्धी के विवरण ल्याउनुपर्छ?',
    'कुण्डली मिलानका लागि दुवै जनाको के विवरण चाहिन्छ र कहिले समय मिल्छ?',
    'पेशाका विकल्पबारे सल्लाह लिन कुन समय मिल्छ?',
    'संस्कारको मिति, स्थान र आवश्यक सामग्रीबारे सल्लाह गर्न सकिन्छ?',
    'वाचनको मिति, अवधि र स्थलको तयारीबारे सल्लाह गर्न सकिन्छ?'
  ]
};

export function guidanceLink(category, language, index) {
  const message = language === 'ne'
    ? `नमस्ते पण्डितज्यू, म ${category}बारे बुझ्न चाहन्छु।`
    : `Namaste Panditji, I’m interested in ${category}.`;
  return 'https://wa.me/' + practicePhone.slice(1) + '?text=' +
    encodeURIComponent(message + ' ' + questions[language][index]);
}
