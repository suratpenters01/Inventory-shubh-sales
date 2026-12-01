# Field Service Stock & Inventory Management System

Full-stack inventory management for a central warehouse and field technicians.
The React/Vite client is served by the Express API in both development and
production. MongoDB is the persistent production database.

## Requirements

- Node.js 20.19+ (Node.js 22 LTS recommended)
- npm 10+
- MongoDB for persistent data; production startup requires a reachable MongoDB

## Configure

Copy `.env.example` to `.env` and set:

- `MONGODB_URI`: MongoDB connection string (the server also accepts `MONGO_URI`)
- `JWT_SECRET`: a private random secret of at least 32 characters
- `PORT`: optional HTTP port (defaults to `3000`)
- `INITIAL_ADMIN_PHONE` and `INITIAL_ADMIN_PASSWORD`: required on the first
  production start of an empty database; the password must be at least 12
  characters

For example, generate a JWT secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
Do not commit `.env` or expose secrets in client-side variables.

## Run locally

```sh
npm install
npm run dev
```

The permanent Pureit catalog (151 SKUs, no quantities) lives in
`backend/catalog/pureitCatalog.ts`. On every start, any catalog SKU missing
from the database is inserted. Existing items are never overwritten or
deleted, so prices, names and thresholds edited in the admin panel persist,
and items added later from the UI stay alongside the template. Stock is only
ever created through ledger entries (Stock Inward, Issue, Usage, Return...).

"Set All Stock to 0" clears stock movements and balances only; the catalog and
user accounts are kept. "Restore Catalog" only re-adds missing template SKUs.

**Persistence:** if `MONGODB_URI` is set the server requires MongoDB. It
retries the connection and refuses to start rather than silently falling back
to temporary memory storage. Without a URI, development uses a temporary
in-memory database and the UI shows a red "Temporary database" banner.
`GET /api/health` reports `"persistent": true|false`.
Development demo logins are `9876543210` / `admin123` for admin and
`9876500001` through `9876500004` / `tech123` for technicians. Do not use these
accounts in production.

## Build and deploy

```sh
npm ci
npm run lint
npm test
npm run build
npm run start
```

Deploy the repository to a Node.js host that supports a persistent MongoDB
service. Configure `MONGODB_URI`, a strong `JWT_SECRET`, `NODE_ENV=production`, and
(if required by the host) `PORT` in the host's secret/environment settings.
For an empty database, also set `INITIAL_ADMIN_PHONE` and a unique
`INITIAL_ADMIN_PASSWORD`; production initialization creates the catalog and
only that administrator, not the development demo accounts. Existing catalog
items are synchronized from `backend/seed.ts` at startup without changing stock
balances. Create technician accounts after signing in.
The start command serves both the API and built client; route the service's
HTTP traffic to that process. Production startup fails rather than silently
using volatile in-memory storage when MongoDB or a sufficiently strong JWT
secret is missing.

`GET /api/health` provides a basic process health check. The app does not
currently expose MongoDB readiness through this endpoint.


### Render checklist (prevents data resetting to zero)

1. Render → Service → Environment: set `MONGODB_URI` (Atlas connection string),
   `NODE_ENV=production`, `JWT_SECRET`, `INITIAL_ADMIN_PHONE`,
   `INITIAL_ADMIN_PASSWORD` (12+ characters).
2. MongoDB Atlas → Network Access: allow `0.0.0.0/0` (Render IPs change).
3. Build command `npm ci && npm run build`, start command `npm run start`.
4. After deploy, open `/api/health` and confirm `"persistent": true`.
