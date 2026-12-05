# CREBIT — Aethermind 2026 Round 1 Prototype

CREBIT is a static concept prototype exploring how people with limited formal credit history could present a clearer financial profile to an authorised lender or reviewer.

## Run locally

```bash
cd frontend
python3 -m http.server 5500
```

Open `http://localhost:5500`.

## Interactive demo

The frontend includes a browser-only, fictional workflow:
- Customer, Officer and Admin demo workspaces with role switching.
- Customer sample loan application submission.
- Officer queue with request-more-information and mark-reviewed actions.
- Admin overview of application statuses and recent demo activity.
- MFS sample transaction exploration for bKash, Nagad, Rocket and Upay.
- Illustrative financial-readiness, affordability, fraud-signal and repayment-burden calculators.
- Light/dark theme and Bangla/English controls.
- Demo profile, applications, review statuses and added sample transactions persist in this browser using `localStorage`.

**Demo access:** use the Customer demo, Officer demo and Admin demo buttons in the interactive workspace. No real password is required. The demo does not store passwords.

## Scope, privacy and limitations

This is a **static frontend-only prototype**. It has no backend, database, API integration, live financial data, credit bureau connection or operational AI/ML model. All names, records, transactions, indicators, queue entries and decisions are fictional examples.

Demo values are stored only in the current browser's local storage on the device used for the demo. They are not transmitted to CREBIT servers. Clearing the browser's site data removes them. Do not enter real identity, password, banking or mobile-wallet information.

Readiness and risk indicators are illustrative demonstrations, not credit scores, eligibility assessments, fraud findings, lending offers or automated decisions. Officer actions update only the sample workflow; they do not approve or reject a real loan. Any real lending decision must remain with an authorised institution and its human review process.

Market segments, revenue approach, impact measures, integrations and technical architecture are hypotheses or proposed plans that require validation. No customer interviews, institutional partnerships, adoption results or impact outcomes are claimed here.

## Vercel deployment

Deploy the `frontend` directory as the project root. Framework preset: **Other**. Build command: leave empty. Output directory: `.`. No install or build step is required.
