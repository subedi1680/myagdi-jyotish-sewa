# Myagdi Jyotish Sewa

React + Vite frontend and Node.js + Express backend. MongoDB is optional.

## Run

```sh
npm install
npm run build
npm start
```

Open http://127.0.0.1:3001. For frontend editing use `npm run dev`. The Vite development server and static hosted preview use the email enquiry fallback.

## Enquiries

Without MongoDB, the form opens the visitor’s email application with a prepared message; the visitor must send it. It does not claim a booking is confirmed. Phone and email links offer direct contact.

To store enquiries, copy `.env.example` to `.env`, set `MONGODB_URI`, then restart Express. Requests are validated, limited to 10 per IP per hour, and automatically expire after 90 days. No public endpoint exposes enquiries. Review requests through your secured MongoDB tooling; no automatic staff notification is configured. Use HTTPS and a process manager for a production Node deployment. Configure a shared rate limiter before scaling to multiple processes. Express binds to loopback; configure a reverse proxy for external hosting.

## Business content

The supplied Google share link resolves to a search for Myagdi Jyotish Sewa. Contact details are from https://nepal-streets.openalfa.com/pokhara-lekhnath-metropolitan/services . Confirm address, contact details, and proposed consultation categories with the business before public launch. No prices, credentials, hours, reviews, or guarantees have been invented.

The Sites preview hosts the static React build. Run Express on Node hosting to enable MongoDB storage. Google Fonts are loaded remotely with local serif and sans-serif fallbacks.

## Checks

`npm test` validates enquiry input handling. `npm run build` produces `dist/`.
