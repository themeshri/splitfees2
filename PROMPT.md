# BagWork Killer - Complete User Flow & Content Guide

## Product Overview
BagWork Killer is a pump.fun fee distribution platform on Solana where token creators redirect their creator fees to "bagworkers" - people who post quality content about tokens on X/Twitter. The platform takes a 20% cut and distributes 80% to content creators based on their performance scores.

## Core Value Propositions

### For Token Creators
- **Zero upfront cost** - Simply redirect existing pump.fun creator fees to our platform wallet
- **Instant shill army** - Get immediate access to motivated content creators
- **Performance-based distribution** - Fees go to creators who generate real engagement
- **Self-reinforcing flywheel** - More volume → more fees → bigger rewards → more bagworkers → more volume

### For Bagworkers (Content Creators)
- **Earn SOL for posting** - Get paid in SOL every 1-3 hours based on performance
- **No investment required** - Just post quality content about tokens
- **Transparent scoring** - See exactly how your posts are scored
- **Multiple campaigns** - Work on multiple tokens simultaneously
- **Fair distribution** - Rewards based on actual engagement metrics

## Complete User Flows

### 1. Landing Page (Unauthenticated)
```
User arrives at homepage → Sees:
- Hero Section:
  - Headline: "BagWork Killer"
  - Tagline: "Get paid to shill. Token creators redirect fees, bagworkers earn SOL."
  - Two CTAs:
    - "Connect X Account" (primary, green glow effect)
    - "Launch Campaign" (secondary, outlined)
- Live Fee Ticker:
  - Scrolling marquee showing recent payouts
  - Format: "🟢 $BONK +0.023 SOL • $WIF +0.015 SOL • $PEPE +0.041 SOL"
- Active Campaigns Grid:
  - Cards showing: Token name, ticker, fee pool size, active bagworkers
  - "Join Campaign" CTA on each card (requires auth)
```

### 2. Bagworker Authentication Flow
```
User clicks "Connect X Account" →
  → Redirected to mock auth (dev) / Twitter OAuth (prod)
  → Returns authenticated with session cookie
  → Prompted to enter Solana wallet address:
    - Modal: "Add Your Solana Wallet"
    - Input field for wallet address
    - Info text: "Enter your Solana wallet to receive SOL payouts"
  → Wallet saved to profile
  → Redirected to authenticated homepage
```

### 3. Authenticated Bagworker Dashboard
```
Authenticated user sees:
- Top Navigation Bar:
  - Logo: "BagWork Killer"
  - User info: @handle (follower count)
  - Wallet: First 4...last 4 characters
  - Sign Out button
- Fee Ticker (persistent across all pages)
- Active Campaigns Section:
  - Enhanced campaign cards with:
    - Token logo placeholder
    - Token name & ticker
    - Current fee pool (e.g., "0.234 SOL")
    - Active bagworkers count
    - "Your rank: #12" (if participating)
    - Next payout timer: "~2 hours"
    - Actions: "Join Campaign" or "View Dashboard"
    - "Leaderboard" link
- My Performance Section (if participating):
  - Total earned: X.XXX SOL
  - Active campaigns: X
  - Total posts: XX
  - Average score: XXX
```

### 4. Campaign Joining Flow
```
User clicks "Join Campaign" →
  → One-click join (no forms or requirements)
  → Success toast: "You've joined the $TICKER campaign!"
  → Card updates to show:
    - "Your rank: Unranked"
    - "Join Campaign" changes to "View Dashboard"
  → User can now post on X to earn
```

### 5. Posting & Earning Flow
```
Bagworker posts on X:
  1. Creates post mentioning $TICKER on X/Twitter
  2. Our scraper detects post within 15 minutes
  3. Post appears in their dashboard with:
     - Post content preview
     - Metrics: views, likes, RTs, replies
     - Individual post score
     - Timestamp
  4. Score contributes to campaign total
  5. Every 1-3 hours: Distribution runs
  6. User receives SOL proportional to their score
  7. Payout notification with transaction link
```

### 6. Campaign Leaderboard Page
```
Route: /campaigns/[id]/leaderboard

Header:
- "BagWork Killer / Leaderboard"
- "Back to Campaigns" button

Stats Bar:
- Total Participants: XX
- Total Score: X,XXX
- Period: Last 24 hours

Leaderboard Table:
| Rank | Bagworker | Posts | Score | Est. Payout |
|------|-----------|-------|-------|-------------|
| #1   | @whale_caller (125K followers) | 12 | 4,523 | 0.045 SOL |
| #2   | @degentrader (89K followers) | 8 | 3,201 | 0.032 SOL |
| #3   | @moonboy (45K followers) | 15 | 2,854 | 0.029 SOL |
...
Current user's row highlighted in green tint
```

### 7. Token Creator Flow
```
Creator clicks "Launch Campaign" →
  → Connects Phantom wallet
  → Campaign Setup Wizard:
    
    Step 1: Token Details
    - Input: pump.fun contract address
    - Auto-fetches: Token name, ticker, logo
    
    Step 2: Fee Redirection
    - Displays unique platform sub-wallet address
    - Instructions: "Go to pump.fun → Edit token → Set creator wallet to: [ADDRESS]"
    - "Copy Address" button
    
    Step 3: Verification
    - Waiting screen: "Listening for your first fee..."
    - Animated pulse effect on wallet icon
    - Once detected: "Campaign is live! ✅"
    
  → Redirected to Project Dashboard
```

