# Nexora - DevOps Documentation

## 1. Overview

This document outlines the deployment, CI/CD, monitoring, and infrastructure strategy for Nexora.

---

## 2. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Cloudflare                               │
│                    (DNS, CDN, DDoS Protection)                   │
└─────────────────────────────────────────────────────────────────┘
                                │
        ┌───────────────────────┴───────────────────────┐
        │                                               │
        ▼                                               ▼
┌───────────────────┐                       ┌───────────────────┐
│      Vercel       │                       │     Railway       │
│   (Frontend)      │                       │    (Backend)      │
│   Next.js App     │                       │    NestJS API     │
└───────────────────┘                       └───────────────────┘
                                                      │
                    ┌─────────────────────────────────┼─────────────────────────────────┐
                    │                                 │                                 │
                    ▼                                 ▼                                 ▼
          ┌─────────────────┐              ┌─────────────────┐              ┌─────────────────┐
          │  MongoDB Atlas  │              │  Cloudflare R2  │              │      Redis      │
          │   (Database)    │              │    (Storage)    │              │  (Cache/Queue)  │
          └─────────────────┘              └─────────────────┘              └─────────────────┘
```

---

## 3. Hosting Services

### 3.1 Frontend (Vercel)

| Aspect | Configuration |
|--------|---------------|
| **Platform** | Vercel |
| **Framework** | Next.js 14 |
| **Build Command** | `npm run build` |
| **Output Directory** | `.next` |
| **Node Version** | 20.x |
| **Domains** | `nexora.app`, `www.nexora.app` |

**Environment Variables:**
```env
NEXT_PUBLIC_API_URL=https://api.nexora.app
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
NEXT_PUBLIC_GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
```

### 3.2 Backend (Railway)

| Aspect | Configuration |
|--------|---------------|
| **Platform** | Railway |
| **Runtime** | Node.js 20 |
| **Build Command** | `npm run build` |
| **Start Command** | `npm run start:prod` |
| **Health Check** | `/api/health` |
| **Domains** | `api.nexora.app` |

**Environment Variables:**
```env
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb+srv://...
JWT_SECRET=xxx
STRIPE_SECRET_KEY=sk_live_xxx
R2_ACCESS_KEY_ID=xxx
R2_SECRET_ACCESS_KEY=xxx
REDIS_URL=redis://...
```

### 3.3 Database (MongoDB Atlas)

| Aspect | Configuration |
|--------|---------------|
| **Provider** | MongoDB Atlas |
| **Cluster Tier** | M10 (Production) / M0 (Development) |
| **Region** | US East (closest to users) |
| **Backups** | Daily automated backups |
| **Connection** | SRV connection string |

### 3.4 File Storage (Cloudflare R2)

| Aspect | Configuration |
|--------|---------------|
| **Provider** | Cloudflare R2 |
| **Bucket** | `nexora-content` |
| **Access** | S3-compatible API |
| **CDN** | Cloudflare CDN (automatic) |

### 3.5 Caching & Queues (Redis)

| Aspect | Configuration |
|--------|---------------|
| **Provider** | Railway Redis or Upstash |
| **Usage** | Session cache, rate limiting, job queues |
| **Eviction** | LRU policy |

---

## 4. CI/CD Pipeline

### 4.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  # Lint & Type Check
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check

  # Unit & Integration Tests
  test:
    runs-on: ubuntu-latest
    needs: lint
    services:
      mongodb:
        image: mongo:7
        ports:
          - 27017:27017
      redis:
        image: redis:7
        ports:
          - 6379:6379
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run test
      - run: npm run test:e2e
        env:
          MONGODB_URI: mongodb://localhost:27017/nexora_test
          REDIS_URL: redis://localhost:6379

  # Build Check
  build:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build

  # Deploy to Staging (develop branch)
  deploy-staging:
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/develop'
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Railway Staging
        uses: railwayapp/railway-github-action@v1
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          environment: staging

  # Deploy to Production (main branch)
  deploy-production:
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Railway Production
        uses: railwayapp/railway-github-action@v1
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          environment: production
```

### 4.2 Deployment Environments

