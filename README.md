# NorthernLAND · Agent portal

Static site for agents: project catalogue, units, instalment calculators, campaign offers and commercial-offer (PDF) builder with WhatsApp sending. Languages: RU / EN / TR / PL / DE (interface, PDF offers and WhatsApp text).

Agents register and sign in with phone and password; accounts, saved offers and unit statuses live on a Google Sheet + Apps Script server (`backend/`, setup in `backend/SETUP.md`, server address in `config.js`). Admin panel: `#admin` (agents with phone and email, all offers, unit status Free / Reserved / Sold, password reset, blocking).

- `fx.js`: currency of the offer: pounds (default), euro, dollars, Turkish lira, tenge. The agent picks it in the offer builder; the screen, the PDF and the WhatsApp text are converted at the day's rate. The rate is refreshed every 6 hours from the open `@fawazahmed0/currency-api` dataset (no key) and can be typed by hand; a sent offer keeps its rate. Prices in `data.js` and all calculations stay in pounds.

Served by GitHub Pages from the `main` branch root. `data.js` is regenerated weekly from the developer's price lists.
