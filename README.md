# 🎓 AI-Powered Smart College ERP + Learning Management System (LMS)

A modern, full-stack Next.js & TypeScript campus management and AI-integrated learning platform designed for higher education institutions.

🌐 **Live Demo**: [https://ai-powered-smart-college-erp-lms-pl.vercel.app/](https://ai-powered-smart-college-erp-lms-pl.vercel.app/)

---

## 🚀 Features

- **Multi-Role Dashboards**: Custom interfaces and views tailored for **Students**, **Faculty**, **HODs**, **Admins**, **Librarians**, and **Placement Officers**.
- **🤖 Integrated AI Socratic Tutor & Assistant**: Powered by Google Gemini AI to assist students with concept explanations, assignment troubleshooting, and personalized study paths.
- **Academic & ERP Modules**:
  - 📊 **Attendance & Timetable Tracking**
  - 📚 **Course Materials & Assignment Submissions**
  - 📝 **Quizzes & Automated Result Analytics**
  - 💳 **Fee Payment & Financial Summaries**
  - 📖 **Digital Library Management & Book Issuing**
  - 🏢 **Hostel Room Allocation & Complaint Ticketing**
  - 💼 **Placement Drive Tracker & Job Applications**
  - ⚡ **Command Palette (Ctrl/Cmd + K)** for instant navigation across the entire ERP
- **Modern UI/UX**: Built with Tailwind CSS, Lucide icons, Dark/Light mode theme switching, responsive layouts, and interactive animations.
- **Database & Backend**: Prisma ORM with PostgreSQL (Neon Cloud) and database seeding.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **ORM & Database**: [Prisma](https://www.prisma.io/) + PostgreSQL ([Neon](https://neon.tech/))
- **Authentication**: [NextAuth.js v5](https://authjs.dev/) (JWT strategy, Credentials provider)
- **AI Integration**: [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai) (Google Gemini 1.5 Flash)
- **Validation**: [Zod](https://zod.dev/) (input validation for auth & API routes)
- **Charts**: [Recharts](https://recharts.org/) (dashboard visualizations)
- **Icons & UI Utilities**: [Lucide React](https://lucide.dev/), [clsx](https://github.com/lukeed/clsx), [tailwind-merge](https://github.com/dcastil/tailwind-merge), [framer-motion](https://www.framer.com/motion/), [bcryptjs](https://www.npmjs.com/package/bcryptjs)

---

## 🏁 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm, yarn, or pnpm

### 2. Installation
Clone the repository:
```bash
git clone <YOUR_REPOSITORY_URL>
cd "AI-Powered Smart College ERP + Learning Management System"
```

Install dependencies:
```bash
npm install
```

### 3. Environment Variables
Copy the example environment configuration:
```bash
cp .env.example .env
```
Update your `.env` file with your credentials:
```env
# PostgreSQL connection string (e.g. Neon, Supabase, or local)
DATABASE_URL="postgresql://username:password@hostname/dbname?sslmode=require"

# Google Gemini API Key (https://aistudio.google.com/)
# Required for AI features to function. Leave empty to disable AI features.
GEMINI_API_KEY="your_google_gemini_api_key_here"

# Toggle AI feature availability on the client (true/false). When false, UI shows AI disabled message.
NEXT_PUBLIC_AI_ENABLED="true"

# If using Redis for rate limiting, set REDIS_URL (e.g., redis://:password@host:port)
REDIS_URL=""
# Optional rate limiter tuning
RATE_LIMIT_WINDOW_MS="60000"
RATE_LIMIT_MAX="20"

# Seed demo users only in development by setting this to "true"
ENABLE_DEV_SEED="false"

# Generate a secure secret: openssl rand -base64 32
NEXTAUTH_SECRET="your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### AI features & Gemini integration

- GEMINI_API_KEY: If set, the server will attempt to contact Google Gemini for AI responses. Do NOT commit the API key — keep it in environment variables or a secret manager.
- NEXT_PUBLIC_AI_ENABLED: Client-side flag (true/false). When false, the AI UI displays that AI is disabled and client attempts to send messages will be blocked.
- If GEMINI_API_KEY is missing or the AI service is unavailable, the server returns a 503 for AI requests. The client handles 429 (rate-limit) and 503 responses with clear messages in the chat UI.

### Rate limiting

- The AI API implements a rate limiter to prevent abuse:
  - Uses Redis when REDIS_URL is configured (recommended for production). If Redis is not provided, the app uses an in-memory single-instance fallback (not suitable for horizontally scaled deployments).
  - Default limits: RATE_LIMIT_MAX requests per RATE_LIMIT_WINDOW_MS (defaults: 20 requests / 60 seconds). Adjust via RATE_LIMIT_MAX and RATE_LIMIT_WINDOW_MS environment variables.
  - If the rate limit is exceeded, the AI endpoint returns 429 and sets rate-limit headers (X-RateLimit-Remaining, X-RateLimit-Reset).

### Development seed and demo accounts

- Demo accounts are now opt-in for development only. To create demo users when running the seed script, set ENABLE_DEV_SEED=true in your `.env` before running `npm run db:seed`.
  - Example (dev only):
    - ENABLE_DEV_SEED=true npm run db:seed
- Demo accounts and demo passwords SHOULD NOT be used in production.

### Repository cleanup & ignored local files

- Build outputs and local dependencies are ignored (and were removed from the repo index):
  - .next/ (Next.js build output)
  - node_modules/
  - prisma/dev.db (local sqlite db)
  - tsconfig.tsbuildinfo
  - .kilo/ (editor/worktree scratch files)
- Document/ folder is intentionally kept local and ignored by git. If you want collaborators to access those files, store them in a shared drive or a separate docs repository.
- Note: removing tracked files from the index does not rewrite history. If you need large files purged from git history, a history rewrite (git filter-repo or BFG) and a force-push are required — ask before doing that.

### 4. Database Setup & Seeding
Generate the Prisma client, push the schema, and seed demo data:
```bash
npx prisma generate
npm run db:push
npm run db:seed
```

### 5. Running the Application
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to explore the ERP & LMS.

---

## 📂 Project Structure

```
├── prisma/
│   ├── schema.prisma       # 16 relational database models (PostgreSQL)
│   └── seed.ts             # Seed script for users, roles, courses, & data
├── src/
│   ├── app/
│   │   ├── (dashboard)/    # Role-based dashboard interfaces
│   │   ├── api/
│   │   │   ├── ai/chat/    # Gemini AI endpoint (authenticated)
│   │   │   └── auth/       # NextAuth.js route handlers
│   │   ├── auth/signin/    # Custom sign-in page
│   │   ├── globals.css     # Global theme styling
│   │   ├── layout.tsx      # Root application layout & providers
│   │   └── page.tsx        # Landing portal
│   ├── components/
│   │   ├── layout/         # Header, Sidebar, Navigation
│   │   └── ui/             # Reusable UI components (Button, Card, Modal, etc.)
│   ├── context/            # Theme and Auth context state
│   ├── lib/                # Database client, auth config, & AI utilities
│   └── middleware.ts       # Route protection & role-based access control
├── .env.example            # Safe environment template
└── tailwind.config.ts      # Theme configurations
```

---

## 🔐 Demo Accounts (development only)

Demo accounts are part of the seed script but will only be created when `ENABLE_DEV_SEED` is set to `true` in your `.env` file. This prevents accidental demo user creation in production environments.

When enabled, the seed creates the following dev users (password: `demo123`):

| Role | Email | Dashboard |
|---|---|---|
| Student | `student@gmit.edu.in` | `/student/dashboard` |
| Faculty | `faculty@gmit.edu.in` | `/faculty/dashboard` |
| HOD | `hod@gmit.edu.in` | `/hod/dashboard` |
| Admin | `admin@gmit.edu.in` | `/admin/dashboard` |
| Placement Officer | `placement@gmit.edu.in` | `/placement/dashboard` |
| Librarian | `librarian@gmit.edu.in` | `/librarian/dashboard` |

---


