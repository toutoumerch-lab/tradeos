# TradeOS

A REST API and web client for discovering, comparing and reviewing proprietary
trading firms.

Prop traders choose a firm by weighing profit split against challenge fee against
drawdown rules — numbers scattered across a dozen marketing sites that all present
them differently. TradeOS normalises them and puts firms side by side.

**Stack:** Node.js · Express · Prisma · PostgreSQL · Joi · JWT · React · Vite ·
Tailwind · Docker

> **Implementation status.** The API is complete and tested: all five modules —
> auth, firms, users, reviews, compare — are implemented, validated and wired,
> with 18 unit tests over the comparison engine. The React client is a built-out
> UI **still rendering from mock fixtures**; its axios client exists but the pages
> do not yet call the API. Wiring it is the first item on the roadmap.

---

## Contents

- [API architecture](#api-architecture)
- [The comparison engine](#the-comparison-engine)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [API reference](#api-reference)
- [Data model](#data-model)
- [Testing](#testing)
- [Security](#security)
- [Roadmap](#roadmap)

---

## API architecture

Each feature is a self-contained module with the same four files, so adding one
means adding a directory rather than editing five shared files:

```
server/src/
├── app.js                      Middleware chain and route mounting
├── config/index.js             All env access, validated at startup
├── api/v1/index.js             Version registry — mounts every module
│
├── modules/
│   ├── auth/                   register, login, me
│   ├── firms/                  listing with filters, sorting, pagination
│   ├── users/                  profile, bookmarks
│   ├── reviews/                create, list, delete
│   └── compare/                side-by-side comparison
│       ├── *.routes.js         Route table + per-route middleware
│       ├── *.controller.js     HTTP in, HTTP out — no logic
│       ├── *.service.js        Business rules, transactions
│       ├── *.logic.js          Pure functions (compare only)
│       └── *.validation.js     Joi schemas
│
├── db/
│   ├── prisma.js               Client singleton
│   └── models/                 Query layer — services never touch prisma.* directly
│
├── middleware/                 auth, validate, rateLimit, error
└── utils/                      errors, response envelopes, logger
```

Three rules hold it together:

1. **Controllers contain no logic.** They call a service and hand the result to a
   response helper. Every one is under ten lines.
2. **Services never import Prisma directly.** They go through `db/models/`, so
   query shapes live in one place and swapping the ORM touches one directory.
3. **Validation happens before the controller.** A Joi schema per route, applied
   by `validate()` middleware, with `stripUnknown` on — so a handler can trust its
   input and mass-assignment isn't possible.

Errors are typed (`NotFoundError`, `ConflictError`, `ForbiddenError`,
`UnauthorizedError`, `BadRequestError`) and thrown from services. One terminal
handler maps them to status codes and keeps stack traces out of production
responses. Every response uses the same envelope: `{ success, message, data }`,
plus `pagination` on list endpoints.

## The comparison engine

`modules/compare/compare.logic.js` — pure functions, no Prisma, no Express, which
is why it's the part with tests.

Comparison output is **one row per attribute**, not one object per firm, because
the UI renders a table. Deciding the winner server-side means the rule exists
once rather than in every client.

The rules that make it non-trivial:

- **Direction varies by attribute.** A higher profit split is better; a lower
  challenge fee is better; a lower profit target is better, because 8% is easier
  to hit than 10%. Country and payout frequency are informational and have no
  winner at all.
- **A tie has no winner.** Two firms both at 90% profit split means neither gets
  the badge, rather than whichever row the database returned first.
- **Missing data isn't a loss.** A firm that doesn't publish its fee is excluded
  from that row's comparison instead of counting as zero and winning.
- **Decimals are normalised.** Prisma returns `Decimal` columns as objects, so
  comparing them directly orders by reference, not magnitude.

## Getting started

**Prerequisites:** Node 20+, and Docker or a local PostgreSQL 16.

```bash
git clone https://github.com/toutoumerch-lab/tradeos.git
cd tradeos

# Everything via Docker
docker compose up -d

# Or run the API directly
cd server
cp .env.example .env          # set DATABASE_URL and JWT_SECRET
npm install
npx prisma migrate deploy
npm run db:seed               # seeds the prop-firm dataset
npm run dev                   # http://localhost:5000

# Client
cd ../client
npm install && npm run dev    # http://localhost:5173
```

## Environment variables

`server/.env` — see `server/.env.example`.

| Variable | Required | Default | Description |
|---|---|---|---|
| `DATABASE_URL` | yes | — | PostgreSQL connection string |
| `JWT_SECRET` | yes | — | Token signing key. The server throws at startup in production if left at the placeholder |
| `JWT_EXPIRES_IN` | no | `7d` | Token lifetime |
| `CORS_ORIGIN` | no | `http://localhost:3000` | Allowed browser origin |
| `PORT` | no | `5000` | HTTP port |
| `NODE_ENV` | no | `development` | `production` hides error detail |

`client/.env` — `VITE_API_URL`, default `/api/v1`.

## API reference

Base path `/api/v1`. Authenticated routes need `Authorization: Bearer <token>`.

### Auth

| Method | Path | Auth | Body |
|---|---|---|---|
| `POST` | `/auth/register` | — | `{ email, password, username?, fullName? }` |
| `POST` | `/auth/login` | — | `{ email, password }` |
| `GET` | `/auth/me` | ✓ | — |

Passwords are at least 8 characters. Both credential routes are limited to 20
requests per 15 minutes per IP.

### Firms

| Method | Path | Auth | Notes |
|---|---|---|---|
| `GET` | `/firms` | — | Paginated. Query: `page`, `limit` (≤100), `q`, `country`, `challengeType`, `minProfitSplit`, `maxFee`, `sort` |
| `GET` | `/firms/:slug` | — | Single firm with its five most recent reviews |

`sort` accepts `newest`, `rating`, `profitSplit`, `feeAsc`, `name` — a whitelist,
so a caller cannot order by an arbitrary column.

### Reviews

| Method | Path | Auth | Notes |
|---|---|---|---|
| `GET` | `/reviews/firm/:firmId` | — | All reviews for a firm |
| `POST` | `/reviews` | ✓ | `{ firmId, rating (1–5), title?, body? }`. One review per user per firm |
| `DELETE` | `/reviews/:id` | ✓ | Author or admin only |

Writing or deleting a review recomputes the firm's `avgRating` and `totalReviews`
**in the same transaction**, so the denormalised cache cannot describe a review
set that no longer exists.

### Users

| Method | Path | Auth | Notes |
|---|---|---|---|
| `PATCH` | `/users/me` | ✓ | `{ username?, fullName?, avatarUrl? }` |
| `GET` | `/users/me/bookmarks` | ✓ | Bookmarked firms |
| `POST` | `/users/me/bookmarks` | ✓ | `{ firmId }` — idempotent |
| `DELETE` | `/users/me/bookmarks/:firmId` | ✓ | |

### Compare

| Method | Path | Auth | Body |
|---|---|---|---|
| `POST` | `/compare` | — | `{ firmIds: [uuid, uuid, ...] }` — 2 to 4, unique |

```bash
curl -X POST localhost:5000/api/v1/compare \
  -H 'Content-Type: application/json' \
  -d '{"firmIds":["<uuid-a>","<uuid-b>"]}'
```

```json
{
  "success": true,
  "message": "Comparison built",
  "data": {
    "firms": [{ "id": "…", "slug": "ftmo", "name": "FTMO", "totalReviews": 42 }],
    "rows": [
      {
        "key": "profitSplit",
        "label": "Profit split (%)",
        "values": [{ "firmId": "…", "value": 90 }, { "firmId": "…", "value": 80 }],
        "bestFirmId": "…"
      }
    ]
  }
}
```

## Data model

```
User ──< Review >── PropFirm
  └───< Bookmark >───┘
```

| Model | Notes |
|---|---|
| `User` | `email` and `username` unique. `password` is a bcrypt hash and never selected into a response — the model layer has a `safeSelect` for public queries |
| `PropFirm` | Challenge rules, payout terms and fees. Caches `avgRating` and `totalReviews`. Indexed on `slug`, `isActive`, `profitSplit DESC`, `challengeFee ASC` — the columns the listing sorts on |
| `Review` | `@@unique([firmId, userId])` enforces one review per user per firm at the database level |
| `Bookmark` | `@@unique([userId, firmId])`, so bookmarking twice is a no-op |

Firms are soft-deleted via `isActive`, and every read filters on it.

## Testing

```bash
cd server && npm test        # 18 tests
```

Covers the comparison engine: per-attribute direction, ties producing no winner,
firms missing an attribute being excluded rather than losing, `Decimal`
normalisation, and the response exposing only public firm fields.

## Security

- bcrypt at cost 12
- Login compares against a dummy hash when no account matches, so response timing
  doesn't reveal which emails are registered
- Registration lets the unique constraint decide instead of checking first, which
  closes the check-then-insert race between two concurrent signups
- Joi validation with `stripUnknown` on every route — unknown fields are dropped
  before a handler sees them
- `helmet`, a global rate limiter, a tighter one on credentials, and a 1 MB body cap
- Ownership checked in the service: deleting a review requires being its author or
  an admin
- `config/index.js` throws at startup if `JWT_SECRET` is still the placeholder in
  production
- The API container runs as a non-root user

## Roadmap

1. **Wire the client to the API.** The pages still read `MOCK_FIRMS`; the axios
   client and endpoints exist, so this is connection work, not new features.
2. Admin endpoints for firm CRUD — the model layer already has `create`,
   `updateById` and `deactivate`.
3. Integration tests against a throwaway PostgreSQL container in CI, covering the
   review/rating transaction under concurrent writes.
4. Refresh tokens; access tokens currently live seven days with no revocation.
5. Cursor pagination for the listing — offset pagination degrades on deep pages.
