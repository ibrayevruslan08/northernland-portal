# NorthernLAND · Agent portal

Static site for agents: project catalogue, units, instalment calculators, campaign offers and commercial-offer (PDF) builder with WhatsApp sending. Languages: RU / EN / TR / PL / DE (interface, PDF offers and WhatsApp text).

Agents register and sign in with phone and password; accounts, saved offers and unit statuses live on a Google Sheet + Apps Script server (`backend/`, setup in `backend/SETUP.md`, server address in `config.js`). Admin panel: `#admin` (agents with phone and email, all offers, unit status Free / Reserved / Sold, password reset, blocking).

Served by GitHub Pages from the `main` branch root. `data.js` is regenerated weekly from the developer's price lists.
