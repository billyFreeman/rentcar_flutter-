# DriveOS AI

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

DriveOS AI is a browser-based back office for a car-rental fleet: one dashboard for vehicles, customers, reservations, expenses, maintenance and risk. It is a front-end demo built with React and TypeScript that runs entirely on local mock data.

> **Demo project.** Every vehicle, customer, reservation and payment in this repository is fake sample data. The app has no backend, stores nothing, and makes no external API calls.

## MCP server (TypeScript, with tests)

[`mcp/`](mcp/) contains a hand-written **Model Context Protocol server**
in TypeScript on the official MCP SDK: five read-only fleet tools
(`list_vehicles`, `get_vehicle`, `check_availability`,
`list_reservations`, `fleet_summary`) with zod input/output schemas,
`structuredContent`, and read-only annotations, over the same fictional
fleet data as the dashboard.

It ships with **16 end-to-end tests** that drive the server through a
real MCP client (in-memory transport), including error paths such as
unknown vehicle ids and invalid date ranges. CI runs typecheck + tests
on every change to `mcp/`.

```bash
cd mcp
npm install
npm test
```

See [`mcp/README.md`](mcp/README.md) for the tool reference,
availability rules, and client wiring.

## Features

- **Sign-in screen** with a tenant subdomain, email and password (demo entry point, no auth backend)
- **Dashboard** with fleet status, revenue and expense figures, upcoming returns and alerts
- **Fleet** module: vehicle cards with status, daily rate, deposit, fuel type, GPS and telematics; register a new vehicle
- **Predictive maintenance** schedule with per-vehicle wear estimates and recommended service windows
- **Customers** with driver profiles, risk score, blacklist flag, rental count and revenue history
- **Fraud / risk analyzer**: a scripted demo flow that walks through registry checks and returns a verdict
- **Reservations**: booking list plus a new-reservation flow with vehicle, dates and pricing
- **Documents**: license and ID capture with front/back photo steps and file selection (demo only, nothing is uploaded)
- **Finance**: expenses, invoices and payment-terminal entries
- **GPS**: map-style view of vehicle positions, speed and geofence status
- **Reports**: summary charts for fleet, revenue and expenses
- **Assistant** panel that answers fleet questions from the local dataset
- **Offline mode**: actions queue while offline and "sync" when the connection returns
- **Notifications**: in-app feed and toast alerts
- **Settings and profile**: light/dark theme, language switcher, demo profile
- **Three languages**: English, French and Arabic, with right-to-left layout for Arabic

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4 via `@tailwindcss/vite`
- `lucide-react` for icons, `motion` for transitions
- No backend: state lives in React and resets on reload; sample data is in `src/data/mockData.ts`

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000, set by the `dev` script in `package.json`.

Other scripts:

```bash
npm run build   # production build
npm run preview # serve the build
npm run lint    # type-check with tsc --noEmit
```

No API key is needed to run the app. `@google/genai` and `express` appear in `package.json` from the original AI Studio scaffold, but no code in this repository imports them, and `.env.example` documents the `GEMINI_API_KEY` variable that scaffold expects.

## Project structure

```
src/
  App.tsx              the dashboard UI, modules and demo logic
  main.tsx             React entry point
  index.css            Tailwind entry, fonts and small global styles
  data/
    mockData.ts        sample vehicles, customers, reservations, expenses
    flutterCode.ts     Flutter source shown in the mobile preview tab
index.html             Vite entry HTML
vite.config.ts         Vite config (React and Tailwind plugins, path alias)
metadata.json          AI Studio app metadata
assets/                static assets
```

## How this was built

Built with AI assistance in Google AI Studio: the first version of the dashboard was generated there and then iterated on, reviewed and reorganized by hand.

## Screenshots

No screenshots are committed yet. Running the app locally and adding two images (dashboard and fleet) would make this page easier to scan.

## Roadmap

A Flutter companion app is under construction.
