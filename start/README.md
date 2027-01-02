# TanStack Start prototype

This prototype pairs the tournament invitation with a team ticket and provides a task-first organiser view. All data is fictitious. There is no authentication, payment, email, or persistence. The check-in controls only change state in the current browser.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:3000/` or `http://127.0.0.1:3000/organisator?view=teams`.

For the Node production build:

```sh
npm run build
npm run check
HOST=127.0.0.1 PORT=3000 npm start
```

With that server running, run `node --test src/homepage.test.mjs` in another terminal to check the streamed page, closed preview and redirects from the retired comparison links.

The `/` loader awaits the event essentials and defers the arrival instructions, with a deliberate delay to demonstrate streaming. Follow “Schrijf je team in!” to `/inschrijven`. Use fictitious details only. The total and team review run locally in the browser. Try 6, 7, 8, blank and 7.5: only 7 and 8 should show totals (€175 and €200). Review requires the age declaration; editing clears the review. Run `node --test src/registration.test.mjs` for pricing checks.

Preview closure at `/?closed=true` and `/inschrijven?closed=true`. The return link keeps the preview closed. Removing the query restores the open demo. This is a visual preview, not access control.

The `/organisator` route validates its `view` search param, loads mock teams from a server-only module, and separates check-in from all registrations.

The `Dockerfile` packages the same Nitro output for a Node container. PostgreSQL, Compose, Dokploy, and Doppler are production targets, not dependencies of this disposable prototype.
