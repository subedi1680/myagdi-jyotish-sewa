import React from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './Devotional';
import {sitePages} from './site';
import './controls.css';
import './editorial.css';
import './practice.css';
const root = document.getElementById('root');
const lang = /^\/en(?:\/|$)/.test(window.location.pathname) ? 'en' : 'ne';
const year = Number(root.dataset.year) || new Date().getFullYear();
const app = <App lang={lang} year={year} />;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  document.documentElement.lang = lang;
  document.title = sitePages[lang].title;
  createRoot(root).render(app);
}
