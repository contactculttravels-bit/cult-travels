# Database Plan

This project uses Drizzle ORM with Cloudflare D1.

The initial schema is designed around the admin workflow already visible in the project:

- `users`: internal admin and operations users
- `clients`: travelers and primary customer records
- `curators`: specialists responsible for journeys and destinations
- `destinations`: places like Bordeaux, Tuscany, Burgundy
- `programs`: bookable travel products and wine journeys
- `bookings`: central reservation and quote lifecycle
- `booking_travelers`: guest-level traveler details inside a booking
- `inquiries`: website contact forms, quote requests, and inbound messages
- `payments`: deposits and remaining payments tied to a booking

Notes:

- Money is stored in cents to avoid rounding issues.
- Dates are stored as ISO text for SQLite/D1 simplicity.
- Status values are stored as text so the product can evolve without early migration friction.
- `.openai/hosting.json` currently has `"d1": null`, so a real D1 database binding still needs to be connected before runtime queries will work.
