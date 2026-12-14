# Sachin Shrestha

[Visit my portfolio](https://sachinshrestha.com/) · [Projects](https://sachinshrestha.com/#projects) · [HackGB](https://sachinshrestha.com/#hackgb)

![Sachin Shrestha’s portfolio in the evening theme](./Resources/Images/portfolio-evening.webp)

My portfolio brings together software projects, data engineering, computer vision, student leadership and a gallery of design work and sketches. The two Himalayan scenes are AI-generated illustrations inspired by Nepal. The HackGB illustration comes from my [event website repository](https://github.com/shrestha-sachin/hackgb-2026).

## Frontend

The React site uses Vite, local fonts and Lucide icons. From `frontend`, run `npm ci` and `npm run dev`. See the [frontend guide](./frontend/README.md) for the production build, browser tests and GitHub Pages workflow.

![Portfolio in the morning theme](./Resources/Images/portfolio-morning.webp)

## SacAI

The Express service in `server.js` runs separately on Azure App Service. In the repository root, install dependencies with `npm ci` and start it with `npm start`. Use server-side environment variables for `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_DEPLOYMENT`, `AZURE_OPENAI_API_VERSION` and `AZURE_OPENAI_API_KEY`. Do not commit credentials.

The health route is `GET /health`. If the hosted assistant is unavailable, the widget offers labeled answers from the portfolio. The contact and newsletter forms use FormSubmit. Neither requires Azure.

[Third-party notices](./frontend/THIRD_PARTY_NOTICES.txt)
