# 🔧 Fixie — Gadget Repair Marketplace

Fixie is a full-stack platform connecting gadget owners (phones, tablets, laptops) with verified repair shops and approved individual fixers.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Fixie Platform                      │
├──────────────────┬──────────────────┬───────────────────┤
│   apps/web       │    apps/api      │  packages/shared  │
│  React + Vite    │  NestJS + PG     │  TS Types/Enums   │
│  Tailwind CSS    │  TypeORM         │  (shared by both) │
│  React Query     │  JWT Auth        │                   │
│  Zustand         │  Passport        │                   │
└──────────────────┴──────────────────┴───────────────────┘
         │                  │
    Port 3000           Port 3001
         │                  │
┌────────▼──────────────────▼────────┐
│         Docker Compose             │
│  postgres:15  ·  redis:7           │
└────────────────────────────────────┘
```

## Modules (Backend)

| Module | Description |
|--------|-------------|
| **Auth** | JWT + refresh tokens, local strategy, role guards |
| **Users** | Customer / Fixer / ShopOwner / Admin roles |
| **Shops** | Repair shops with location, hours, admin approval |
| **Fixers** | Independent technicians with skills & availability |
| **Devices** | 25 pre-seeded real device models (Apple, Samsung, Google, Dell…) |
| **RepairRequests** | Core entity: PENDING → MATCHED → IN_PROGRESS → COMPLETED |
| **Matching** | Haversine distance + rating + specialty weighted algorithm |
| **Reviews** | Ratings for shops and fixers, auto-aggregate to entity rating |
| **Notifications** | Email (nodemailer) + SMS (Twilio stub) via provider pattern |
| **Admin** | Approve/reject shops & fixers, platform stats |
| **Delivery** | Internal + external (DHL stub) provider pattern |
| **Common** | Response interceptor, HTTP exception filter, pagination |

## Goals

**Phase 1 — Web App (current)**
- Core marketplace: browse shops, submit repairs, track progress
- Admin dashboard for approvals
- JWT authentication with refresh tokens

**Phase 2 — Mobile Apps**
- React Native apps for iOS and Android
- Push notifications via Firebase
- Real-time repair tracking via WebSocket

---

## ⚠️ Absent and Weak Areas

These areas exist as stubs or are not yet production-ready:

- **Payment processing** — Stripe integration scaffolded in env vars but not implemented
- **Real-time updates** — No WebSocket/SSE; status changes require page refresh
- **External delivery API** — DHL/FedEx provider is a stub returning dummy data
- **Map/geolocation UI** — `ShopMap` component falls back gracefully; needs real Google Maps API key
- **Push notifications** — Firebase provider not implemented; SMS is a Twilio stub
- **Background jobs** — No Bull/BullMQ queue for async tasks (auto-matching, emails)
- **Database migrations** — Using `synchronize: true` (dev only); production needs TypeORM migrations
- **Rate limiting** — No throttling or DDoS protection (needs `@nestjs/throttler`)
- **End-to-end encryption** — Sensitive data (photos, descriptions) not encrypted at rest
- **GDPR tooling** — No data export, deletion, or consent management
- **File uploads** — Photo URLs are plain strings; no S3/Cloudinary integration
- **Email templates** — Nodemailer sends plain text; no HTML templates

---

## 🔑 Outside Necessities (APIs & Credentials Required)

| Service | Purpose | Env Var |
|---------|---------|---------|
| **Google Maps** | Shop map display, geolocation | `VITE_GOOGLE_MAPS_API_KEY`, `GOOGLE_MAPS_API_KEY` |
| **Stripe** | Payment processing | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` |
| **Twilio** | SMS notifications | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` |
| **SendGrid / SMTP** | Email notifications | `SMTP_HOST`, `SMTP_PASSWORD` |
| **Firebase** | Push notifications | `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY` |
| **DHL / FedEx** | External delivery | `DHL_API_KEY` |
| **PostgreSQL host** | Production DB (Railway / Supabase / RDS) | `DATABASE_URL` |
| **Redis host** | Sessions / caching (Upstash / Redis Cloud) | `REDIS_URL` |
| **Domain + SSL** | Production deployment | — |
| **Apple Developer** | iOS app (Phase 2) | — |
| **Google Play** | Android app (Phase 2) | — |

---

## Getting Started (Local Development)

### Prerequisites
- Node.js 20+
- Docker + Docker Compose

### 1. Clone and install
```bash
git clone https://github.com/your-org/fixie.git
cd fixie
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Start infrastructure
```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up postgres redis -d
```

### 4. Run development servers
```bash
npm run dev          # starts both api (3001) and web (3000)
# or individually:
npm run dev:api
npm run dev:web
```

### 5. API Documentation
Visit [http://localhost:3001/api/docs](http://localhost:3001/api/docs) for Swagger UI.

---

## Environment Variables

See [`.env.example`](.env.example) for the full list with descriptions.

---

## Project Structure

```
Fixie/
├── apps/
│   ├── api/                    # NestJS backend (port 3001)
│   │   └── src/
│   │       ├── auth/           # JWT authentication
│   │       ├── users/          # User management
│   │       ├── shops/          # Repair shops
│   │       ├── fixers/         # Individual fixers
│   │       ├── devices/        # Device catalog (25 models seeded)
│   │       ├── repair-requests/# Core repair workflow
│   │       ├── matching/       # Matching algorithm
│   │       ├── reviews/        # Ratings & reviews
│   │       ├── notifications/  # Email/SMS providers
│   │       ├── admin/          # Admin operations
│   │       ├── delivery/       # Delivery providers
│   │       └── common/         # Shared utilities
│   └── web/                    # React + Vite frontend (port 3000)
│       └── src/
│           ├── components/     # Reusable UI components
│           ├── pages/          # Route-level pages
│           ├── hooks/          # Custom React hooks
│           ├── services/       # API service layer
│           ├── store/          # Zustand state
│           └── types/          # Re-exports from shared
└── packages/
    └── shared/                 # Shared TypeScript types
        └── src/types/          # UserRole, DeviceType, RepairStatus…
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit with descriptive messages
4. Open a pull request against `main`

Please follow the existing TypeScript + SOLID patterns. Each new domain should have its own NestJS module with service interface, repository, controller, and DTOs.

---

## License

MIT © Fixie
