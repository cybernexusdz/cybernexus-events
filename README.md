# CyberNexus Events

<div align="center">

**Official Workshop & Event Management Platform for CyberNexus University Tech Club**  
*Ambition • Discipline • Passion • Université Ibn Khaldoun, Tiaret*

[![Next.js 14](https://img.shields.io/badge/Next.js%2014-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[**Live Platform**](https://cybernexus-events.vercel.app) • [**CyberNexus Portal**](https://cybernexusdz.vercel.app) • [**Report an Issue**](https://github.com/cybernexusdz/cybernexus-events/issues)

</div>

---

## ⚡ Overview

**CyberNexus Events** is the dedicated technical workshop and event management platform built specifically for the **CyberNexus Club** at **Université Ibn Khaldoun, Tiaret**. 

Engineering student clubs frequently struggle with chaotic Google Forms, overbooked workshops, manually generated certificates, and scattered presentation slides. **CyberNexus Events** solves this end-to-end at **zero hosting cost** by providing:
- High-speed event publishing and attendee discovery.
- Concurrency-safe atomic registrations with automated waitlist promotion.
- Scannable instant digital door passes with offline QR codes and PNG ticket downloads.
- Real-time door check-in scanner supporting webcams, mobile cameras, and fallback tokens.
- Cryptographically verifiable PDF attendance certificates with embedded QR codes.
- One-click formatted attendance and feedback reporting in Excel (`.xlsx`) and CSV.

---

## ✨ Key Features

### 🎓 1. Student Experience
- **Authentic CyberNexus Identity:** Features the signature `01 / 10` binary dual-theme toggle (Electric Cyan `#00d4ff` and Cyber Purple `#c026d3`), responsive kinetic hero word cycler, and subtle ambient grid glows.
- **Bi-Directional Language Support:** Native `dir="auto"` and unicode plaintext alignment for Arabic, French, and English workshop descriptions.
- **One-Click Atomic Registration:** Fast seat reservations with concurrency-safe interactive Prisma transactions that eliminate overbooking.
- **Intelligent Waitlist Auto-Promotion:** When an attendee cancels their ticket, the earliest registered student on the waitlist is automatically promoted to `REGISTERED` with an instant in-app notification.
- **Digital QR Door Passes (`/my-tickets`):** Instant scannable ticket passes stored offline, exportable to high-resolution PNG (with CORS-safe avatar fallbacks) and synced directly with Google Calendar.
- **In-App Notification Center:** Real-time bell notifications alerting attendees of ticket confirmations, waitlist promotions, event schedule changes, and certificate availability.
- **Past Workshops & Learning Hub:** Searchable archive of past technical sessions equipped with slide decks, GitHub code repositories, and recorded video sessions.
- **Post-Workshop Feedback:** 1-to-5 star rating and comment system allowing attendees to review sessions directly.
- **Public Certificate Verification (`/verify/[serialNumber]`):** Official CyberNexus authenticity verification page displaying attendee credentials, workshop details, and verification serial numbers.

### 🛡️ 2. Organizer & Admin Dashboard (`/dashboard`)
- **Event Lifecycle Management:** Full CRUD capabilities for workshops across statuses (`DRAFT`, `PUBLISHED`, `COMPLETED`, `CANCELLED`).
- **Poster Asset Pipeline:** Direct image uploads to Supabase Storage (`event-posters` public bucket) with automatic cache busting and dimension-safe 4:5 card scaling.
- **Live Door QR Scanner (`html5-qrcode`):**
  - Automatic hardware detection prioritizing rear/environment mobile cameras with clean fallback to laptop webcams.
  - Interactive camera selector dropdown with transparent browser permission diagnostics (`NotAllowedError`, `NotFoundError`).
  - Drag-and-drop ticket image file scanning.
  - Manual ticket token input for fail-safe door check-ins without camera access.
  - Instant check-in state transitions and auto-issuance of verification certificates.
- **Formatted Data Exports:** Generates styled Excel spreadsheets (`.xlsx`) via `exceljs` and standard CSV files containing attendee details, academic levels, check-in timestamps, and ticket tokens.
- **Role-Based Access Control (RBAC):** Three-tier hierarchy (`STUDENT`, `ORGANIZER`, `ADMIN`) with superadmin user elevation controls directly within the dashboard.

---

## 🛠️ Tech Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 14.2](https://nextjs.org/) (App Router) | React Server Components (RSC), Server Actions, and Route Handlers |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | End-to-end static type safety and schema validation |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) | Dark cyber-aesthetic design system and accessible UI primitives |
| **Authentication** | [Auth.js v5 Beta](https://authjs.dev/) (NextAuth.js) | Google OAuth 2.0 with Edge-ready JWT sessions and database adapters |
| **Database** | [Supabase](https://supabase.com/) (PostgreSQL) | Managed PostgreSQL with transaction connection pooling (PgBouncer) |
| **ORM** | [Prisma 5.22](https://www.prisma.io/) | Schema migrations, type-safe queries, and transactional concurrency |
| **Object Storage** | [Supabase Storage](https://supabase.com/storage) | CDN-backed hosting for workshop posters (`event-posters` bucket) |
| **QR Code Engine** | [`qrcode`](https://www.npmjs.com/package/qrcode) & [`html5-qrcode`](https://www.npmjs.com/package/html5-qrcode) | Ticket generation and live multi-device camera scanning |
| **Certificate Gen** | [`pdf-lib`](https://pdf-lib.js.org/) | Server-side vector PDF certificate rendering with embedded verification QR |
| **Ticket Export** | [`html-to-image`](https://www.npmjs.com/package/html-to-image) | Client-side 2x retina ticket PNG generation with CORS protection |
| **Data Export** | [`exceljs`](https://github.com/exceljs/exceljs) | Professional Excel reports with headers, formatting, and auto-sized columns |
| **Deployment** | [Vercel](https://vercel.com/) | Edge network and serverless computing |

---

## 📂 Project Structure

```text
cybernexus-events/
├── prisma/
│   └── schema.prisma              # Database schema & models (User, Event, Registration, Certificate, etc.)
├── public/
│   └── cybernexus-logo.png        # Official brand assets
├── src/
│   ├── app/
│   │   ├── api/                   # Route handlers (auth, events, check-in, certificates, export, upload)
│   │   ├── dashboard/             # Organizer & admin control panel
│   │   ├── events/                # Event catalogue & workshop details pages
│   │   ├── my-tickets/            # Student digital passes & calendar export
│   │   ├── verify/                # Public certificate authenticity verification
│   │   ├── globals.css            # Cyber theme variables & animations
│   │   ├── layout.tsx             # Root layout with navbar, footer & NextAuth providers
│   │   └── page.tsx               # Homepage with kinetic hero & event explorer
│   ├── components/
│   │   ├── ui/                    # Base UI components (Button, Card, Dialog, Table, Tabs, Badge)
│   │   ├── hero-section.tsx       # Animated kinetic word cycler hero
│   │   ├── theme-toggle.tsx       # 01 / 10 binary glitch theme toggle
│   │   ├── qr-scanner.tsx         # Live multi-camera check-in scanner
│   │   ├── events-explorer.tsx    # Filterable workshop grid with live status tabs
│   │   ├── navbar.tsx             # Responsive navigation with notifications & profile modal
│   │   └── footer.tsx             # Official university club footer
│   ├── lib/
│   │   ├── attendance-export.ts   # Excel and CSV export generation logic
│   │   ├── prisma.ts              # Global Prisma client singleton
│   │   ├── supabase-server.ts     # Supabase Storage client
│   │   ├── utils.ts               # Classnames helper & string utilities
│   │   └── validations/           # Zod validation schemas (event, feedback, profile)
│   ├── auth.config.ts             # Auth.js route permissions & callbacks
│   ├── auth.ts                    # NextAuth initialization & Prisma adapter
│   └── middleware.ts              # Edge middleware for dashboard & protected routes
├── .env.example                   # Environment variable template with placeholders
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Local Setup Guide

Follow these instructions to run the CyberNexus Events platform locally on your machine.

### Prerequisites

- **Node.js:** `v18.18.0` or later
- **npm** or **pnpm** installed
- **Supabase Account:** Free tier PostgreSQL database with connection pooling enabled
- **Google Cloud Console:** OAuth 2.0 Client Credentials

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/cybernexusdz/cybernexus-events.git
cd cybernexus-events
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a local `.env` file by copying the provided example:

```bash
cp .env.example .env
```

Open `.env` in your editor and populate it with your development credentials:

```ini
# ==============================================================================
# CyberNexus Events - Local Environment Variables Template
# All values below are place holders. Never commit production credentials.
# ==============================================================================

# 1. Supabase PostgreSQL Connection (Transaction Pooler & Direct)
DATABASE_URL="postgresql://postgres.YOUR_PROJECT_REF:YOUR_PASSWORD@aws-1-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.YOUR_PROJECT_REF:YOUR_PASSWORD@aws-1-eu-west-1.pooler.supabase.com:5432/postgres"

# 2. NextAuth v5 (Auth.js) Configuration
# Generate a secret using: npx auth secret
AUTH_SECRET="your-generated-32-byte-base64-secret"
AUTH_TRUST_HOST="true"
AUTH_GOOGLE_ID="your-google-client-id.apps.googleusercontent.com"
AUTH_GOOGLE_SECRET="your-google-client-secret"

# 3. Club Administration
# The email address below automatically gets granted ADMIN role on login
ADMIN_EMAIL="admin@cybernexus.dz"

# 4. Application URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# 5. Supabase Storage (Event Poster Uploads)
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-publishable-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-secret-key"
```

> [!IMPORTANT]
> In your Supabase Project Dashboard, navigate to **Storage** and create a public bucket named `event-posters`. Set the bucket to **Public** so that event posters can be rendered across the application.

---

### Step 4: Configure Google Cloud OAuth

1. Open the [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Create an **OAuth 2.0 Client ID** (Web Application).
3. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000`
4. Under **Authorized redirect URIs**, add:
   - `http://localhost:3000/api/auth/callback/google`
5. Copy your **Client ID** and **Client Secret** into your `.env` file.

---

### Step 5: Initialize the Database

Push the Prisma schema to your Supabase PostgreSQL database:

```bash
npx prisma generate
npx prisma db push
```

---

### Step 6: Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deployment on Vercel

The application is optimized for deployment on the [Vercel Platform](https://vercel.com/).

### Production Environment Variables

Add the following environment variables in your **Vercel Project Settings > Environment Variables**:

| Variable | Description | Example / Note |
| :--- | :--- | :--- |
| `DATABASE_URL` | Supabase Transaction Pooler URL (`pgbouncer=true`) | Port `6543` |
| `DIRECT_URL` | Supabase Direct Session URL | Port `5432` (used for migrations) |
| `AUTH_SECRET` | 32-byte encryption key for JWT sessions | Generated via `npx auth secret` |
| `AUTH_TRUST_HOST` | Allows Auth.js to trust the production proxy host | Set to `true` |
| `AUTH_GOOGLE_ID` | Google OAuth Client ID | `*.apps.googleusercontent.com` |
| `AUTH_GOOGLE_SECRET` | Google OAuth Client Secret | Private string from Google Console |
| `ADMIN_EMAIL` | Default administrator email | Receives `ADMIN` role upon first login |
| `NEXT_PUBLIC_APP_URL` | Canonical public URL of the production deployment | `https://cybernexus-events.vercel.app` |
| `NEXT_PUBLIC_SUPABASE_URL`| Supabase Project REST URL | `https://*.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anonymous Client Key | Safe for client-side queries |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role Secret | Used exclusively server-side for file uploads |

### Production Google OAuth Callback

In the [Google Cloud Console](https://console.cloud.google.com/apis/credentials), add your production URLs to your OAuth 2.0 Web Client:

- **Authorized JavaScript origin:**  
  `https://cybernexus-events.vercel.app`
- **Authorized redirect URI:**  
  `https://cybernexus-events.vercel.app/api/auth/callback/google`

---

## 📜 Database Schema Overview

```mermaid
erDiagram
    User ||--o{ Account : has
    User ||--o{ Session : has
    User ||--o{ Event : organizes
    User ||--o{ Registration : submits
    User ||--o{ Notification : receives
    User ||--o{ Feedback : leaves

    Event ||--o{ Registration : contains
    Event ||--o{ Feedback : receives
    Registration ||--o| Certificate : issues

    User {
        string id PK
        string name
        string email UK
        string studentId UK
        string level
        string specialty
        enum role "STUDENT | ORGANIZER | ADMIN"
    }

    Event {
        string id PK
        string title
        text description
        string category
        string location
        string posterUrl
        datetime startAt
        datetime endAt
        int maxCapacity
        enum status "DRAFT | PUBLISHED | COMPLETED | CANCELLED"
        string speakerName
        string speakerRole
        string slidesUrl
        string repoUrl
        string videoUrl
    }

    Registration {
        string id PK
        string ticketToken UK
        enum status "REGISTERED | WAITLIST | CHECKED_IN | CANCELLED"
        datetime checkedInAt
    }

    Certificate {
        string id PK
        string serialNumber UK
        datetime issuedAt
    }

    Feedback {
        string id PK
        int rating
        string comment
    }
```

---

## 🤝 Community & Support

**CyberNexus Events** is maintained by the **CyberNexus Tech Club**.

- **Main Club Website:** [cybernexusdz.vercel.app](https://cybernexusdz.vercel.app)
- **Instagram:** [@cybernexus.dz](https://www.instagram.com/cybernexus.dz)
- **TikTok:** [@cybernexus.dz](https://www.tiktok.com/@cybernexus.dz)
- **LinkedIn:** [CyberNexus Club](https://www.linkedin.com/company/cybernexus-club/)
- **Campus:** Université Ibn Khaldoun, Tiaret (Algeria)

---

## 📄 License

This project is open-source under the [MIT License](LICENSE) — built by students, for students.
