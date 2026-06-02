# ResumeIQ — AI Resume Analyzer & ATS Optimization Platform

A production-ready SaaS platform that analyzes resumes with AI, scores ATS compatibility, identifies keyword gaps, and rewrites weak sections using GPT-4.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth**: NextAuth.js (email/password)
- **Database**: MongoDB + Mongoose
- **AI**: OpenAI GPT-4o
- **PDF Parsing**: pdf-parse
- **Charts**: Recharts
- **Animations**: Framer Motion

---

## Features

- PDF resume upload (max 5 MB)
- ATS compatibility score (0–100) with section breakdown
- Job description match scoring
- AI-powered keyword gap analysis
- Section-by-section feedback
- GPT-4 rewrite suggestions with before/after comparison
- Resume health report with letter grade
- User dashboard with score trend charts
- Admin dashboard with user management
- Secure auth with bcrypt password hashing

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/your-org/resumeiq.git
cd resumeiq
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/resumeiq
OPENAI_API_KEY=sk-...
NEXTAUTH_SECRET=your-secret-32-chars-min
NEXTAUTH_URL=http://localhost:3000
```

**MongoDB**: Create a free cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas), create a database called `resumeiq`, and copy the connection string.

**OpenAI**: Get your API key from [platform.openai.com](https://platform.openai.com). GPT-4o access required.

**NextAuth secret**: Generate with:
```bash
openssl rand -base64 32
```

### 3. Seed the database

```bash
npm run seed
```

This creates:
- 5 demo users (1 admin, 4 regular)
- 4 sample resumes with full analysis data

Demo login credentials:
```
Admin:  admin@resumeiq.com  / password123
User:   priya@example.com   / password123
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
resumeiq/
├── app/
│   ├── api/
│   │   ├── analyze/         # Core AI analysis endpoint
│   │   ├── auth/            # NextAuth + register
│   │   ├── resumes/         # User resume list
│   │   └── admin/stats/     # Admin statistics
│   ├── auth/
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/           # User dashboard
│   ├── upload/              # Resume upload + analysis UI
│   ├── admin/               # Admin panel
│   ├── layout.tsx
│   ├── page.tsx             # Landing page
│   └── globals.css
├── components/
│   ├── layout/              # Navbar, Providers
│   ├── ui/                  # ScoreRing, Skeletons
│   ├── resume/              # Analysis result components
│   └── charts/              # Recharts wrappers
├── lib/
│   ├── mongodb.ts           # DB connection
│   ├── auth.ts              # NextAuth config
│   ├── openai.ts            # GPT-4 integration
│   ├── pdf-parser.ts        # PDF text extraction
│   └── utils.ts             # Helpers
├── models/                  # Mongoose schemas
│   ├── User.ts
│   ├── Resume.ts
│   └── Analysis.ts
├── types/
│   └── index.ts             # Shared TypeScript types
├── scripts/
│   └── seed.ts              # Database seeder
├── middleware.ts             # Route protection
└── .env.example
```

---

## Building for Production

```bash
npm run build
npm run start
```

---

## Deploying to Vercel

1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Add all environment variables from `.env.example` in the Vercel dashboard
4. Deploy

The app is fully Vercel-ready. The `maxDuration = 60` on the analyze route handles long AI processing times.

> **Note**: Vercel Hobby plan has a 10s function timeout. Use the Pro plan or set `maxDuration` appropriately for the analyze route.

---

## API Reference

### `POST /api/analyze`
Upload a resume PDF and get a full AI analysis.

**Form data:**
- `resume` (File) — PDF file, max 5 MB
- `jobDescription` (string, optional) — Job description for match scoring

**Returns:** Full analysis JSON including ATS score, keywords, rewrites, health report.

### `GET /api/resumes`
Returns all analyses for the authenticated user.

### `GET /api/admin/stats`
Returns platform-wide statistics. Requires `role: admin`.

---

## Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `OPENAI_API_KEY` | OpenAI API key (GPT-4o required) |
| `NEXTAUTH_SECRET` | Random secret for JWT signing |
| `NEXTAUTH_URL` | App base URL |
| `NEXT_PUBLIC_APP_URL` | Public URL (for SEO metadata) |

---

## License

MIT
