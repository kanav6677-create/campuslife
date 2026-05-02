# Campus Opportunities Engine

Campus Opportunities Engine is a production-grade full-stack platform to help college students in India discover internships, hackathons, competitions, fellowships, and student programs from fragmented sources.

Initial focus:
- Delhi University colleges
- Gurgaon colleges

## Product Highlights
- Email + Google OAuth authentication with onboarding profile
- Opportunity aggregation from public pages and career sites
- AI enrichment (worth-it score, difficulty, time estimate, resume value, summary)
- Search + filtering by domain, deadlines, score, and eligibility
- Bookmark + applied tracking
- Reviews with AI-generated insight summary
- Alerts and daily digest preferences
- Trending + personalized feed
- Admin moderation panel for scraped opportunities

## Monorepo Structure
```txt
.
├── apps
│   ├── api                # Express API (auth, opportunities, admin, alerts)
│   ├── mobile             # React Native (Expo) app
│   └── web                # Next.js + Tailwind dashboard
├── packages
│   └── shared             # Shared contracts/types
├── services
│   ├── ai                 # AI enrichment microservice interface
│   └── scraper            # Puppeteer + cron scraping pipeline
├── docker-compose.yml     # MongoDB + Redis
└── docs
    ├── API.md
    ├── ARCHITECTURE.md
    └── DEPLOYMENT.md
```

## Quick Start
1. Copy environment values:
   - `cp .env.example .env`
2. Start infra:
   - `docker compose up -d`
3. Install dependencies:
   - `pnpm install`
4. Start all apps:
   - `pnpm dev`

## Security and Compliance
- Scrape only public pages that permit automated access.
- Always review robots.txt and platform terms before enabling a source.
- Do not collect or scrape private user data.

## Scaling Notes
- Mongo indexes are configured on high-traffic query dimensions.
- Redis client integration is included for caching hot feed queries.
- Services are modular (`api`, `scraper`, `ai`) and independently deployable.
