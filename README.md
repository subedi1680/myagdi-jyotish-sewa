# Myagdi Jyotish Sewa

React + Vite website with an optional Node/Express server.

## Run

npm install
npm run build
npm start

Open http://127.0.0.1:3001. Use npm run dev for frontend development.

## Current experience

Nepali is available at `/` and English at `/en/`. The language links navigate between the two versions. Theme and accessibility preferences are saved in the browser. Scroll reveals, decorative animations, and hover transitions respect reduced-motion settings.

The enquiry form has been removed. Contact links open WhatsApp at +977 9856000545, call the practice, or open email. WhatsApp messages must be sent by the visitor; appointments are confirmed directly by the business. No database is needed for this experience. The prior optional Express/MongoDB endpoint remains in the source but is not used by the website.

## Business details

The provided Google share link resolves to Myagdi Jyotish Sewa. Contact details were sourced from https://nepal-streets.openalfa.com/pokhara-lekhnath-metropolitan/services . Confirm contact details, address, and service categories with the business before public launch.

## Hosting

The private Sites preview hosts the static React build. Express can serve the same build on Node hosting. Fonts load from Google Fonts with local fallbacks.

## Search and sharing

`npm run build` writes fully rendered HTML for both languages, including canonical and alternate language links, local business structured data, and social preview metadata. It also writes `dist/robots.txt` and `dist/sitemap.xml`.

The build uses the Sites URL by default. If the site moves to another public origin, set `SITE_URL` in `.env` or the build environment and rebuild before publishing. Search engines need anonymous access to both page URLs and the sitemap. The current owner-only Sites access requires sign-in.
