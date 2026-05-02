# API Reference (v1)

Base URL: `/api/v1`

## Health
- `GET /health`

## Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/onboarding` (auth required)
- `GET /auth/google`
- `GET /auth/google/callback`

## Opportunities
- `GET /opportunities` (filters: `q`, `domain`, `deadline`, `minScore`, `college`, `minPrize`)
- `GET /opportunities/trending` (auth required)
- `GET /opportunities/recommended` (auth required)
- `POST /opportunities/:id/bookmark` (auth required)
- `POST /opportunities/:id/apply` (auth required)
- `POST /opportunities/:id/reviews` (auth required)
- `GET /opportunities/:id/reviews/insight`
- `GET /opportunities/me/bookmarks` (auth required)
- `POST /opportunities/ingest` (scraper ingestion)

## Competitions
- `GET /competitions` (same filters as opportunities, scoped to competition + hackathon)

## Alerts
- `PUT /alerts/preferences` (auth required)
- `GET /alerts/digest/preview` (auth required)

## Admin
- `GET /admin/opportunities/pending` (admin required)
- `PATCH /admin/opportunities/:id/approve` (admin required)
- `PATCH /admin/opportunities/:id` (admin required)
- `POST /admin/opportunities/cleanup` (admin required, normalizes + removes duplicates)
