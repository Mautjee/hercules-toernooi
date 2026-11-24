# TanStack Start prototype

This prototype explores the club-blue Festival direction and a task-first organiser view. All data is fictitious. There is no authentication, payment, email, or persistence. The check-in controls only change state in the current browser.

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

The `/` loader awaits the event essentials and defers the arrival instructions, with a deliberate delay to demonstrate streaming. The quote form uses a typed server function with runtime validation and does not create a checkout. The `/organisator` route validates its `view` search param, loads mock teams from a server-only module, and separates check-in from all registrations. Both routes render a full document on the first request. shadcn/ui's Radix Button and Input are local source files styled with Tailwind and the Hercules tokens.

The `Dockerfile` packages the same Nitro output for a Node container. PostgreSQL, Compose, Dokploy, and Doppler are production targets, not dependencies of this disposable prototype.

Verified: `npm run build` and `npm run check`; Nitro's built server ran on Node 24.22.3. With a browser user agent, the streamed shell arrived before the delayed arrival instructions. Chromium checked 320px, 390px, and 1440px layouts, the server-side quote, check-in/undo, and rendering the organiser search param with JavaScript disabled. The Docker build was not run because the local Docker daemon was unavailable.
