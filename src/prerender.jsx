import React from 'react';
import {renderToString} from 'react-dom/server';
import Devotional from './Devotional';

export function renderPage(lang, year) {
  return renderToString(<Devotional lang={lang} year={year} />);
}
