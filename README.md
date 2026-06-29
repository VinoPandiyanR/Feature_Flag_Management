# Feature Flag Management System

A multi-tenant SaaS-style feature flag management system with role-based access control.

## Documentation Index

### Backend

| Document | Description |
|----------|-------------|
| [backend/README.md](./backend/README.md) | API overview, endpoints, scripts |
| [backend/docs/FLOW.md](./backend/docs/FLOW.md) | Request flows, auth, middleware, data model |
| [backend/docs/SETUP-WINDOWS.md](./backend/docs/SETUP-WINDOWS.md) | Windows setup for the API |

### Frontend

| Document | Description |
|----------|-------------|
| [frontend/README.md](./frontend/README.md) | UI overview, routes, scripts |
| [frontend/docs/FLOW.md](./frontend/docs/FLOW.md) | User journeys, routing, API integration |
| [frontend/docs/SETUP-WINDOWS.md](./frontend/docs/SETUP-WINDOWS.md) | Windows setup for the UI |

---

## System Roles

| Role | Capabilities |
|------|-------------|
| **Super Admin** | Create and view organizations (env-based credentials) |
| **Org Admin** | CRUD feature flags for their organization |
| **End User** | Check if a feature is enabled for their organization |

## Tech Stack

- **Backend:** Node.js, Express, TypeScript, Prisma, PostgreSQL, JWT, bcrypt, Zod
- **Frontend:** React, Vite, TypeScript, Tailwind CSS, React Router

## Quick Start

### macOS / Linux

```bash
# 1. PostgreSQL
docker compose up -d

# 2. Backend
cd backend && cp .env.example .env
npm install && npx prisma migrate dev --name init
npm run db:seed && npm run dev

# 3. Frontend (new terminal)
cd frontend && cp .env.example .env
npm install && npm run dev
```

- API: http://localhost:3001
- UI: http://localhost:5173

### Windows

See dedicated setup guides:
- [Backend Windows Setup](./backend/docs/SETUP-WINDOWS.md)
- [Frontend Windows Setup](./frontend/docs/SETUP-WINDOWS.md)

## Sample Credentials (after seed)

| Role | Email | Password |
|------|-------|----------|
| Super Admin | `superadmin@featureflags.com` | `SuperAdmin@123` |
| Org Admin (Acme) | `admin@acme.com` | `Admin@123` |
| End User (Acme) | `user@acme.com` | `User@123` |

**Organization IDs:** Acme `00000000-0000-0000-0000-000000000001` · Globex `00000000-0000-0000-0000-000000000002`

## Project Structure

```
POC/
├── backend/
│   ├── docs/
│   │   ├── FLOW.md
│   │   └── SETUP-WINDOWS.md
│   ├── prisma/
│   └── src/
├── frontend/
│   ├── docs/
│   │   ├── FLOW.md
│   │   └── SETUP-WINDOWS.md
│   └── src/
├── docker-compose.yml
└── README.md
```

## API Testing

```bash
chmod +x scripts/test-api.sh
./scripts/test-api.sh
```

On Windows, use PowerShell `Invoke-RestMethod` or see examples in [backend/docs/SETUP-WINDOWS.md](./backend/docs/SETUP-WINDOWS.md).
