import React, {useEffect, useState} from 'react';

async function calendarDay(lang) {
  const {NepaliCalendar} = await import('@nepali-calendar/nepali-calendar');
  const calendar = new NepaliCalendar();
  const day = await calendar.getToday();
  const festivals = day.holidayDataAvailable ? await calendar.getFestivals(day.bs.year) : [];
  const next = festivals.filter(event => event.start?.ad.iso >= day.ad.iso)
    .sort((a, b) => a.start.ad.iso.localeCompare(b.start.ad.iso))[0];
  const format = date => calendar.formatDate(date.bs, {locale: lang, format: 'long'});
  return {
    iso: day.ad.iso, date: format(day),
    tithi: day.tithi && [day.tithi.pakshaName[lang], day.tithi.name[lang]].join(' · '),
    festival: next && next.name[lang],
    festivalDate: next && next.start.ad.iso !== day.ad.iso ? format(next.start) : null
  };
}

export default function Patro({lang}) {
  const [day, setDay] = useState(null);
  const ne = lang === 'ne';
  useEffect(() => {
    let current = true;
    const clock = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kathmandu'});
    let last;
    async function refresh() {
      const today = clock.format(new Date());
      if (last === today) return;
      last = today;
      try {
        const data = await calendarDay(lang);
        if (current && today === last) setDay(data);
      } catch {
        if (current) setDay(null);
      }
    }
    refresh();
    const timer = setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      current = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [lang]);

  if (!day) return null;
  return <aside className="patro" aria-label={ne ? 'नेपाली पात्रो' : 'Nepali calendar'}>
    <div><small>{ne ? 'आजको मिति' : 'Today in Nepal'}</small>
      <time dateTime={day.iso}>{day.date}</time></div>
    {day.tithi && <div><small>{ne ? 'तिथि · काठमाडौँको सूर्योदयमा' : 'Tithi at Kathmandu sunrise'}</small>
      {day.tithi}</div>}
    {day.festival && <div><small>{day.festivalDate || (ne ? 'आजको पर्व' : 'Festival today')}</small>
      {day.festival}</div>}
  </aside>;
}
