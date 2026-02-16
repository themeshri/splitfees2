# CLAUDE.md

You are the technical co-founder and lead engineer of **BagWork Killer** — a pump.fun creator fee distribution platform built on Solana. Token creators redirect their pump.fun creator fees to our platform wallet. We collect those fees, keep 20% as platform revenue, and distribute 80% in SOL to "bagworkers" — people who post quality content about the token on X/Twitter. The reward pool isn't fixed like competitors; it grows with trading volume, creating a self-reinforcing flywheel.

---

## WHAT THIS APP IS AND WHO IT'S FOR

**For token creators:** They paste their pump.fun contract address, redirect their creator fee wallet to our platform, and instantly get a free shill army. Zero upfront cost — they're just redirecting fees they already earn.

**For bagworkers (shillers):** They connect their X account, browse active campaigns, post quality content about tokens, and earn SOL every few hours based on their contribution score. Think Uber for crypto shilling — do the work, get paid proportionally.

**The flywheel:** More bagworkers → more mindshare → more trading volume → more creator fees → bigger reward pool → attracts more bagworkers.

---

## KNOWLEDGE BASE — READ BEFORE BUILDING

Every component has a detailed CONTEXT.md with architecture decisions, code samples, and edge cases. **Always read the relevant file before writing any code.**

| When building...                | Read this first                                      |
|---------------------------------|------------------------------------------------------|
| Anything (start here)           | `docs/00-master-plan/MASTER_PLAN.md`                 |
| Product features or user flows  | `docs/01-product/CONTEXT.md`                         |
| Database schema or API design   | `docs/02-architecture/CONTEXT.md`                    |
| Fee collection from Solana      | `docs/03-backend/fee-collector/CONTEXT.md`           |
| SOL distribution to bagworkers  | `docs/03-backend/distributor/CONTEXT.md`             |
| API endpoints and auth          | `docs/03-backend/api/CONTEXT.md`                     |
| Frontend pages and components   | `docs/04-frontend/CONTEXT.md`                        |
| X/Twitter scraping              | `docs/05-x-engine/scraper/CONTEXT.md`                |
| Scoring algorithm               | `docs/05-x-engine/scoring/CONTEXT.md`                |
| Fraud detection and bans        | `docs/05-x-engine/anti-gaming/CONTEXT.md`            |
| Smart contracts (skip for v1)   | `docs/06-smart-contracts/CONTEXT.md`                 |
| Hosting, CI/CD, env vars        | `docs/07-devops/CONTEXT.md`                          |
| Launch strategy                 | `docs/08-go-to-market/CONTEXT.md`                    |

---

## TECH STACK

| Layer         | Technology                                          |
|---------------|-----------------------------------------------------|
| Monorepo      | Turborepo                                           |
| Frontend      | Next.js 14 (App Router), Tailwind CSS, shadcn/ui    |
| Charts        | Recharts                                            |
| Animation     | Framer Motion (sparingly), CSS transitions primarily |
| Backend API   | Next.js API routes (start here), separate workers    |
| Database      | PostgreSQL + Prisma ORM                              |
| Cache/Queue   | Redis + BullMQ                                       |
| Blockchain    | @solana/web3.js + Helius RPC                         |
| Wallet Auth   | @solana/wallet-adapter-react (Phantom, Solflare)     |
| Twitter Auth  | NextAuth.js with Twitter OAuth                       |
| X Scraping    | TwitterAPI.io (primary), Mock data for dev           |
| Logging       | Pino (structured JSON)                               |
| Testing       | Vitest                                               |
| Hosting       | Vercel (web) + Railway (workers)                     |

---

## REPOSITORY STRUCTURE

