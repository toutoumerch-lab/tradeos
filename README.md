# TradeOS — The Trading Operating System

> A full-stack platform for discovering, comparing, and reviewing proprietary trading firms — built for traders who take their career seriously.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-green)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)

---

## Overview

TradeOS is a monorepo web application that aggregates prop firm data, allowing traders to search, compare, and review proprietary trading firms all in one place. The platform features JWT-based authentication, real-time firm filtering, user reviews, and a side-by-side firm comparison tool.

---

## Features

- **Firm Discovery** — Browse and search a curated database of prop trading firms
- **Side-by-Side Comparison** — Compare firm rules, fees, and payouts in a single view
- **User Reviews** — Authenticated users can submit and read firm reviews
- **JWT Authentication** — Secure login and registration with token-based sessions
- **Rate Limiting & Helmet** — Production-grade security middleware on the API
- **Database Migrations** — Prisma ORM with full migration support for PostgreSQL

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite, Tailwind CSS, Zustand, Recharts, React Router v6 |
| **Backend** | Node.js, Express 4, Prisma ORM, PostgreSQL |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Validation** | Joi |
| **Security** | Helmet, CORS, express-rate-limit |
| **Tooling** | concurrently, ESLint |

---

## Project Structure

```
tradeos/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   └── ...
│   └── package.json
├── server/                 # Express + Prisma backend
│   ├── src/
│   │   ├── modules/        # Feature modules (auth, firms, compare, reviews, users)
│   │   ├── middleware/     # Auth & error middleware
│   │   ├── api/            # Route definitions
│   │   ├── config/         # App configuration
│   │   ├── db/             # Database client
│   │   └── utils/          # Helper utilities
│   ├── prisma/             # Schema & migrations
│   └── package.json
├── .env.example            # Root environment variables template
└── package.json            # Root scripts (concurrently)
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL database

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/toutoumerch-lab/tradeos.git
cd tradeos
```

2. **Install all dependencies**

```bash
npm run install:all
```

3. **Configure environment variables**

```bash
cp .env.example .env
# Edit .env and fill in your DATABASE_URL, JWT_SECRET, and VITE_API_URL
```

4. **Run database migrations and seed**

```bash
npm run db:migrate
npm run db:seed
```

5. **Start the development server**

```bash
npm run dev
```

The client will be available at `http://localhost:5173` and the API at `http://localhost:5000`.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both client and server in watch mode |
| `npm run build` | Build the client for production |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed the database with initial data |

---

## API Overview

Base URL: `/api/v1`

| Module | Endpoints |
|--------|-----------|
| Auth | `POST /auth/register`, `POST /auth/login` |
| Firms | `GET /firms`, `GET /firms/:id` |
| Compare | `POST /compare` |
| Reviews | `GET /firms/:id/reviews`, `POST /firms/:id/reviews` |
| Users | `GET /users/me`, `PATCH /users/me` |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `development` or `production` |
| `PORT` | API server port (default: `5000`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens (min. 32 chars) |
| `JWT_EXPIRES_IN` | Token expiry duration (e.g. `7d`) |
| `VITE_API_URL` | Client-side API base URL |

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**toutoumerch-lab** — built with passion for the trading community.
