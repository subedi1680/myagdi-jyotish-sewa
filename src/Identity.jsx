import React from 'react';

export function PracticeSeal() {
  return <svg className="practice-seal" viewBox="0 0 100 100" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="50" cy="50" r="48"/>
      <circle cx="50" cy="50" r="42" stroke="var(--gold)"/>
      {Array.from({length:12}, (_,i) =>
        <g key={i} transform={`rotate(${i*30} 50 50)`}>
          <path d="M42 19 50 8 58 19 50 23Z"/>
          <path d="M50 12v7M40 12 42 19" stroke="var(--gold)" />
        </g>
      )}
      <circle cx="50" cy="50" r="27"/>
    </g>
    <text x="50" y="65" fill="currentColor" textAnchor="middle" fontSize="40" fontWeight="600">ॐ</text>
  </svg>;
}

export function Portrait({ne}) {
  // Follow the original photo's outline without retouching the face or clothing.
  return <svg className="practice-photo" viewBox="0 -120 955 1080" role="img"
    aria-label={ne ? 'पहेंलो फेटामा ज्यो. पं. खगेश्वोर सुवेदी' : 'Pandit Khageshwor Subedi wearing a saffron headwrap'}>
    <defs>
      <clipPath id="portrait-outline">
        <path d="M396 250Q390 222 398 194Q404 119 433 89Q447 32 488 25Q540 13 586 19Q620 20 667 59Q701 72 721 116L769 174Q724 219 689 227Q696 301 621 344L610 361L608 401L620 418Q695 465 799 504L791 530Q830 580 850 660Q886 786 900 842Q912 871 901 900Q910 928 891 960H263Q125 912 87 888L68 851L90 754Q92 711 145 685L197 595Q220 532 270 482L273 455L421 410L434 387L412 321Z"/>
      </clipPath>
    </defs>
    <g fill="none" stroke="var(--gold)" strokeWidth="2.5" opacity=".74">
      {[0, 14].map(offset => <path key={offset} transform={`translate(0 ${offset})`}
        d="M36 970V365Q36 180 188 130Q199 47 319 17Q422 -9 477.5 -81Q533 -9 636 17Q756 47 767 130Q919 180 919 365V970"/> )}
    </g>
    <image href="/khageshwor-subedi.jpg" width="955" height="960" clipPath="url(#portrait-outline)"/>
    <text x="913" y="936" textAnchor="end" fontSize="22" fill="#4c2520" opacity=".72"
      stroke="#faf7f0" strokeWidth="3" paintOrder="stroke">© Myagdi Jyotish Sewa</text>
  </svg>;
}

export function WhatsAppLink({href, label}) {
  return <a className="quick-message" href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
    <svg width="27" height="27" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path fill="none" stroke="currentColor" strokeWidth="2.3" d="M4 28l1.8-6a12.4 12.4 0 1 1 4.6 4.4Z"/>
      <path d="M11 9c-1 .3-2 2-2 3.5 0 3.7 6.2 10.5 11 10.5 2.5 0 3.7-2.3 3.4-3.5l-4-2c-.9-.4-1.6 2.1-2.5 1.5a12 12 0 0 1-4.3-4.2c-.5-.8 1.7-1.5 1.4-2.5l-1.5-3.2Z"/>
    </svg>
  </a>;
}
