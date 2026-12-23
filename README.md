# ExpenseIQ

A React and Express dashboard for tracking income, expenses and monthly budgets. MongoDB stores the transactions. The dashboard groups spending by category so you can see where your money goes.

[Open the dashboard](https://expense-iq-green.vercel.app/) · [Dashboard calculations](server/controllers/dashboardController.js) · [CSV import](server/routes/importRoutes.js)

Use fictional transactions when trying the public demo.

## Try the CSV importer

Save this example as `expenses.csv`. Sign in, select **CSV Import**, choose the file and select **Import CSV**.

```csv
title,amount,type,currency,date
Freelance work,5000,income,INR,2026-01-01
Groceries,450,expense,INR,2026-01-02
Bus ticket,35,expense,INR,2026-01-03
```

The sample adds three records. Their net contribution to the balance is ₹4,515. Importing the file again creates additional entries. The importer reads the description or title and uses [category rules](server/utils/categoryHelper.js) to assign a category.

The receipt panel shows a fixed illustration. Receipt scanning is unavailable. The legacy `POST /api/import/ocr` endpoint returns a sample with `demo: true` and does not process images.

## Project layout

- [client/](client/) contains the React 19 and Vite interface, React Router, Recharts and an Axios client.
- [server/](server/) contains Express routes, Mongoose models, JWT authentication and the CSV parser.

## Local setup

Use Node.js 22.12 or later, npm and a local or hosted MongoDB database. From a terminal, run the following commands.

```sh
git clone https://github.com/Maheshagathamudi/ExpenseIQ.git
cd ExpenseIQ/server
npm ci
```

Create `server/.env` from [the server template](server/.env.example). Set `MONGO_URI` to your development database, choose a private `JWT_SECRET`, and use `PORT=5000`. Keep this file out of Git. Start the API with `npm run dev`.

The [Axios client](client/src/services/api.js) currently targets the hosted API. To work locally, set its `baseURL` to `http://localhost:5000/api` in your working copy first. Open another terminal in the repository root and run the following commands.

```sh
cd client
npm ci
npm run dev
```

Open the local URL displayed by Vite. Run `npm run build` in the client directory to create the production bundle.

## API overview

The client sends the JWT as a bearer token on authenticated requests.

| Endpoint | Operation |
| --- | --- |
| `/api/auth/register`, `/api/auth/login` | POST to register or sign in |
| `/api/auth/profile` | GET the signed-in user's profile |
| `/api/transactions` | GET or POST transactions |
| `/api/transactions/:id` | PUT or DELETE a transaction |
| `/api/budgets` | GET or POST budgets |
| `/api/budgets/:id` | DELETE a budget |
| `/api/dashboard/summary` | GET dashboard totals |
| `/api/import/csv` | POST a multipart CSV in the `file` field |

## Contact

[Agathamudi Mahesh](https://github.com/Maheshagathamudi) · [Portfolio](https://mahesh-portfolio-beta-seven.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/maheshagathamudi/)
