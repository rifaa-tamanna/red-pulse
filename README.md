# RedPulse – Blood Donation Application

**Every Drop Matters.** RedPulse is a full-stack blood donation platform built with Next.js (App Router), TypeScript, Tailwind CSS, Better Auth, TanStack Query, Framer Motion, Recharts, SSLCommerz, and Google Gemini AI.

## Live URLs
- **Live Client URL:** https://red-pulse-tau.vercel.app
- **Backend API URL:** https://red-pulse-server-opal.vercel.app
- **Client GitHub:** https://github.com/rifaa-tamanna/red-pulse
- **Server GitHub:** https://github.com/rifaa-tamanna/red-pulse-server

## Purpose
RedPulse connects voluntary blood donors with patients and hospitals across all 64 districts of Bangladesh, offering role-based dashboards (`admin`, `donor`, `volunteer`), real-time donation request workflows, community funding via SSLCommerz, and an AI-powered blood donation assistant.

## Key Features
- **Public Home:** Hero banner with background video & quick donor search, How It Works, Blood Donation Process, Contact Us form (persisted to MongoDB), and Footer with new X logo.
- **Public Donation Requests (`/donation-requests`):** Paginated, filterable list of pending donation requests.
- **Search Donors (`/search`) + PDF Export:** Blood group, district, and upazila search (hidden by default until searched) with client-side PDF export (`jspdf` + `jspdf-autotable`).
- **Private Details (`/donation-requests/[id]`):** Complete request info and Donate modal (`pending` → `inprogress`).
- **Funding (`/funding`):** SSLCommerz payment initiation and tabular ledger of all successful contributions.
- **Role-Based Dashboards (`/dashboard`):**
  - **Donor:** Welcome overview, max 3 recent requests (hidden if none), My Donation Requests (filter + pagination), Create/Edit/Delete requests, and Profile editing (email locked).
  - **Admin:** Statistics cards (Total Donors, Total Funding, Total Requests), Daily/Weekly/Monthly Recharts trends, All Users management (Block/Unblock, Make Volunteer, Make Admin), and full request management.
  - **Volunteer:** Dashboard overview with Total Funding & charts, plus All Blood Requests (filter + status update only).
- **AI Blood Donation Chatbot:** Floating Gemini-powered assistant for eligibility, preparation, process, and aftercare guidance with medical advice disclaimers.
- **Dark & Light Theme:** Persistent theme toggle via `next-themes`.

## NPM Packages Used
- `next`, `react`, `react-dom`, `typescript`
- `tailwindcss`, `tw-animate-css`, `class-variance-authority`, `shadcn`, `@base-ui/react`
- `better-auth`, `@better-auth/mongo-adapter`, `mongodb`
- `@tanstack/react-query`, `next-themes`, `framer-motion`, `sonner`
- `lucide-react`, `react-icons`, `recharts`, `jspdf`, `jspdf-autotable`

## Scripts
```bash
npm install
npm run dev   # Start development server
npm run lint  # Run ESLint
npm run build # Build production bundle
npm start     # Start production server
```
