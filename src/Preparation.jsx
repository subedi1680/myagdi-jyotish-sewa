import React, {useState} from 'react';
import {guidanceLink} from './whatsapp';
import {content} from './content';
import {traditionalServices} from './editorial';

const lists = {
  ne: [
    ['जन्म मिति र प्रयोग गरिएको पात्रो', 'जन्म समय र जन्मस्थान', 'कुण्डलीबारे सोध्न चाहेका प्रश्न'],
    ['दुवै जनाको जन्म मिति, समय र स्थान', 'उपलब्ध भए दुवै जनाका कुण्डली', 'विवाह र अनुकूलताबारे जिज्ञासा'],
    ['हालको काम वा अध्ययनको विवरण', 'विचार गरिरहेका विकल्प र निर्णय गर्नुपर्ने समय', 'कुण्डली हेर्ने भए जन्म मिति, समय र स्थान'],
    ['संस्कारको प्रकार र स्थान', 'सम्भावित मिति र समय', 'आवश्यक सामग्रीको सूची पण्डितजीसँग पक्का गर्नुहोस्'],
    ['वाचन गर्न चाहेको पुराण', 'स्थान, सुरु गर्ने मिति र अवधि', 'दैनिक समय र तयारीबारे पण्डितजीसँग सल्लाह गर्नुहोस्']
  ],
  en: [
    ['Birth date and calendar used', 'Time and place of birth', 'Questions about your birth chart'],
    ['Birth date, time and place for both people', 'Both birth charts, if available', 'Questions about marriage and compatibility'],
    ['Your current work or studies', 'Options and any decision deadlines', 'Birth details if you want a chart reading'],
    ['Type of ceremony and location', 'Possible dates and times', 'Confirm the materials list with the pandit'],
    ['Which Purana you would like recited', 'Venue, start date and duration', 'Agree on the daily schedule and preparations with the pandit']
  ]
};

export default function Preparation({ne, setTopic}) {
  const lang = ne ? 'ne' : 'en';
  const [selected, select] = useState(0);
  const services = [...content[lang].services.slice(0,3), ...traditionalServices[lang]];
  const link = i => guidanceLink(services[i][0], lang, i);
  function choose(i) {
    select(i);
    setTopic({lang, link: link(i)});
  }
  return <details className="preparation" id="preparation">
    <summary>{ne ? 'परामर्श वा कार्यक्रमका लागि के तयारी गर्ने?' : 'What should I prepare?'}</summary>
    <div>
      <label>{ne ? 'सेवा छान्नुहोस्' : 'Choose a service'}
        <select value={selected} onChange={e => choose(Number(e.target.value))}>
          {services.map(([name], i) => <option key={name} value={i}>{name}</option>)}
        </select>
      </label>
      {lists[lang].map((items, i) =>
        <ul key={i} hidden={selected !== i}>
          {items.map(item => <li key={item}><label><input type="checkbox"/>{item}</label></li>)}
        </ul>
      )}
    </div>
    <a className="contact-action" href={link(selected)} target="_blank" rel="noreferrer">
      {ne ? 'WhatsApp मा सोध्नुहोस्' : 'Ask on WhatsApp'} · {services[selected][0]} ↗
    </a>
  </details>;
}
