# Architecture Overview

## Services
- `apps/api`: Core REST API for auth, opportunity lifecycle, personalization, user actions, admin moderation.
- `services/scraper`: Scheduled ingestion layer powered by Puppeteer and cron.
- `services/ai`: Independent enrichment service boundary for horizontal scale.
- `apps/web` and `apps/mobile`: Consumer interfaces.

## Data Flow
1. Scraper sources fetch from legal/public endpoints.
2. Scraper posts normalized payloads to `POST /api/v1/opportunities/ingest`.
3. API enriches with AI insight and stores opportunities in MongoDB.
4. Admin approves entries before broad publishing.
5. Students consume search/recommendation feeds and interact (bookmark, apply, review).

## Core Modules
- Authentication: JWT access/refresh and optional Google OAuth.
- Personalization: User interests + college eligibility + AI score.
- Search: text index + attribute filters + score gating.
- Alerts: preference storage and digest preview generation.

## Production Readiness Practices
- Rate limiting (`express-rate-limit`)
- Input validation (`zod`)
- Centralized error handling
- Schema indexing for query hot paths
- Clear service boundaries for scale and fault isolation
