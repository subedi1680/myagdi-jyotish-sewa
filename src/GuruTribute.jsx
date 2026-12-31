import React from 'react';

const teachers = [
  {photo: 1, ne: 'पं. भीमनाथ पराजुली', en: 'Pandit Bhimanath Parajuli'},
  {photo: 2, ne: 'ज्यो. लक्ष्मण सुवेदी', en: 'Jyotish Laxman Subedi'},
  {photo: 3, ne: 'ज्यो. पं. यदुनाथ बास्तोला', en: 'Jyotish Pandit Yadunath Bastola'},
  {photo: 5, ne: 'पं. नीलकण्ठ शर्मा', en: 'Pandit Nilakantha Sharma'}
];

export default function GuruTribute({ne}) {
  return <section id="gurus" aria-labelledby="guru-title">
    <h2 id="guru-title">{ne ? 'गुरु वन्दना' : 'In gratitude to our gurus'}</h2>
    <p lang="sa" className="guru-verse">
      गुरू ब्रह्मा गुरू विष्णु, गुरु देवो महेश्वरा<br />
      गुरु साक्षात परब्रह्म, तस्मै श्री गुरुवे नमः
    </p>
    <div className="teachers">
      {teachers.map(teacher =>
        <figure key={teacher.photo}>
          <img src={`/guru-${teacher.photo}.jpg`} loading="lazy" alt="" />
          <figcaption>{ne ? teacher.ne : teacher.en}</figcaption>
        </figure>
      )}
    </div>
    <p className="dedication">{ne
      ? 'पं. खगेश्वोर सुवेदीलाई ज्ञान र मार्गदर्शन दिनुहुने आदरणीय गुरुजनका चरणमा सादर नमन। यहाँहरूबाट पाएको ज्ञान र संस्कार आज पनि उहाँको हरेक परामर्श र अनुष्ठानमा जीवित छ।'
      : 'With deep gratitude to the gurus who taught and guided Pandit Khageshwor Subedi. Their lessons live on in each consultation he gives and every ceremony he conducts.'}</p>
  </section>;
}
