# Feature Flag API — Backend

REST API for a multi-tenant feature flag management system. Built with **Node.js**, **Express**, **TypeScript**, **Prisma**, and **PostgreSQL**.

## Documentation

| Document | Description |
|----------|-------------|
| [FLOW.md](./docs/FLOW.md) | Request flows, architecture, and role-based logic |
| [SETUP-WINDOWS.md](./docs/SETUP-WINDOWS.md) | Step-by-step setup on Windows |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js 18+ |
| Framework | Express 5 |
| Language | TypeScript |
| ORM | Prisma |
| Database | PostgreSQL |
| Auth | JWT (jsonwebtoken) |
| Password hashing | bcrypt |
| Validation | Zod |

## Architecture

```
HTTP Request
    ↓
Routes          → URL mapping + middleware chain
    ↓
Controllers     → Parse request, call service, send response
    ↓
Services        → Business logic
    ↓
Repositories    → Database access (Prisma)
    ↓
PostgreSQL
```

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma      # Database models
│   └── seed.ts            # Sample data
├── src/
│   ├── controllers/       # HTTP handlers
│   ├── services/          # Business logic
│   ├── repositories/      # Data access
│   ├── middleware/        # Auth & authorization
│   ├── routes/            # Route definitions
│   ├── validators/        # Zod schemas
│   ├── utils/             # JWT, Prisma client, responses
│   ├── types/             # TypeScript types
│   ├── app.ts             # Express app setup
│   └── index.ts           # Server entry point
├── .env.example
└── package.json
```

## Quick Start (macOS / Linux)

```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

Server: `http://localhost:3001`

> For Windows setup, see [SETUP-WINDOWS.md](./docs/SETUP-WINDOWS.md).

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run database migrations |
| `npm run db:push` | Push schema without migration files |
| `npm run db:seed` | Seed sample data |
| `npm run db:studio` | Open Prisma Studio GUI |

## API Endpoints

### Health

| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/health` | None |

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/super/login` | Super admin login (env credentials) |
| POST | `/auth/admin/signup` | Organization admin registration |
| POST | `/auth/admin/login` | Organization admin login |
| POST | `/auth/user/signup` | End user registration |
| POST | `/auth/user/login` | End user login |

### Organizations (Super Admin only)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/organizations` | Create organization |
| GET | `/organizations` | List all organizations |

### Feature Flags

| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| POST | `/features` | ORG_ADMIN | Create feature flag |
| GET | `/features` | ORG_ADMIN | List flags for own org |
| PUT | `/features/:id` | ORG_ADMIN | Update feature flag |
| DELETE | `/features/:id` | ORG_ADMIN | Delete feature flag |
| POST | `/features/check` | END_USER | Check if feature is enabled |

## Environment Variables

Copy `.env.example` to `.env`:

```env
PORT=3001
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/feature_flags?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
SUPER_ADMIN_EMAIL=superadmin@featureflags.com
SUPER_ADMIN_PASSWORD=SuperAdmin@123
```

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 3001) |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Secret for signing JWT tokens |
| `JWT_EXPIRES_IN` | No | Token expiry (default: 24h) |
| `SUPER_ADMIN_EMAIL` | Yes | Super admin login email |
| `SUPER_ADMIN_PASSWORD` | Yes | Super admin login password |

## Response Format

**Success:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": { "token": "...", "user": { } }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "email", "message": "Invalid email address" }]
}
```

## Sample Credentials (after seed)

| Role | Email | Password |
|------|-------|----------|
| Super Admin | `superadmin@featureflags.com` | `SuperAdmin@123` |
| Org Admin (Acme) | `admin@acme.com` | `Admin@123` |
| End User (Acme) | `user@acme.com` | `User@123` |

## Database Models

- **Organization** — Tenant container
- **User** — ORG_ADMIN and END_USER (SUPER_ADMIN is env-only)
- **FeatureFlag** — Scoped per organization (`featureKey` + `organizationId` unique)

## Related

- [Frontend README](../frontend/README.md)
- [Root README](../README.md)
