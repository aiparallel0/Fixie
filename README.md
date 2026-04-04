# 🔧 Fixie — Gadget Repair Marketplace

Fixie is a full-stack platform connecting gadget owners (phones, tablets, laptops) with verified repair shops and approved individual fixers.

**Live URL:** `https://www.portearchive.com/fixie`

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
   /fixie (3000)         Port 3001
         │                  │
┌────────▼──────────────────▼────────────────────────────┐
│         Hosted Services (provisioned)                  │
│  Supabase PostgreSQL  ·  Upstash Redis                 │
└────────────────────────────────────────────────────────┘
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
| **Notifications** | Email via Resend + push via Firebase FCM |
| **Admin** | Approve/reject shops & fixers, platform stats |
| **Delivery** | Internal + DHL external provider pattern |
| **Payments** | Stripe webhook receiver (`payment_intent.succeeded`) |
| **Common** | Response interceptor, HTTP exception filter, pagination, rate limiter |

## Goals

**Phase 1 — Web App (current)**
- Core marketplace: browse shops, submit repairs, track progress
- Admin dashboard for approvals
- JWT authentication with refresh tokens
- Stripe payment intent flow (webhook handler live)
- Email via Resend, push notifications via Firebase FCM
- Global rate limiting (100 req / 60 s per IP)

**Phase 2 — Mobile Apps**
- React Native apps for iOS and Android
- Real-time repair tracking via WebSocket

---

## ⚠️ Absent and Weak Areas

These areas exist as stubs or are not yet production-ready:

- **Payment UI** — Stripe webhook handler is live (`payment_intent.succeeded`) but no frontend payment form or `PaymentIntent` creation endpoint yet
- **Real-time updates** — No WebSocket/SSE; status changes require page refresh
- **DHL integration** — DHL API key is configured; order creation still returns dummy data (tracking endpoint wired)
- **Map/geolocation UI** — `ShopMap` component falls back gracefully; Google Maps API key needs HTTP-referrer restrictions set in Google Cloud Console
- **Firebase FCM tokens** — Push notifications require the client app to request and store an FCM device token per user; no token-storage flow implemented yet
- **Background jobs** — No Bull/BullMQ queue for async tasks (auto-matching, email queuing)
- **Database migrations** — Using `synchronize: true` (dev only); production needs TypeORM migrations run against Supabase
- **End-to-end encryption** — Sensitive data (photos, descriptions) not encrypted at rest
- **GDPR tooling** — No data export, deletion, or consent management
- **File uploads** — Photo URLs are plain strings; no S3/Cloudinary integration

---

## 🔑 Provisioned Services & Outside Necessities

| Service | Status | Purpose | Env Var(s) |
|---------|--------|---------|-----------|
| **Supabase PostgreSQL** | ✅ Provisioned | Production DB | `DATABASE_URL` |
| **Upstash Redis** | ✅ Provisioned | Sessions / caching | `UPSTASH_REDIS_REST_URL`, `REDIS_URL` |
| **Google Maps** | ✅ Key obtained | Shop map, geolocation | `VITE_GOOGLE_MAPS_API_KEY`, `GOOGLE_MAPS_API_KEY` |
| **Stripe** | ✅ Keys obtained | Payments + webhook | `STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` |
| **DHL Tracking** | ✅ Key obtained | External delivery tracking | `DHL_API_KEY` |
| **Resend** | ✅ Active (replaces SendGrid) | Transactional email | `RESEND_API_KEY` |
| **Firebase FCM** | ✅ Project provisioned (replaces Twilio) | Push notifications | `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` |
| **Apple Developer** | ⏳ Phase 2 | iOS app | — |
| **Google Play** | ⏳ Phase 2 | Android app | — |

### Stripe Webhook Configuration

Register this URL in your [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks):

```
https://www.portearchive.com/api/v1/payments/webhook
```

**Subscribed events (current):**
- `payment_intent.succeeded`

### Resend Domain Verification

Add `portearchive.com` as a verified sender domain in the [Resend Dashboard](https://resend.com/domains) to avoid emails landing in spam.

### Firebase FCM Setup

1. In [Firebase Console](https://console.firebase.google.com) → Project `my-project-b68c8` → Project Settings → Service Accounts → **Generate new private key**.
2. Copy `project_id`, `client_email`, and `private_key` into `.env`.
3. Client apps must call `getToken()` from `firebase/messaging` and send the FCM token to the API for storage (token-storage flow TBD in Phase 2).

---

## Getting Started (Local Development)

### Prerequisites
- Node.js 20+
- Docker + Docker Compose

### 1. Clone and install
```bash
git clone https://github.com/aiparallel0/Fixie.git
cd Fixie
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Fill in: DATABASE_URL (Supabase password), RESEND_API_KEY,
# FIREBASE_* credentials, STRIPE_SECRET_KEY, GOOGLE_MAPS_API_KEY
```

### 3. Start infrastructure (local dev only)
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

### 6. Frontend (dev)
Visit [http://localhost:3000/fixie](http://localhost:3000/fixie)
(The app is mounted at `/fixie` to match the production URL `portearchive.com/fixie`)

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
│   │       ├── notifications/  # Resend email + Firebase FCM push
│   │       ├── admin/          # Admin operations
│   │       ├── delivery/       # Delivery providers (DHL)
│   │       ├── payments/       # Stripe webhook handler
│   │       └── common/         # Shared utilities
│   └── web/                    # React + Vite frontend (/fixie)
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
