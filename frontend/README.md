# Feature Flag UI — Frontend

React single-page application with three role-based sections for managing and checking feature flags.

## Documentation

| Document | Description |
|----------|-------------|
| [FLOW.md](./docs/FLOW.md) | User flows, routing, auth, and API integration |
| [SETUP-WINDOWS.md](./docs/SETUP-WINDOWS.md) | Step-by-step setup on Windows |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 |
| Build tool | Vite 5 |
| Language | TypeScript |
| Routing | React Router v6 |
| Styling | Tailwind CSS |
| State | React Context (auth) |

## Application Sections

| Section | Route | Purpose |
|---------|-------|---------|
| Home | `/` | Landing page with links to all sections |
| Super Admin | `/super-admin` | Login + organization management |
| Org Admin | `/org-admin` | Signup/login + feature flag CRUD |
| End User | `/end-user` | Signup/login + feature status check |

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── client.ts          # HTTP client for backend API
│   ├── components/
│   │   ├── ProtectedRoute.tsx # Role-based route guard
│   │   └── ui.tsx             # Reusable UI components
│   ├── contexts/
│   │   └── AuthContext.tsx    # JWT + user state
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── super-admin/       # Super admin pages
│   │   ├── org-admin/         # Org admin pages
│   │   └── end-user/          # End user pages
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx                # Routes
│   ├── main.tsx               # Entry point
│   └── index.css              # Tailwind imports
├── .env.example
├── vite.config.ts
└── package.json
```

## Quick Start (macOS / Linux)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App: `http://localhost:5173`

> Backend must be running at `http://localhost:3001`. See [backend README](../backend/README.md).

> For Windows setup, see [SETUP-WINDOWS.md](./docs/SETUP-WINDOWS.md).

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:3001
```

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API base URL |

## Routes & Access Control

| Route | Public | Protected Role |
|-------|--------|----------------|
| `/` | Yes | — |
| `/super-admin` | Yes | — |
| `/super-admin/dashboard` | No | SUPER_ADMIN |
| `/org-admin` | Yes | — |
| `/org-admin/dashboard` | No | ORG_ADMIN |
| `/end-user` | Yes | — |
| `/end-user/check` | No | END_USER |

Protected routes redirect to `/` if the user is not logged in or has the wrong role.

## Authentication

- JWT stored in `localStorage` (`token`, `user`)
- `Authorization: Bearer <token>` sent on every API request
- Logout clears local storage and redirects

## Sample Login Credentials

Requires backend to be seeded. See [backend README](../backend/README.md#sample-credentials-after-seed).

| Section | Email | Password |
|---------|-------|----------|
| Super Admin | `superadmin@featureflags.com` | `SuperAdmin@123` |
| Org Admin | `admin@acme.com` | `Admin@123` |
| End User | `user@acme.com` | `User@123` |

## Related

- [Backend README](../backend/README.md)
- [Root README](../README.md)
