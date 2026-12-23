# 🩸 RedPulse — Blood Donation Platform

**Every Drop Matters. Save Lives Together.**

RedPulse is a full-stack blood donation platform that connects voluntary blood donors with people who need blood across Bangladesh. It makes finding donors, managing donation requests, and supporting blood donation initiatives easier.

## 🌐 Live Links

- **Frontend:** https://red-pulse-tau.vercel.app/
- **Backend API:** https://red-pulse-server-opal.vercel.app/

## 📂 Repositories

- **Frontend:** https://github.com/rifaa-tamanna/red-pulse
- **Backend:** https://github.com/rifaa-tamanna/red-pulse-server

## ✨ Key Features

- Search blood donors by blood group, district, and upazila.
- Create, view, and manage blood donation requests.
- Donors can respond to donation requests.
- Track donation request status: Pending, In Progress, Done, and Canceled.
- Role-based dashboards for Donors, Volunteers, and Administrators.
- User profile management and avatar upload.
- Admin dashboard with user and donation request management.
- Funding and payment functionality.
- Responsive design for desktop, tablet, and mobile.
- Dark and Light theme support.
- About, Contact, and FAQ pages.

## 🛠️ Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Better Auth
- TanStack Query
- Framer Motion
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB Native Driver
- Better Auth
- Zod

### Services
- MongoDB Atlas
- ImageBB
- SSLCommerz
- Vercel

## 👥 User Roles

| Role | Responsibilities |
|---|---|
| Donor | Search donors, respond to donation requests, manage personal requests and profile |
| Volunteer | Manage donation requests and monitor platform activities |
| Admin | Manage users, roles, donation requests, and dashboard statistics |

## 🚀 Run Locally

### 1. Clone the frontend

```bash
git clone https://github.com/rifaa-tamanna/red-pulse.git
cd red-pulse
npm install
```

### 2. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Add other required environment variables for the integrations you use.

### 3. Start the frontend

```bash
npm run dev
```

Open http://localhost:3000

### 4. Clone and run the backend

```bash
git clone https://github.com/rifaa-tamanna/red-pulse-server.git
cd red-pulse-server
npm install
npm run dev
```

Configure the backend `.env` file with your own MongoDB and service credentials before running it.

---

**RedPulse — Connecting Donors, Saving Lives. ❤️**
