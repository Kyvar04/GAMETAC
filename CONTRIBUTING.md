# Contributing

1. Use Node.js 20 or later.
2. Run `npm install`.
3. Run `npm test` and `npm run check` before submitting changes.
4. Keep shared game rules in `src/game.js`; keep browser rendering/input in `src/app.js` and network transport in `server/`.
5. Document protocol or gameplay changes in `docs/` and update `CHANGELOG.md`.
6. Never commit credentials, signing keys, player personal data or production secrets.
