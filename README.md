# ⚽ Real Madrid CF — Club Management Platform

A production-grade, full-stack SaaS Football Club Management System built for Real Madrid CF.

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Vite, TypeScript, Tailwind CSS v3, Framer Motion, TanStack Query v5, Zustand, React Hook Form + Zod, Recharts |
| **Backend** | Node.js, Express.js, TypeScript, Prisma ORM |
| **Database** | MySQL 8 |
| **Cache** | Redis 7 |
| **Auth** | JWT (access 15min + refresh 7d HttpOnly cookies), bcrypt |
| **DevOps** | Docker Compose |

---

## Quick Start (Docker — Recommended)

```bash
# Clone / enter project
cd Club-Management

# Copy env
cp .env.example .env
# Edit .env and fill in JWT secrets (at minimum)

# Boot everything
docker compose up --build

# In a new terminal, run DB migrations + seed
docker exec rm_server npx prisma migrate deploy
docker exec rm_server npx ts-node prisma/seed.ts
```

Frontend: http://localhost:5173
Backend API: http://localhost:5000/api/v1
Health check: http://localhost:5000/api/v1/health

---

## Local Development Setup

### Prerequisites
- Node.js 20+
- MySQL 8 running (or use Docker just for MySQL)
- Redis (optional — app degrades gracefully without it)

### 1. Backend

```bash
cd server
npm install

# Configure env
cp .env .env.local
# Edit DATABASE_URL to point to your MySQL

# Run migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Seed database
npm run prisma:seed

# Start dev server
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | MySQL connection string |
| `JWT_ACCESS_SECRET` | ✅ | Min 32 chars — signs 15min access tokens |
| `JWT_REFRESH_SECRET` | ✅ | Min 32 chars — signs 7d refresh tokens |
| `JWT_ACCESS_EXPIRES_IN` | ✅ | Default: `15m` |
| `JWT_REFRESH_EXPIRES_IN` | ✅ | Default: `7d` |
| `REDIS_URL` | ⚠️ | Optional — refresh token blacklisting |
| `CLIENT_URL` | ✅ | Frontend URL for CORS |
| `CLOUDINARY_CLOUD_NAME` | ⚠️ | Optional — falls back to local disk |
| `CLOUDINARY_API_KEY` | ⚠️ | Optional |
| `CLOUDINARY_API_SECRET` | ⚠️ | Optional |

---

## API Endpoints

### Auth
```
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
POST /api/v1/auth/refresh
GET  /api/v1/auth/me
```

### Players
```
GET    /api/v1/players          ?page&limit&search&position
GET    /api/v1/players/:id
GET    /api/v1/players/:id/stats
POST   /api/v1/players          [ADMIN]
PUT    /api/v1/players/:id      [ADMIN]
DELETE /api/v1/players/:id      [ADMIN]
```

### Matches
```
GET    /api/v1/matches          ?page&limit&result&competition
GET    /api/v1/matches/:id
POST   /api/v1/matches          [ADMIN]
PUT    /api/v1/matches/:id      [ADMIN]
DELETE /api/v1/matches/:id      [ADMIN]
```

### Fixtures, Coaches, Admin — See implementation_plan.md

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@realmadrid.com | Admin@1234 |
| Fan | fan@realmadrid.com | Fan@12345 |

---

## Seed Data Includes

- 18 Real Madrid players (Mbappé, Bellingham, Vinícius Jr., Modrić, Kroos, Valverde...)
- 3 coaches (Ancelotti, Zidane, Mourinho)
- 13 matches with timeline events
- 8 fixtures (5 completed + 3 upcoming)
- 5 news articles

---

## Project Structure

```
Club-Management/
├── client/          # React 18 + Vite frontend
│   └── src/
│       ├── pages/   # Home, Players, Matches, Fixtures, Coaches, Login, Admin/*
│       ├── components/  # Layout, Cards, Charts, Shared
│       ├── hooks/   # React Query hooks
│       ├── services/  # Axios API layer
│       ├── store/   # Zustand auth + ui
│       └── types/   # TypeScript interfaces
│
├── server/          # Express + Prisma backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── config/
│   │   └── utils/
│   └── prisma/
│       ├── schema.prisma
│       └── seed.ts
│
├── docker-compose.yml
└── .env.example
```

---

## Hala Madrid! 🏆