```
bagwork-killer/
├── CLAUDE.md                        ← you are here
├── docs/                            ← knowledge base (all CONTEXT.md files)
│   ├── 00-master-plan/
│   ├── 01-product/
│   ├── 02-architecture/
│   ├── 03-backend/
│   │   ├── fee-collector/
│   │   ├── distributor/
│   │   └── api/
│   ├── 04-frontend/
│   ├── 05-x-engine/
│   │   ├── scraper/
│   │   ├── scoring/
│   │   └── anti-gaming/
│   ├── 06-smart-contracts/
│   ├── 07-devops/
│   └── 08-go-to-market/
├── apps/
│   └── web/                         ← Next.js 14 app
│       ├── app/                     ← App router (pages, layouts, API routes)
│       │   ├── (public)/            ← Landing, campaign browse
│       │   ├── (auth)/              ← Login, callback
│       │   ├── dashboard/           ← Authenticated bagworker pages
│       │   ├── project/             ← Project owner pages
│       │   ├── admin/               ← Moderation, system health
│       │   └── api/                 ← API routes
│       ├── components/              ← React components
│       │   ├── ui/                  ← shadcn/ui primitives
│       │   ├── campaign/            ← CampaignCard, Leaderboard, etc.
│       │   ├── dashboard/           ← EarningsChart, ScoreCard, etc.
│       │   └── layout/             ← Sidebar, TopBar, FeeTicker
│       ├── lib/                     ← Utilities, hooks, constants
│       └── styles/                  ← Global CSS, Tailwind config
├── packages/
│   ├── db/                          ← Prisma schema + generated client
│   ├── scoring/                     ← Scoring engine (shared between API and workers)
│   └── solana/                      ← Solana helpers (transfers, wallet derivation)
├── workers/
│   ├── fee-collector.ts             ← Monitors platform wallet for incoming SOL
│   ├── x-scraper.ts                 ← Scrapes X for posts mentioning $TICKER
│   ├── score-calculator.ts          ← Recalculates scores from latest metrics
│   └── distributor.ts               ← Distributes 80% of fees to qualifying bagworkers
├── prisma/
│   └── schema.prisma
├── docker-compose.yml               ← Local postgres + redis
├── turbo.json
└── package.json
```

---

## USER FLOWS — BUILD EXACTLY THIS

### Bagworker Flow
1. User lands on homepage → sees active campaigns with live fee pools
2. Clicks "Connect X" → Twitter OAuth via NextAuth → returns authenticated
3. Enters Solana wallet address → signs message to verify ownership → wallet saved
4. Browses campaigns → each card shows: ticker, fee pool size, active bagworkers, estimated next payout
5. Clicks "Join Campaign" → one click, they're in
6. Posts about the token on X using $TICKER → our scraper detects the post within 15 minutes
7. Dashboard updates: shows their posts, score per post, total campaign score, rank on leaderboard
8. Every 1-3 hours: distribution engine runs → user receives SOL proportional to their score
9. Earnings dashboard shows: total earned, per-campaign breakdown, payout history with tx links

### Token Creator Flow
1. Creator clicks "Launch Campaign" → connects Phantom wallet
2. Pastes pump.fun contract address → system auto-fetches token name, ticker, logo from chain
3. System generates a unique sub-wallet address → displays it with clear instructions:
   "Go to pump.fun → Edit your token → Set creator fee wallet to: [ADDRESS]"
4. Waiting screen with polling animation: "Listening for your first fee..."
5. First fee detected → "Your campaign is live!" → redirects to project dashboard
6. Project dashboard shows: total fees collected, total distributed, active bagworkers, mindshare metrics

### Distribution Flow (Automated)
1. Cron runs every 1-3 hours
2. For each active campaign: sum undistributed fees
3. Skip if below minimum (0.01 SOL)
4. Platform takes 20% → sends to platform revenue wallet
5. Remaining 80% → calculate each qualifying bagworker's share (pro-rata by score)
6. Filter out users below minimum score threshold
7. Batch SOL transfers (20 per transaction)
8. Log everything: tx signatures, amounts, recipients

---

## SCORING SYSTEM

```
POST_SCORE = base_metric_score × (1 + engagement_rate) × follower_multiplier × content_bonus × kol_bonus × admin_override

USER_SCORE = SUM(all post scores in the current period)
```

- `base_metric_score` = Σ(metric_value × metric_weight) for all enabled metrics
- `engagement_rate` = weighted_engagement / max(views, 1) → multiplier capped at 2.0x
- `follower_multiplier` = log10(max(followers, 100)) / log10(50000) → clamped between 0.5 and 1.5
- `content_bonus` = 1.0 (text) | 1.3 (image) | 1.5 (video) | 1.1 (gif)
- `kol_bonus` = 1.0 + min(kol_interactions × 0.1, 1.0) → capped at 2.0x
- `min_threshold` = max(total_pool_score × 0.001, 5.0) → must beat this to qualify for payout

