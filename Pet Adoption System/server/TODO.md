# TODO - Single-port fullstack (React served by Express)

- [ ] Update `server/server.js` to serve `Client/build` as static assets.
- [ ] Add SPA fallback (`app.get('*')`) to return `index.html` for client-side routes.
- [ ] Disable `cors` during same-origin serving (or keep harmless).
- [ ] Ensure all frontend API calls use relative URLs (no `localhost:5000` / hosts).
- [ ] Rebuild React (`cd Client && npm run build`).
- [ ] Start backend (`cd server && node server.js`) and verify:
  - `/login` loads
  - `/admin` loads
  - `/pets` loads and fetches pets from DB
  - Images load from `/images/...` and no mixed ports

