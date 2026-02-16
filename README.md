# BagWork Killer

A pump.fun creator fee distribution platform built on Solana.

## Overview

Token creators redirect their pump.fun creator fees to our platform wallet. We collect those fees, keep 20% as platform revenue, and distribute 80% in SOL to "bagworkers" — people who post quality content about the token on X/Twitter.

## Development Setup

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm

### Quick Start

1. **Install PostgreSQL** (if not already installed)
   ```bash
   # macOS
   brew install postgresql
   brew services start postgresql
   
   # Ubuntu/Debian
   sudo apt install postgresql
   sudo systemctl start postgresql
   
   # Windows
   # Download from https://www.postgresql.org/download/windows/
   ```

2. **Run the setup script**
   ```bash
   ./setup.sh
   ```
   
   This will:
   - Create the database
   - Install dependencies
   - Set up the schema
   - Configure environment variables

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at http://localhost:3000

### Manual Setup (if setup.sh doesn't work)

```bash
# Create database
createdb bagwork

# Install dependencies
npm install

# Copy and configure .env
cp .env.example .env
# Edit .env and update DATABASE_URL with your username

# Set up database
npm run db:generate
npm run db:push

# Start dev server
npm run dev
```

## Development Mode Features

### Mock Authentication
- X/Twitter auth returns mock users without OAuth flow in development
- Click "Connect X" for instant authentication with generated user
- Set `USE_MOCK_TWITTER_DATA=false` in production

### Mock Data Generation
- `/api/mock/generate-users` — Creates fake bagworkers
- `/api/mock/generate-tweets` — Creates fake tweets with metrics
- All mock data is clearly marked in the database

### Admin Panel
Default credentials (development only):
- Email: `admin@bagwork.local`
- Password: `admin123`
- URL: `/admin`

## Project Structure

```
bagwork-killer/
├── apps/
│   └── web/                    # Next.js 14 app
├── packages/
│   ├── db/                     # Prisma schema + client
│   ├── scoring/                # Scoring engine
│   └── solana/                 # Solana helpers
├── workers/                    # Background workers
│   ├── fee-collector.ts
│   ├── x-scraper.ts
│   └── distributor.ts
└── docker-compose.yml          # Local postgres + redis
```

## Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API routes, Prisma ORM
- **Database**: PostgreSQL
- **Cache/Queue**: Redis + BullMQ
- **Blockchain**: Solana (devnet for development)
- **X Scraping**: TwitterAPI.io (mock data in dev)

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run db:studio` — Open Prisma Studio
- `npm run db:migrate` — Run database migrations
- `npm run test` — Run tests

## Environment Variables

See `.env.example` for all required environment variables.

## License

Private - All rights reserved