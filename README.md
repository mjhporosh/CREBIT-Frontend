# CREBIT — Aethermind 2026 Round 1 Prototype

CREBIT is a static concept prototype exploring how people with limited formal credit history could present a clearer financial profile to an authorised lender or reviewer.

## Open the prototype

- Open `frontend/index.html` directly in a browser, or run a local static server:

  ```bash
  cd frontend
  python3 -m http.server 5500
  ```

  Then visit `http://localhost:5500`.

## What is demonstrated

- Problem, concept, workflow and intended user segments
- Partner-led business-model hypothesis and validation plan
- Proposed technical architecture (not implemented in this Round 1 prototype)
- Customer dashboard with clearly labelled illustrative indicators
- Sample application preview flow
- Reviewer workspace with human-led review framing
- SDG 8.3 alignment and proposed pilot measures
- Responsive layout, keyboard-accessible dashboard tabs and mobile navigation

## Important scope and privacy notice

This is a **static frontend-only prototype**. It does not include a backend, database, API integration, live financial data, or an AI/ML model. All names, records, metrics, and queue entries are fictional examples. The application interaction updates the current browser page only; it does not transmit or persist submitted values. Do not enter real personal, identity, banking, or mobile-wallet information.

The readiness indicator is illustrative only. It is not a credit score, eligibility assessment, lending offer, or automated decision. Any real lending decision must remain with an authorised institution and its human review process.

Market segments, revenue approach, impact measures, and technical architecture are hypotheses or proposed plans that require validation. No customer interviews, institutional partnerships, adoption results, or impact outcomes are claimed here.

## Deployment

Deploy the repository's `frontend` folder as a static site (for example, on Vercel). No build command is required; the output directory is `.`.
