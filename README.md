# Sachin Shrestha

[Visit my portfolio](https://sachinshrestha.com/) · [Research & Projects](https://sachinshrestha.com/#projects) · [Togress](https://sachinshrestha.com/#togress) · [HackGB](https://sachinshrestha.com/#hackgb)

![Sachin Shrestha’s portfolio in the dark theme](./Resources/Images/portfolio-evening.webp)

My portfolio brings together software projects, data engineering, computer vision, student leadership and a gallery of design work and sketches. The photos are from my travels, hackathons and campus events. The road footage comes from my research poster, and the [Connect Well Nepal logo](https://github.com/Connect-Well-Nepal/connect-well-nepal) comes from our app.

I co-founded [Togress](https://togress.com/) to help student organizations manage roles and handoffs. Our team took second place at WiSys Innovation On-Ramp.

## Research

I coauthored [FedHemo](https://ieeexplore.ieee.org/document/11635057), a paper on estimating hemoglobin levels from smartphone pulse signals published at IEEE ICHI 2026. See the [publication and citation](https://sachinshrestha.com/#research).

My [pothole detection poster](./Resources/Research/Pothole-Detection-Poster.pdf) and [smart home electricity forecasting report](./Resources/Research/Smart_Home_Forecasting_Progress_Report.pdf) are available as PDFs. The [UbiFaceTemp research prototype](https://sachinshrestha.com/#ubifacetemp) explores facial video and temperature on iOS and Android.

## Frontend

The React site uses Vite, local fonts and Lucide icons. From `frontend`, run `npm ci` and `npm run dev`. See the [frontend guide](./frontend/README.md) for the production build, browser tests and GitHub Pages workflow.

![Portfolio in the light theme](./Resources/Images/portfolio-morning.webp)

## SacAI

The Express service in `server.js` runs separately on Azure App Service. In the repository root, install dependencies with `npm ci` and start it with `npm start`. Use server-side environment variables for `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_DEPLOYMENT`, `AZURE_OPENAI_API_VERSION` and `AZURE_OPENAI_API_KEY`. Do not commit credentials.

The health route is `GET /health`. If the hosted assistant is unavailable, the widget offers labeled answers from the portfolio. The contact and newsletter forms use FormSubmit. Neither requires Azure.

[Third-party notices](./frontend/THIRD_PARTY_NOTICES.txt)
