import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {build, createServer, loadEnv} from 'vite';
import {editorial, traditionalServices} from '../src/editorial.js';
import {content} from '../src/content.js';
import {practicePhone, sitePages} from '../src/site.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const defaultSiteUrl = 'https://myagdi-jyotish-sewa.vercel.app';
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredSiteUrl = loadEnv('production', root, 'SITE_URL').SITE_URL ||
  (productionDomain ? `https://${productionDomain}` : defaultSiteUrl);
const siteUrl = new URL(configuredSiteUrl);
if (siteUrl.protocol !== 'https:' || siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
  throw new Error('SITE_URL must be an HTTPS origin with no path, query, fragment, or credentials.');
}

const absoluteUrl = path => new URL(path, siteUrl).href;
const homepage = absoluteUrl(sitePages.ne.path);
const socialImage = absoluteUrl('/myagdi-jyotish-sewa-social.jpg');
const practiceId = homepage + '#practice';
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function pageHead(page, lang) {
  const canonical = absoluteUrl(page.path);
  const services = [
    ...editorial[lang].descriptions.map((description, i) => [content[lang].services[i][0], description]),
    ...traditionalServices[lang]
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': homepage + '#website',
        url: homepage,
        name: content.en.brand,
        alternateName: content.ne.brand,
        inLanguage: Object.keys(sitePages),
        publisher: {'@id': practiceId}
      },
      {
        '@type': 'WebPage',
        '@id': canonical + '#webpage',
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: lang,
        isPartOf: {'@id': homepage + '#website'},
        mainEntity: {'@id': practiceId}
      },
      {
        '@type': 'LocalBusiness',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'ne' ? 'ज्योतिष परामर्श तथा धार्मिक सेवा' : 'Astrology consultations and religious services',
          itemListElement: services.map(([name, description]) => ({
            '@type': 'Offer',
            itemOffered: {'@type': 'Service', name, description, provider: {'@id': practiceId}}
          }))
        },
        '@id': practiceId,
        url: homepage,
        name: content.en.brand,
        alternateName: content.ne.brand,
        description: page.description,
        image: socialImage,
        telephone: practicePhone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Rakshya Marga',
          addressLocality: 'Pokhara',
          addressCountry: 'NP'
        }
      }
    ]
  };

  const ogTags = {
    type: 'website',
    site_name: content[lang].brand,
    title: page.title,
    description: page.description,
    url: canonical,
    locale: page.socialLocale,
    'locale:alternate': sitePages[lang === 'ne' ? 'en' : 'ne'].socialLocale,
    image: socialImage,
    'image:type': 'image/jpeg',
    'image:width': '800',
    'image:height': '800',
    'image:alt': page.imageAlt
  };

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    ...Object.entries(sitePages).map(([code, alternate]) =>
      `<link rel="alternate" hreflang="${code}" href="${escapeHtml(absoluteUrl(alternate.path))}">`),
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(homepage)}">`,
    ...Object.entries(ogTags).map(([property, value]) => `<meta property="og:${property}" content="${escapeHtml(value)}">`),
    '<meta name="robots" content="max-image-preview:large">',
    '<meta name="twitter:card" content="summary">',
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
  ].join('\n    ');
}

await build({root});
const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!-- page metadata -->') || !template.includes('<div id="root"></div>')) {
  throw new Error('Could not find the metadata and app placeholders in the built HTML.');
}

const vite = await createServer({
  root,
  server: {middlewareMode: true, hmr: false, watch: null},
  appType: 'custom',
  optimizeDeps: {noDiscovery: true}
});
try {
  const {renderPage} = await vite.ssrLoadModule('/src/prerender.jsx');
  const year = new Date().getFullYear();
  for (const [lang, page] of Object.entries(sitePages)) {
    const html = template
      .replace('<html lang="ne">', `<html lang="${lang}">`)
      .replace('<!-- page metadata -->', () => pageHead(page, lang))
      .replace('<div id="root"></div>', () => `<div id="root" data-year="${year}">${renderPage(lang, year)}</div>`);
    const file = join(dist, page.path, 'index.html');
    await mkdir(dirname(file), {recursive: true});
    await writeFile(file, html);
  }
} finally {
  await vite.close();
}

const sitemapEntries = Object.values(sitePages).map(page => `  <url><loc>${escapeHtml(absoluteUrl(page.path))}</loc></url>`);
await Promise.all([
  writeFile(join(dist, 'sitemap.xml'), ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...sitemapEntries, '</urlset>', ''].join('\n')),
  writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`)
]);
