# Sachin Shrestha

[Visit my portfolio](https://sachinshrestha.com/) · [Research & Projects](https://sachinshrestha.com/#projects) · [Togress](https://sachinshrestha.com/#togress) · [HackGB](https://sachinshrestha.com/#hackgb)

![Sachin Shrestha’s portfolio in the dark theme](./Resources/Images/portfolio-evening.webp)

My portfolio brings together software projects, data engineering, computer vision, student leadership and a gallery of design work and sketches. The photos are from my travels, hackathons and campus events. The road footage comes from my research poster, and the [Connect Well Nepal logo](https://github.com/Connect-Well-Nepal/connect-well-nepal) comes from our app.

Sumit leads [Togress](https://togress.com/), the project we co-founded to help student clubs pass work on to incoming officers. The two of us took second place at WiSys Innovation On-Ramp.

## Research

I coauthored [FedHemo](https://ieeexplore.ieee.org/document/11635057), a paper on estimating hemoglobin levels from smartphone pulse signals published at IEEE ICHI 2026. See the [publication and citation](https://sachinshrestha.com/#research).

My [pothole detection poster](./Resources/Research/Pothole-Detection-Poster.pdf) and [smart home electricity forecasting report](./Resources/Research/Smart_Home_Forecasting_Progress_Report.pdf) are available as PDFs. The [UbiFaceTemp research prototype](https://sachinshrestha.com/#ubifacetemp) explores facial video and temperature on iOS and Android.

## Frontend

The React site uses Vite, local fonts and Lucide icons. From `frontend`, run `npm ci` and `npm run dev`. See the [frontend guide](./frontend/README.md) for the production build, browser tests and GitHub Pages workflow.

![Portfolio in the light theme](./Resources/Images/portfolio-morning.webp)

## SacAI

The Express service in `server.js` runs separately on Azure App Service. In the repository root, install dependencies with `npm ci` and start it with `npm start`. Use server-side environment variables for `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_DEPLOYMENT`, `AZURE_OPENAI_API_VERSION` and `AZURE_OPENAI_API_KEY`. Do not commit credentials.

SacAI builds its public answers from [portfolio data](frontend/src/data.js) and [reviewed topic summaries](frontend/src/profile.js). Update those files when a role, date or award changes. Run `node --test frontend/scripts/profile.test.mjs` before building the site. Private notes and unannounced commitments do not belong in either file.

The website handles known questions locally. For other questions it sends the current question and public topic information to the chat service. Only supported topic IDs can select a reply. The widget never displays generated claims directly. Deploy the API with `frontend/package.json`, `frontend/src/data.js`, `frontend/src/answers.js` and `frontend/src/profile.js` alongside the root service files. Use `GET /health` to check the service and `POST /api/chat` to check topic selection.

### Visitor actions

SacAI opens an inline contact form for email requests. Visitors review the fields and explicitly select Send email. Only the contact endpoint receives the form fields. The chat endpoint has no mail or calendar permissions.

### Contact service

Run `bash deploy-contact.sh` from the repository in Azure Cloud Shell Bash with the portfolio subscription selected. The script targets only the existing portfolio App Service. It deploys the Express API and shared profile files, restarts the service, and checks Gmail authentication without sending mail. It needs a dedicated Gmail address with two-step verification and an app password. Enter both at the hidden prompts. The script stores them in App Service settings as `CONTACT_GMAIL_USER` and `CONTACT_GMAIL_APP_PASSWORD`. Never commit them or use Vite variables for credentials.

For local tests, run `npm ci && npm test` in the root. No credentials are needed. For local delivery, set the two server variables in a private root `.env` file, run `npm start`, and use `VITE_CONTACT_URL=http://localhost:3000/api/contact` in `frontend/.env.local`.

`GET /api/contact` returns a readiness flag based on SMTP authentication, cached for one minute, and a subject support flag. `POST /api/contact` accepts JSON containing name, email, subject, message and an empty website spam trap. The mailbox is fixed on the server. The visitor address is used for replies. Success means SMTP accepted the message. Rate limits (five attempts per client and fifty total per ten minutes) and duplicate suppression (two minutes) apply per API process and reset on restart. Only the contact form sends mail. SacAI cannot submit on a visitor’s behalf.

[Third-party notices](./frontend/THIRD_PARTY_NOTICES.txt)
