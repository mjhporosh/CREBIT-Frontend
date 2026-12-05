# CREBIT — Aethermind 2026 Round 1 Prototype

CREBIT is a financial-inclusion concept prototype exploring how people with limited formal credit history could present a clearer financial profile to an authorised lender or reviewer.

## Live prototype

Deploy the `frontend` directory to Vercel. The site is a static, browser-only demonstration.

## Explore the demo

1. Open the **Prototype** section and scroll to the role-based workspace.
2. Choose **Customer demo** and submit a fictional loan application.
3. Choose **Officer demo** to review the application and request more information or mark it reviewed.
4. Choose **Admin demo** to inspect application totals, status breakdown and recent activity.
5. In the Financial Readiness workspace, explore the sample MFS wallets (bKash, Nagad, Rocket and Upay), add a fictional transaction, and try the affordability, readiness and risk-indicator examples.
6. Switch between Bangla/English and light/dark themes; test the responsive layout on a phone-sized viewport.

## Included experience

- Responsive public landing page explaining the problem, proposed solution, audience, business model, validation plan, roadmap, architecture and intended impact.
- Customer, Officer and Admin demo workspaces with a connected sample application-review flow.
- Browser-local demo profile, sample applications, officer review statuses, activity events and added MFS transactions.
- Sample MFS transaction exploration for bKash, Nagad, Rocket and Upay.
- Transparent arithmetic examples for financial readiness, affordability, repayment burden and review flags.
- Manual document-selection demonstration; files are not uploaded.
- Bangla/English and light/dark controls, keyboard focus styles, reduced-motion support and mobile layouts.

## Demo access and privacy

Use the Customer demo, Officer demo and Admin demo controls. No real password is required. Demo profile details and fictional records are stored only in the current browser's local storage on the device used for the demo. Passwords are never stored. Clearing this site's browser data removes the local demo records.

**Do not enter real identity, password, banking or mobile-wallet information.**

## Scope and limitations

This is a **static frontend-only prototype**. It has no backend, server database, API integration, live financial data, credit bureau connection or operational AI/ML model. All names, records, transactions, indicators, queue entries and decisions are fictional examples.

Readiness and risk indicators are illustrative demonstrations, not credit scores, eligibility assessments, fraud findings, lending offers or automated decisions. The document-selection flow does not upload, authenticate or verify a document. Officer actions update only the sample workflow; they do not approve or reject a real loan. Any real lending decision must remain with an authorised institution and its human review process.

Market segments, revenue approach, impact measures, integrations and technical architecture are hypotheses or proposed plans that require validation. No customer interviews, institutional partnerships, adoption results or impact outcomes are claimed here.

## Run locally

```bash
cd frontend
python3 -m http.server 5500
```

Open `http://localhost:5500`.

## Vercel deployment

Import this repository and set:
- Root Directory: `frontend`
- Framework Preset: **Other**
- Build Command: leave empty
- Output Directory: `.`
- Install Command: leave empty

No build or install step is required.