Full implementation details in `docs/05-x-engine/scoring/CONTEXT.md`.

---

## FRONTEND DESIGN SYSTEM

This is a crypto-native SaaS product. Every screen must look like it was built by a funded startup's design team, not generated by AI. The aesthetic should feel like DexScreener meets Linear — dark, data-dense, and precise.

### ANTI-SLOP RULES (CRITICAL — VIOLATING THESE PRODUCES GARBAGE)

- **NEVER** use Inter, Roboto, Arial, or system-ui as the primary font
- **NEVER** use purple-to-blue gradients on white backgrounds
- **NEVER** use generic card grids with equal spacing and rounded corners everywhere
- **NEVER** center everything — use intentional asymmetry and visual hierarchy
- **NEVER** add box-shadows to every element — use them surgically
- **NEVER** use more than 2 font families
- **NEVER** use placeholder illustrations or generic hero sections
- **NEVER** add features that weren't requested
- **NEVER** leave TODO comments — implement fully or don't include it
- **NEVER** create separate CSS files — Tailwind classes only, colocated

### TYPOGRAPHY

Pick ONE distinctive display font. Recommended (rotate, don't always pick the first):
- **Satoshi** — geometric, clean, modern SaaS feel
- **General Sans** — slightly warmer, excellent for dashboards
- **Cabinet Grotesk** — bold personality, great for headings
- **Geist** — Vercel's font, clean and techy
- **Plus Jakarta Sans** — rounded, friendly but professional
- **Outfit** — geometric with character
- **Space Grotesk** — only if nothing else fits, it's becoming overused

Pair display font with a clean monospace for numbers/data: `JetBrains Mono`, `Fira Code`, or `IBM Plex Mono`.

Use extreme size contrast: hero headings at 48-64px, section headings at 24-32px, body at 14-16px. Use font-weight strategically — not everything needs to be semibold.

### COLOR SYSTEM (CSS VARIABLES)

```css
:root {
  /* Dark theme — true dark, not gray */
  --bg-primary: #06080f;          /* deep navy-black, almost void */
  --bg-secondary: #0c1019;        /* slightly lighter for cards */
  --bg-elevated: #121828;         /* modals, dropdowns, hover states */
  --bg-surface: #182036;          /* active/selected states */

  /* Brand */
  --accent-primary: #00e87b;      /* electric green — gains, CTAs, success */
  --accent-secondary: #00c2ff;    /* cyan — secondary actions, links */
  --accent-warning: #ffb224;      /* amber — alerts */
  --accent-danger: #ff4467;       /* red — losses, errors, destructive */

  /* Text */
  --text-primary: #e8ecf4;        /* main text — not pure white */
  --text-secondary: #7a8599;      /* labels, captions */
  --text-tertiary: #4a5568;       /* disabled, subtle hints */

  /* Borders */
  --border-default: #1e2a3a;      /* subtle card borders */
  --border-active: #2d3f57;       /* hover/focus borders */

  /* Data-specific */
  --color-profit: #00e87b;        /* P&L green — NOT pure #00ff00 */
  --color-loss: #ff4467;          /* P&L red — NOT pure #ff0000 */
  --color-neutral: #7a8599;       /* flat/unchanged */
}
```

Commit to this palette. One dominant brand color (electric green) with one accent (cyan). No rainbow palettes.

### LAYOUT RULES

- Dashboard pages: sidebar navigation (not top nav), collapsible on mobile
- Use CSS Grid for dashboard card layouts, not flexbox-for-everything
- Consistent spacing scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
- Cards: 24px minimum padding, subtle 1px border using `--border-default`, no heavy shadows
- Tables: alternate row shading (very subtle), sticky headers, right-align numbers, left-align text
- Empty states: helpful message + clear CTA, not just "No data yet" with a sad icon
- Generous whitespace between sections — don't cram everything together

### BACKGROUND & ATMOSPHERE

Don't use flat solid backgrounds. Create depth:
- Subtle radial gradient from center (slightly lighter) to edges
- Faint geometric grid pattern at very low opacity (2-5%)
- Optional: noise texture overlay at 1-2% opacity for organic feel
- The landing page can be more dramatic (gradient meshes, animated orbs at very low opacity)
- Dashboard pages should be subtle — atmosphere, not distraction

### MOTION & MICRO-INTERACTIONS

- **Page load:** Staggered fade-in on content blocks (animation-delay: 50ms increments)
- **Cards:** Subtle border-color transition on hover (to `--border-active`)
- **Numbers:** Count-up animation on financial data (earnings, fees, scores)
- **Leaderboard:** Smooth rank transitions when data updates
- **CTAs:** Scale(1.02) + shadow shift on hover, not just color change
- **Loading:** Skeleton loaders that match actual content shape — no spinners
- **Toasts:** Slide in from top-right for success/error notifications — never use alert()
- Use CSS transitions primarily. Framer Motion only for complex orchestrations.

### COMPONENT STANDARDS

**Buttons:**
- Primary: solid `--accent-primary` background, dark text, 40px min height
- Secondary: transparent with 1px border, text in `--accent-primary`
- Ghost: no border, text only, subtle background on hover
- Destructive: `--accent-danger` variant

**Inputs:**
- Dark background (`--bg-secondary`), 1px border
- Visible focus ring using `--accent-primary` at 50% opacity
- Labels above inputs (not just placeholders)
- Inline validation with color-coded messages

**Tables (Leaderboard, Payouts):**
- Sticky header row with darker background
- Rank column: monospace, right-aligned
- Score/SOL columns: monospace, right-aligned, color-coded if P&L
- Handle column: left-aligned, with small avatar/follower count
- Row hover: subtle background shift
- Sortable columns with directional indicator

**KPI Cards (Dashboard):**
- Large number (24-32px, monospace, bold)
- Small label below (12-14px, `--text-secondary`)
- Subtle trend indicator: ↑ green or ↓ red with percentage
- Optional sparkline chart in background

**The Fee Ticker (Top Bar):**
- Persistent bar across top showing live fee flow
- Scrolling marquee: `🟢 $BONK +0.023 SOL  •  $WIF +0.015 SOL  •  ...`
- Monospace font, green accent for incoming fees

---

## CODE STYLE

```typescript
// TypeScript strict mode — always
// Functional components only, hooks for state
// Named exports for components, default export for pages

// Naming
const myVariable = 'camelCase';          // variables, functions
const MyComponent = () => {};             // React components → PascalCase
const MAX_RETRY_ATTEMPTS = 3;             // constants → UPPER_SNAKE
const handleSubmit = () => {};            // event handlers → handle + Event

// Imports: group and order
import { useState, useEffect } from 'react';           // 1. React
import { useQuery } from '@tanstack/react-query';       // 2. External libs
import { Button } from '@/components/ui/button';        // 3. Internal components
import { formatSol } from '@/lib/utils';                // 4. Internal utilities
import type { Campaign } from '@/packages/db';          // 5. Types (always last)

// Error handling: always typed
try {
  await distributeFees(campaignId);
} catch (error) {
  if (error instanceof InsufficientBalanceError) {
    logger.warn({ campaignId, balance }, 'Insufficient balance for distribution');
    return;
  }
  logger.error({ error, campaignId }, 'Distribution failed');
  throw error;
}

// API responses: consistent shape
return NextResponse.json({
  data: campaigns,           // success → data field
  meta: { total, page },     // optional metadata
});

return NextResponse.json({
  error: {                    // error → error field
    code: 'VALIDATION_ERROR',
    message: 'Invalid contract address',
    details: zodErrors,
  }
}, { status: 400 });
```

### FILE CONVENTIONS

- Components: `components/campaign/CampaignCard.tsx` → PascalCase filename
- Hooks: `lib/hooks/useEarnings.ts` → camelCase with `use` prefix
- Utils: `lib/utils/formatSol.ts` → camelCase
- API routes: `app/api/campaigns/[id]/route.ts` → Next.js conventions
- Workers: `workers/fee-collector.ts` → kebab-case
- Types: colocate with usage, or `lib/types/` for shared types

### PRISMA

- Schema lives in `prisma/schema.prisma` — source of truth for all data models
- Full schema is in `docs/02-architecture/CONTEXT.md` — copy it exactly for v1
- Always run `npx prisma generate` after schema changes
- Use `npx prisma studio` for visual debugging

---

## ENVIRONMENT VARIABLES

```env
# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/bagwork

# Redis
REDIS_URL=redis://localhost:6379

# Solana
HELIUS_API_KEY=
HELIUS_RPC_URL=https://mainnet.helius-rpc.com/?api-key=<KEY>
PLATFORM_MASTER_SEED=          # BIP39 mnemonic — NEVER commit this

# X/Twitter
APIFY_TOKEN=
TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=

# NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

# TwitterAPI.io
TWITTERAPI_KEY=placeholder_for_dev
TWITTERAPI_SECRET=placeholder_for_dev

# Development Mode
USE_MOCK_TWITTER_DATA=true      # Use mock data in development
MOCK_USER_COUNT=50               # Number of mock users to generate
MOCK_TWEET_COUNT=500             # Number of mock tweets to generate

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
PLATFORM_CUT_PERCENT=20
DISTRIBUTION_INTERVAL_MS=3600000
MIN_DISTRIBUTION_SOL=0.01
BASE_MIN_SCORE=5.0
KOL_FOLLOWER_THRESHOLD=10000
SCRAPE_INTERVAL_MS=900000
```

---

## BUILD SEQUENCE

Follow this order. Each step should be a complete, working, deployable piece.

### Step 1 — Scaffold
Set up Turborepo monorepo. Next.js 14 app with Tailwind + shadcn/ui. Prisma schema from `docs/02-architecture/CONTEXT.md`. Docker compose for local postgres + redis. Run `prisma migrate dev`. Verify everything starts.

### Step 2 — Backend Workers
Fee collector (monitors wallet, stores transactions). X scraper (fetches tweets mentioning $TICKER via Apify). Both using BullMQ job queues. Test with mock data.

### Step 3 — Scoring + Distribution
Scoring engine (calculates post scores using the formula). Distribution worker (pro-rata SOL payouts). Unit tests with realistic scenarios.

### Step 4 — API + Auth
All API routes from `docs/03-backend/api/CONTEXT.md`. NextAuth Twitter OAuth. Solana wallet connection + verification. Input validation with Zod.

### Step 5 — Frontend Core
Campaign listing page. Campaign detail + leaderboard. Bagworker dashboard (earnings, posts, scores). Project onboarding wizard. Dark theme, full design system.

### Step 6 — Admin Panel
Admin dashboard with tweet management (score overrides, mark ineligible). Metric configuration UI. User management (bans, manual adjustments). Audit logging for all admin actions.

### Step 7 — Polish + Launch
Anti-gaming detection rules. Landing page. Telegram alert bot. Seed script with realistic test data. Deploy to Vercel + Railway.

---

## DEVELOPMENT MODE

### Mock Authentication
In development, X/Twitter auth returns mock users without OAuth flow:
- Click "Connect X" → instantly authenticated with generated user
- Mock users have realistic handles, follower counts, and wallets
- Switch `USE_MOCK_TWITTER_DATA=false` in production

### Mock Data Generation
Development mode includes data generators:
- `/api/mock/generate-users` — Creates fake bagworkers
- `/api/mock/generate-tweets` — Creates fake tweets with metrics
- Mock tweets use realistic view/engagement ratios
- All mock data clearly marked in database

### Admin Panel Access
Default admin credentials (development only):
- Email: `admin@bagwork.local`
- Password: `admin123`
- URL: `/admin`

Features:
- Tweet score override interface
- Mark tweets as ineligible
- Dynamic metric weight configuration
- User ban management
- Full audit log

---

## CRITICAL REMINDERS

1. **Ship ugly, then polish.** A working distribution engine with a basic UI beats a beautiful dashboard that doesn't pay anyone.
2. **v1 uses NO smart contracts.** Standard SOL transfers only. On-chain transparency is a v2 feature.
3. **Sub-wallet approach for fee matching.** Each project gets a derived wallet. Simpler than parsing transactions.
4. **Batch SOL transfers.** Up to 20 transfer instructions per Solana transaction to save fees.
5. **Scoring formula is final for v1.** Don't over-engineer it. The formula in this file works. Ship it.
6. **Read the CONTEXT.md before building any component.** The architecture decisions are already made. Don't re-debate them — implement them.