| Environment | Branch | URL | Purpose |
|-------------|--------|-----|---------|
| **Development** | Local | `localhost:3000/3001` | Local development |
| **Staging** | `develop` | `staging.nexora.app` | Pre-production testing |
| **Production** | `main` | `nexora.app` | Live environment |

---

## 5. Monitoring & Observability

### 5.1 Error Tracking (Sentry)

```typescript
// sentry.config.ts
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1, // 10% of transactions
  profilesSampleRate: 0.1,
});
```

### 5.2 Logging (Logtail/Better Stack)

```typescript
// logger.config.ts
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new LogtailTransport(process.env.LOGTAIL_TOKEN),
  ],
});
```

### 5.3 Uptime Monitoring (Better Uptime)

| Check | Endpoint | Interval | Alert |
|-------|----------|----------|-------|
| API Health | `GET /api/health` | 1 min | Email, Slack |
| Frontend | `GET /` | 1 min | Email, Slack |
| Database | MongoDB Atlas | Built-in | Email |

### 5.4 Health Check Endpoint

```typescript
// health.controller.ts
@Get('health')
async healthCheck() {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    database: await this.checkDatabase(),
    redis: await this.checkRedis(),
  };
}
```

---

## 6. Scaling Strategy

### 6.1 Horizontal Scaling

| Service | Strategy |
|---------|----------|
| **Frontend** | Auto-scales on Vercel |
| **Backend** | Railway auto-scaling or manual replicas |
| **Database** | MongoDB Atlas auto-scaling |
| **Redis** | Cluster mode for high availability |

### 6.2 Performance Targets

| Metric | Target |
|--------|--------|
| API Response Time (p95) | < 200ms |
| Page Load Time | < 2s |
| Error Rate | < 0.1% |
| Uptime | 99.9% |

---

## 7. Security

### 7.1 SSL/TLS

- All traffic over HTTPS
- TLS 1.3 enforced
- HSTS enabled
- Certificate managed by Vercel/Cloudflare

### 7.2 Secrets Management

| Secret | Storage |
|--------|---------|
| API Keys | Environment variables (Railway/Vercel) |
| Database Credentials | Environment variables |
| JWT Secrets | Environment variables |

### 7.3 Network Security

- Cloudflare WAF enabled
- Rate limiting at edge
- IP allowlisting for database (Railway IPs only)
- CORS configured for allowed origins

---

## 8. Backup & Recovery

### 8.1 Database Backups

| Type | Frequency | Retention |
|------|-----------|-----------|
| Automated Snapshot | Daily | 7 days |
| Point-in-Time Recovery | Continuous | 7 days |
| Manual Backup | Weekly | 30 days |

### 8.2 Disaster Recovery

| Scenario | RTO | RPO |
|----------|-----|-----|
| Service Outage | 15 min | 0 |
| Database Corruption | 1 hour | 24 hours |
| Region Failure | 4 hours | 1 hour |

---

## 9. Environment Setup

### 9.1 Local Development

```bash
# Clone repositories
git clone https://github.com/nexora/frontend.git
git clone https://github.com/nexora/backend.git

# Frontend setup
cd frontend
npm install
cp .env.example .env.local
npm run dev

# Backend setup
cd backend
npm install
cp .env.example .env
docker-compose up -d  # MongoDB & Redis
npm run start:dev
```

### 9.2 Docker Compose (Local)

```yaml
# docker-compose.yml
version: '3.8'
services:
  mongodb:
    image: mongo:7
    ports:
      - '27017:27017'
    volumes:
      - mongodb_data:/data/db

  redis:
    image: redis:7-alpine
    ports:
      - '6379:6379'

volumes:
  mongodb_data:
```

---

## 10. Runbooks

### 10.1 Deployment Rollback

```bash
# Vercel (Frontend)
vercel rollback

# Railway (Backend)
railway rollback
```

### 10.2 Database Operations

```bash
# Connect to MongoDB Atlas
mongosh "mongodb+srv://cluster.xxx.mongodb.net/nexora"

# Create backup
mongodump --uri="mongodb+srv://..." --out=./backup

# Restore backup
mongorestore --uri="mongodb+srv://..." ./backup
```
