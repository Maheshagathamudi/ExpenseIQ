# ExpenseIQ

A personal finance dashboard built with **React, Express and MongoDB**. Import transactions, compare income with expenses and see which categories are close to their monthly limits.

[Open the app](https://expense-iq-green.vercel.app) · [Sample CSV](examples/transactions.csv) · [Portfolio](https://mahesh-portfolio-beta-seven.vercel.app)

## Try the dashboard with five sample transactions

Use an empty test account and fictional data. The hosted app opens at sign-in.

1. Download [transactions.csv](examples/transactions.csv) using GitHub’s **Download raw file** button.
2. Open **CSV Import**, select the file and choose **Import CSV** once. Each import adds new rows.
3. Open the dashboard and check the totals below. The sample covers May 2026.

| Income | Expenses | Balance | Savings rate |
| ---: | ---: | ---: | ---: |
| ₹5,000 | ₹1,420 | ₹3,580 | 72% |

The two food purchases total ₹400. Set a **Food** budget of ₹500 for May 2026 to see the warning at 80% usage. Change the limit to ₹400 by recreating the budget to see the exceeded state.

## How it works

| Feature | Implementation |
| --- | --- |
| CSV import | The [import route](server/routes/importRoutes.js) reads rows and applies [title-based category rules](server/utils/categoryHelper.js). Use positive amounts and mark each row as `income` or `expense`. |
| Budget alerts | The [budget controller](server/controllers/budgetController.js) sums expenses for the signed-in user, month and category. It warns at 80% and marks the budget exceeded at 100%. |
| Dashboard | The [summary endpoint](server/controllers/dashboardController.js) aggregates the user’s transactions by category and month for the [React dashboard](client/src/pages/Dashboard.jsx). |
| Authentication | The [React context](client/src/context/AuthContext.jsx) stores the session in local storage. The [API client](client/src/services/api.js) sends the token as a bearer credential. |

## Run locally

Use Node.js 22.12+ or a compatible newer LTS, npm and a local MongoDB instance.

```bash
git clone https://github.com/Maheshagathamudi/ExpenseIQ.git
cd ExpenseIQ/server
npm ci
```

Copy [server/.env.example](server/.env.example) to `server/.env`. Set `PORT` to `5000`, `MONGO_URI` to `mongodb://127.0.0.1:27017/expenseiq` and `JWT_SECRET` to a fresh random value. Keep that file out of Git. Run `npm run dev` from `server`.

**Point the client at the local API before testing.** The checked-in [API client](client/src/services/api.js) targets the hosted service. For a local-only run, set its `baseURL` to `http://localhost:5000/api` in your working copy. Keep that change local.

In a second terminal at the repository root, run

```bash
cd client
npm ci
npm run dev
```

Open the address Vite prints, usually [localhost:5173](http://localhost:5173). The API root at [localhost:5000](http://localhost:5000) should return `ExpenseIQ API is running`.

## API reference

Routes are relative to `/api`. All routes except registration and login require a bearer token.

| Route | Methods |
| --- | --- |
| `/auth/register`, `/auth/login` | POST |
| `/auth/profile` | GET |
| `/transactions` | GET, POST |
| `/transactions/:id` | PUT, DELETE |
| `/budgets` | GET, POST |
| `/budgets/:id` | DELETE |
| `/dashboard/summary` | GET |
| `/import/csv` | POST with multipart field `file` |

## Current limitations

- The receipt panel displays a fixed example. It cannot scan receipts. The legacy `/import/ocr` endpoint returns sample data with `demo: true` and skips image storage. Use fictional data in the demo.
- The [scheduled job](server/server.js) only processes monthly recurring transactions. Daily and weekly options have no corresponding job.
- The dashboard sums amounts without exchange-rate conversion. Use a single currency when comparing totals.

## Deployment

Build the frontend from `client` with `npm ci` and `npm run build`. Publish `dist`. For the API use `server` as the root, run `npm ci`, set the three server environment variables and start with `npm start`. Check the client’s API URL before deploying.

[Agathamudi Mahesh](https://github.com/Maheshagathamudi) · [LinkedIn](https://www.linkedin.com/in/maheshagathamudi/)
