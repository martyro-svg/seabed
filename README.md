# Seabed — daily dive trivia

A Cloudflare Worker with a D1 database. Five files, all at the top level:

- index.html: the game page
- server.js: the server (accounts, dives, parties, answers)
- wrangler.jsonc: Cloudflare settings, including your D1 database ID
- schema.sql: database tables (the server also creates them by itself)
- README.md: this file

Cloudflare build settings: Build command empty, Deploy command `npx wrangler deploy`.
