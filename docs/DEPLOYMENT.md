# Deployment Guide

## 1) Infrastructure
- MongoDB (managed Atlas recommended)
- Redis (managed instance recommended)
- Optional queue broker for async AI/scraping workloads

## 2) Environment Variables
Populate `.env` (based on `.env.example`) in each runtime:
- API secrets (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`)
- DB and Redis connection strings
- OAuth credentials
- OpenAI API key

## 3) Build and Run
```bash
pnpm install
pnpm build
```

Deploy components independently:
- `apps/api` on a Node host (Render, Railway, Fly, ECS, etc.)
- `apps/web` on Vercel/Netlify
- `services/scraper` as worker/cron container
- `services/ai` as autoscalable stateless service

## 4) Suggested Production Setup
- API behind reverse proxy (Nginx/Cloud Load Balancer)
- HTTPS only
- Horizontal autoscaling for API and AI service
- Dedicated cron runner for scraper every 4 hours
- Centralized logs + alerts (Datadog, Grafana, Sentry)

## 5) Data and Caching
- Use Mongo compound indexes already defined in schemas
- Cache feed/search responses in Redis for 1-5 minutes
- Add TTL and invalidation strategy after ingestion

## 6) Hardening Checklist
- Enforce strict CORS allowlist
- Rotate JWT + OAuth secrets
- Add request logging + anomaly monitoring
- Add abuse prevention for auth and review endpoints
- Verify robots.txt / platform policy per scraper source
