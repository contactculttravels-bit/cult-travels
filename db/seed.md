# Sample Data Seed

This file is intended to populate the Cult Travels admin dashboard with realistic starter data:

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
- The project is **not currently connected to a D1 database** because [`.openai/hosting.json`](/Users/thiago/Documents/Codex/2026-08-12/sites-plugin-sites-openai-bundled-cr/.openai/hosting.json) still has `"d1": null`.
- Because of that, the data has been prepared but **cannot yet be inserted into a real production database from this project**.