### 8. Project Owner Dashboard
```
Route: /project/[id]

Metrics Overview:
- Total Fees Collected: X.XXX SOL
- Total Distributed: X.XXX SOL (80%)
- Platform Revenue: X.XXX SOL (20%)
- Active Bagworkers: XX
- Total Posts: XXX
- Total Reach: X.XM impressions

Charts:
- Fee Collection Over Time (line chart)
- Top Performers (bar chart)
- Engagement Metrics (pie chart)

Recent Activity Feed:
- New bagworker joined
- Distribution completed
- High-performing post detected
```

## Scoring System Display

### Post Score Calculation (Shown in UI)
```
Score Breakdown Card:
Base Score: 1,000 (impressions)
× Engagement Multiplier: 1.5x (15% engagement rate)
× Follower Multiplier: 1.2x (50K followers)
× Content Bonus: 1.3x (has image)
× KOL Bonus: 1.1x (1 KOL interaction)
= Total Score: 2,574
```

### Score Factors Explained (Help Tooltip)
```
How Scoring Works:
• Impressions: Base score from views
• Engagement: Likes, RTs, replies boost score
• Followers: More followers = higher multiplier
• Media: Images/videos score higher
• KOL Interactions: Influencer engagement bonus
• Minimum threshold: Must beat 0.1% of pool
```

## Mock Data Content Examples

### Campaign Cards
```
Token: GIGABONK
Ticker: $BONK
Fee Pool: 0.234 SOL
Bagworkers: 142
Next Payout: ~1 hour

Token: Pepe Unchained
Ticker: $PEPE
Fee Pool: 0.567 SOL
Bagworkers: 89
Next Payout: ~2 hours

Token: Wojak Wisdom
Ticker: $WOJAK
Fee Pool: 0.123 SOL
Bagworkers: 67
Next Payout: ~45 min
```

### Example Posts (Mock Data)
```
@cryptowhale: "Just aped into $BONK - the community is absolutely electric! 
This is giving me early $SHIB vibes 🚀 #Solana"
Views: 45.2K | ❤️ 1.2K | 🔁 234 | Score: 8,450

@degenmaster: "$PEPE holders eating good today! 
Chart looking beautiful, just broke resistance at 0.0024 📈"
Views: 23.1K | ❤️ 567 | 🔁 123 | Score: 4,230

@moonboy2024: "Why $WOJAK will 100x this cycle: [THREAD] 🧵
1/ Strong community...
2/ Unique tokenomics..."
Views: 67.8K | ❤️ 2.3K | 🔁 456 | Score: 12,340
```

### Wallet Addresses (Mock)
```
Platform Master: BKW9x7...4mPz
User Wallets: 
- HkFH7C...YPww
- 3nK9Lm...8xQs
- Aw3B7J...5nRt
```

### Distribution Messages
```
Success Toast: "Distribution complete! You earned 0.023 SOL"
Transaction Link: "View on Solscan →"
```

## Error States & Empty States

### No Campaigns
```
Icon: 🚀
Message: "No active campaigns yet"
Subtext: "Be the first to launch a campaign and get free marketing!"
CTA: "Launch Campaign"
```

### No Posts Yet
```
Icon: 📝
Message: "Start posting to earn"
Subtext: "Mention $TICKER in your posts and we'll track them automatically"
CTA: "View Tips"
```

### Wallet Not Set
```
Banner: "⚠️ Add your wallet to receive payouts"
CTA: "Add Wallet Address"
```

## Loading States

### Campaign Loading
```
Skeleton cards with shimmer effect
Pulsing animation on fee pool numbers
```

### Leaderboard Loading
```
Table with skeleton rows
Animated bars for score visualization
```

### Transaction Processing
```
Spinner with text: "Processing distribution..."
Progress bar showing completion
```

## Success Confirmations

### Campaign Joined
```
Toast: "✅ Successfully joined $TICKER campaign"
Confetti animation on first join
```

### Wallet Added
```
Toast: "✅ Wallet saved successfully"
Subtext: "You'll receive SOL at this address"
```

### Post Detected
```
Toast: "📊 New post detected and scored"
Score preview in toast
```

## Admin Panel Features

### Tweet Management
```
Table View:
- Post content
- Current score
- Override controls
- Mark as ineligible toggle
- Ban user option
```

### Score Overrides
```
Input: New score value
Reason: Dropdown (spam, quality bonus, etc.)
Apply button with confirmation
```

### Campaign Controls
```
- Pause/Resume campaign
- Adjust distribution frequency
- Set minimum score thresholds
- Block specific users
```

## Mobile Responsive Behavior

### Mobile Navigation
```
- Hamburger menu for main nav
- Bottom tab bar for key actions
- Swipeable campaign cards
- Collapsible leaderboard columns
```

### Touch Optimizations
```
- Larger tap targets (44px minimum)
- Swipe to refresh
- Pull-down loading states
- Long press for additional options
```

## Color Coding & Visual Language

### Status Colors
```
Green (#00e87b): Profit, active, success
Red (#ff4467): Loss, inactive, error  
Yellow (#ffb224): Warning, pending
Blue (#00c2ff): Info, links, secondary actions
```

### Visual Hierarchy
```
Primary Actions: Solid green background
Secondary Actions: Outlined buttons
Destructive Actions: Red text/borders
Disabled States: 50% opacity
```

## Notification System

### In-App Notifications
```
- Distribution completed
- New campaign joined by user
- Rank changes in leaderboard
- Score milestones reached
```

### Email Notifications (Future)
```
- Weekly earnings summary
- Campaign performance reports
- Important platform updates
```

This comprehensive prompt covers all user flows, content examples, UI states, and interactions for the BagWork Killer platform. Use this as a reference for implementation, testing, and onboarding new developers to the project.