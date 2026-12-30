import React from 'react';

const numbers = ['१', '२', '३', '४', '५', '६', '७', '८', '९', '१०', '११', '१२'];
const houses = [[60,30],[30,10],[10,30],[30,60],[10,90],[30,110],
  [60,90],[90,110],[110,90],[90,60],[110,30],[90,10]];

function Kundali({x, y, scale}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="-4" y="-4" width="128" height="128" stroke="var(--gold)"/>
    <path d="M0 0H120V120H0ZM0 0L120 120M0 120L120 0M60 0L120 60 60 120 0 60Z" strokeWidth="1.4"/>
    <g fontFamily="Noto Sans Devanagari, Nirmala UI, sans-serif" fontWeight="600" fontSize="13" textAnchor="middle" fill="currentColor" stroke="none">
      {houses.map(([cx,cy], i) => <text key={i} x={cx} y={cy+5} lang="ne">{numbers[i]}</text>)}
    </g>
  </g>;
}

function Compass() {
  return <g transform="translate(160 92)">
    <circle r="66" strokeWidth="1.5"/>
    <circle r="62" stroke="var(--gold)"/>
    <circle r="48" stroke="var(--gold)"/>
    {Array.from({length:48}, (_,i) =>
      <path key={i} transform={`rotate(${i*7.5})`} d={i%3 ? 'M0 -61v4' : 'M0 -61v9'} stroke={i%3 ? 'var(--gold)' : 'currentColor'}/>
    )}
    {Array.from({length:8}, (_,i) =>
      <g key={i} transform={`rotate(${45*i}) scale(${i%2 ? .68 : 1})`}>
        <path d="M0 -53L9 -9 0 0 -9 -9Z" fill="var(--paper)"/>
        <path d="M0 -53V0L-9 -9Z" fill={i%2 ? 'var(--gold)' : 'currentColor'}/>
      </g>
    )}
    <circle r="9" fill="var(--paper)" strokeWidth="2"/>
    <circle r="4" fill="var(--gold)" stroke="none"/>
  </g>;
}

export default function ConsultationArt({index}) {
  return <svg viewBox="0 0 320 184" className="consultation-artwork" fill="none" stroke="currentColor" aria-hidden="true">
    {index === 0 && <Kundali x={97} y={29} scale={1.05}/>}
    {index === 1 && <>
      <Kundali x={19} y={41} scale={.85}/>
      <Kundali x={199} y={41} scale={.85}/>
      <g strokeWidth="2.4">
        <circle cx="150" cy="92" r="17" stroke="var(--gold)"/>
        <circle cx="170" cy="92" r="17"/>
        <path d="M154 75.48A17 17 0 0 1 165 84" stroke="var(--gold)"/>
      </g>
    </>}
    {index === 2 && <Compass/>}
  </svg>;
}
