# NorthernLAND · Agent portal

Static site for agents: project catalogue, units, instalment calculators, campaign offers and commercial-offer (PDF) builder with WhatsApp sending. Languages: RU / EN / TR / PL / DE (interface, PDF offers and WhatsApp text).

Agents register and sign in with phone and password or with Google (the button shows up when the server has a Client ID, see `backend/SETUP.md`); accounts, saved offers and unit statuses live on a Google Sheet + Apps Script server (`backend/`, setup in `backend/SETUP.md`, server address in `config.js`). Admin panel: `#admin` (agents with phone and email, register of sent offers with a report for the developer, all offers, unit status Free / Reserved / Sold, password reset, blocking).

- `kp.js`, `kp.css`, `i18n/kp.js`: the offer panel, the same files in every developer portal. «В КП» opens it over the catalogue: logo and contacts (NorthernLAND or the agency), switches, payment plan, language, currency, live PDF preview and sending to WhatsApp, Telegram, Viber, email or any other app. The offer saves itself. `app.js` connects the panel to this portal and `pdf.js` draws the PDF.
- `i18n/live.js`, `i18n/dict.js`: translation of the panel's texts; the rest of the interface is in `i18n.js`, `i18n2.js`, `i18n3.js`.
- `tests/`: checks, see `tests/README.md`.
- `fx.js`: currency of the offer: pounds (default), euro, dollars, Turkish lira, tenge. The agent picks it in the offer panel; the screen, the PDF and the WhatsApp text are converted at the day's rate. The rate is refreshed every 6 hours from the open `@fawazahmed0/currency-api` dataset (no key) and can be typed by hand; a sent offer keeps its rate. Prices in `data.js` and all calculations stay in pounds.

Served by GitHub Pages from the `main` branch root. `data.js` is regenerated weekly from the developer's price lists.
