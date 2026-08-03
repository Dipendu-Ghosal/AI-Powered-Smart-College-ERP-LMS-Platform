# 🎓 AI-Powered Smart College ERP + Learning Management System (LMS)

A modern, full-stack Next.js & TypeScript campus management and AI-integrated learning platform designed for higher education institutions.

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
- **Database & Backend**: Prisma ORM with relational SQLite schema and database seeding.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **ORM & Database**: [Prisma](https://www.prisma.io/) + SQLite
- **AI Integration**: [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai) (Google Gemini Pro / Flash)
- **Icons & UI Utilities**: [Lucide React](https://lucide.dev/), [clsx](https://github.com/lukeed/clsx), [tailwind-merge](https://github.com/dcastil/tailwind-merge), [framer-motion](https://www.framer.com/motion/)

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
Update your `.env` file with your Gemini API key:
```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="your_google_gemini_api_key_here"
NEXTAUTH_SECRET="your-nextauth-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Database Setup & Seeding
Push the database schema and seed initial demo data:
```bash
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
│   ├── schema.prisma       # Relational database models
│   └── seed.ts             # Seed script for users, roles, courses, & data
├── src/
│   ├── app/
│   │   ├── (dashboard)/    # Role-based dashboard interfaces
│   │   ├── api/ai/         # Gemini AI endpoints
│   │   ├── globals.css     # Global theme styling
│   │   ├── layout.tsx      # Root application layout & providers
│   │   └── page.tsx        # Landing / Authentication portal
│   ├── components/
│   │   ├── layout/         # Header, Sidebar, Navigation
│   │   └── ui/             # Reusable UI components
│   ├── context/            # Theme and Auth context state
│   └── lib/                # Database client & AI utilities
├── .env.example            # Safe environment template
└── tailwind.config.ts      # Theme configurations
```

---

## 🔒 Security

Sensitive credentials, API keys, database binaries, and environment variables are strictly ignored via `.gitignore` and must never be committed to source control.
