# Myagdi Jyotish Sewa

A bilingual website for an astrology practice in Pokhara. Visitors can compare consultation options in Nepali and English before contacting the practice.

**[Live demo](https://myagdi-jyotish-sewa.vercel.app/)** · [Case study](https://www.subedirajan.com.np/projects/myagdi-jyotish-sewa/)

![React](https://img.shields.io/badge/React-252943?style=flat&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-252943?style=flat&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-252943?style=flat&logo=javascript&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-252943?style=flat&logo=css&logoColor=white)

![Nepali homepage with a framed illustration of Ganesha](docs/screenshots/myagdi-home.webp)

## Try it

1. Start on the [Nepali homepage](https://myagdi-jyotish-sewa.vercel.app/) or open [the English version](https://myagdi-jyotish-sewa.vercel.app/en/).
2. Browse the consultation cards. Switch to dark mode, enlarge the text or pause animations. Preferences persist in your browser.

Contact links open WhatsApp, phone or email. The visitor sends the message and the practice confirms the appointment directly.

| Consultation cards | Accessibility controls |
| --- | --- |
| ![Consultation cards](docs/screenshots/myagdi-services.webp) | ![Accessibility controls](docs/screenshots/myagdi-access.webp) |

## Run locally

```sh
npm ci
npm run dev
```

Use `npm run build` followed by `npm start` to serve the production build at [127.0.0.1:3001](http://127.0.0.1:3001/). The public site is static and needs no database. The optional Express and MongoDB enquiry endpoint is unused by the website.

## Hosting and search

Vercel serves the generated `dist/` folder. Both languages have prerendered HTML, canonical and alternate links, structured business data and social previews. The build generates [robots.txt](https://myagdi-jyotish-sewa.vercel.app/robots.txt) and a [sitemap](https://myagdi-jyotish-sewa.vercel.app/sitemap.xml). Set `SITE_URL` to the public HTTPS origin before rebuilding for a different domain.

Confirm any changes to addresses, services and [directory details](https://nepal-streets.openalfa.com/pokhara-lekhnath-metropolitan/services) with the practice before publishing.
