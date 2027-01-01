# Myagdi Jyotish Sewa

A Nepali and English website for an astrology practice in Pokhara, Nepal. Visitors can explore five services, check what to prepare and start a WhatsApp conversation with the right questions already filled in.

**[Live demo](https://myagdi-jyotish-sewa.vercel.app/)** · [Case study](https://www.subedirajan.com.np/projects/myagdi-jyotish-sewa/)

![React](https://img.shields.io/badge/React-252943?style=flat&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-252943?style=flat&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-252943?style=flat&logo=javascript&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-252943?style=flat&logo=css&logoColor=white)

![Nepali homepage with the practitioner portrait and daily calendar](docs/screenshots/myagdi-home.png)

## Explore the site

- Open the [Nepali homepage](https://myagdi-jyotish-sewa.vercel.app/) or [English version](https://myagdi-jyotish-sewa.vercel.app/en/). The calendar uses Nepal time and shows the Bikram Sambat date, the tithi at Kathmandu sunrise and the next listed festival when available.
- Choose a service in the [preparation checklist](https://myagdi-jyotish-sewa.vercel.app/en/#preparation). For marriage consultations, for example, the checklist covers both people's birth details. The WhatsApp draft asks what to bring and when to meet. Visitors review the message before sending it.
- [Find the practice](https://myagdi-jyotish-sewa.vercel.app/en/#location), save the contact as a vCard or print the bilingual visiting card with a QR code.

| Consultation options | Service-specific checklist |
| --- | --- |
| ![Illustrated birth chart, marriage and career consultation cards](docs/screenshots/myagdi-services.png) | ![Marriage and compatibility checklist with a WhatsApp link](docs/screenshots/myagdi-checklist.png) |

The site supports dark mode, adjustable text size and reduced motion. Calendar data comes from [Nepali Calendar](https://www.npmjs.com/package/@nepali-calendar/nepali-calendar) and loads separately from the initial page.

## Run locally

```sh
npm ci
npm run dev
```

Use `npm run build` followed by `npm start` to serve the production build at [127.0.0.1:3001](http://127.0.0.1:3001/). The public site is static and needs no database. The optional Express and MongoDB enquiry endpoint is unused by the website.

## Hosting and search

Vercel serves the generated `dist/` folder. Both languages have prerendered HTML, canonical and alternate links, structured business data and social previews. The build generates [robots.txt](https://myagdi-jyotish-sewa.vercel.app/robots.txt) and a [sitemap](https://myagdi-jyotish-sewa.vercel.app/sitemap.xml). Set `SITE_URL` to the public HTTPS origin before rebuilding for a different domain.

Confirm any changes to addresses, services and [directory details](https://nepal-streets.openalfa.com/pokhara-lekhnath-metropolitan/services) with the practice before publishing.
