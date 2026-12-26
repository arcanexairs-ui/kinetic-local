# KINETIC LOCAL

**Your city. Every local business. One connected commerce network.**

Public synthetic-data prototype for a local commerce marketplace, Merchant Operating System, delivery coordination workflow and administration workspace.

> **PUBLIC DEMO — SYNTHETIC DATA ONLY — NO REAL ACCOUNTS OR TRANSACTIONS.**

## Source materialization

The complete editable source snapshot is stored as base64 segments under `.source/`. To unpack the working source tree at the repository root:

```bash
cat .source/part-*.b64 | base64 -d | tar -xz
```

Use Node.js 20+ after extraction:

```bash
npm test
npm run build
npm run dev
```

Open `http://localhost:4173`.

The CI and Vercel bootstrap configurations extract the source snapshot before running checks/builds. The archive contains the full app, source modules, SQL migration, docs, tests, and build scripts.

## Demo workspaces

Customer marketplace, merchant operating workspace, delivery-partner workflow, and platform administration. All records are synthetic and stored locally in the browser. Role selection is navigation, not authentication or authorization.

## Safety and production boundary

No real accounts, identity checks, payments, payouts, delivery dispatch, contracts, production database, or commercial operation are enabled. The SQL and OpenAPI files are reference designs, not live services. Production launch requires an eligible adult operator and qualified professional review in India.

## Live demonstration

https://kinetic-local.vercel.app

The live URL is a demonstration, not a production commerce service.
