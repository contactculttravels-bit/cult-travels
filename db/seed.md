# Sample Data Seed

This file is intended to populate the Cult Travels admin dashboard with clearly fictional starter data:

- 3 internal users
- 4 clients
- 3 curators
- 3 destinations
- 4 programs
- 4 bookings
- 4 booking travelers
- 3 inquiries
- 3 payments

Seed file:

- [seed.sql](/Users/thiago/Documents/Codex/2026-08-12/sites-plugin-sites-openai-bundled-cr/db/seed.sql)

Important:

- The statements use `INSERT OR IGNORE` so they are safe to re-run.
- All names, emails, phone numbers, and traveler details are sample-only and safe for public demos.
- Before connecting this project to your own Cloudflare D1 database, replace the placeholder IDs in [`.openai/hosting.json`](/Users/thiago/Documents/Codex/2026-08-12/sites-plugin-sites-openai-bundled-cr/.openai/hosting.json) and [`wrangler.jsonc`](/Users/thiago/Documents/Codex/2026-08-12/sites-plugin-sites-openai-bundled-cr/wrangler.jsonc).
