# Portfolio frontend

Use Node.js 22.12 or newer. Run the following from the `frontend` directory.

```sh
npm ci
npm run dev
```

Edit profile entries, project links and galleries in `src/data.js`. The homepage, biography and HackGB feature are React components in `src/components`. Keep the SacAI profile in the root `server.js` consistent with public details. The full artwork, research PDFs and résumé are served from the repository’s `Resources` folder. Small gallery previews live in `Resources/Images/Previews`.

## Build and test

```sh
npm run lint
npm run build
npx playwright install chromium
npm test
```

Set `CHROMIUM_PATH` to use an installed Chromium executable. The Playwright tests start a local production preview. They cover mobile menus, keyboard navigation, downloads, theme persistence, the gallery, contact forms, chat, and accessibility checks with axe. External form submissions, chatbot responses and YouTube embeds are simulated.

Vite writes to `dist`, then `scripts/pages.mjs` copies the entry point and hashed assets to the GitHub Pages root. Commit the updated root `index.html` and matching `assets` with the sources. Run `npm run preview` to review the production site.

Set `VITE_CHAT_URL` only to a trusted chat service. To test the local backend, start it from the repository root and set `VITE_CHAT_URL=http://localhost:3000/api/chat` in `frontend/.env.local`. Keep Azure credentials on the server.
