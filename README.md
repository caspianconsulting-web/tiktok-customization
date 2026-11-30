# TikTok Blueprint

A quiz-to-booking site: intro → 6-question quiz → "Get your results" email gate → personalized blueprint → book a 1-on-1.

No build step, no dependencies. Plain HTML, CSS, and JavaScript.

## Run it
Open `index.html` in a browser, or run `npx serve` in this folder.

## Deploy free
Push to GitHub, then Settings → Pages → deploy from the `main` branch.

## Where things live
- `logic.js`: your questions, content, and rules. **Edit this first.**
- `app.js`: screen flow and rendering.
- `styles.css`: look and feel (colors are variables at the top).
- `index.html`: the four screens.

## To do next
1. Set `BOOKING_URL` in `logic.js` to your Calendly or Cal.com link.
2. Wire `saveLead()` in `app.js` to collect emails (Formspree, Google Sheets, Mailchimp, etc.).
3. Replace the placeholder copy in `CONTENT` with your own voice and expertise.
