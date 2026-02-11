# Nexora - Backend Documentation

## 1. Overview

This document outlines the backend architecture, API design, database models, and implementation guidelines for Nexora.

---

## 2. Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | Runtime | 20.x LTS |
| **NestJS** | Backend Framework | 10.x |
| **TypeScript** | Type Safety | 5.x |
| **MongoDB** | Database | 7.x |
| **Mongoose** | ODM | 8.x |
| **Passport.js** | Authentication | 0.7.x |
| **JWT** | Token-based Auth | - |
| **Stripe** | Payments | Latest |
| **Socket.io** | Real-time | 4.x |
| **Bull** | Job Queues | 4.x |
| **Redis** | Caching & Queues | 7.x |
| **Nodemailer** | Email | 6.x |
| **Winston** | Logging | 3.x |

---

## 3. Project Structure

```
nexora-backend/
├── src/
│   ├── modules/
│   │   ├── auth/                 # Authentication module
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── strategies/       # Passport strategies
│   │   │   ├── guards/           # Auth guards
│   │   │   └── dto/              # DTOs
│   │   ├── users/                # User module
│   │   ├── creators/             # Creator module
│   │   ├── content/              # Content module
│   │   ├── subscriptions/        # Subscription module
│   │   ├── payments/             # Payment module
│   │   ├── notifications/        # Notification module
│   │   ├── analytics/            # Analytics module
│   │   ├── admin/                # Admin module
│   │   └── upload/               # File upload module
│   ├── common/
│   │   ├── decorators/           # Custom decorators
│   │   ├── filters/              # Exception filters
│   │   ├── guards/               # Global guards
│   │   ├── interceptors/         # Interceptors
│   │   ├── pipes/                # Validation pipes
│   │   └── middleware/           # Middleware
│   ├── config/                   # Configuration
│   │   ├── database.config.ts
│   │   ├── jwt.config.ts
│   │   ├── stripe.config.ts
│   │   └── storage.config.ts
│   ├── database/
│   │   ├── schemas/              # Mongoose schemas
│   │   └── seeders/              # Database seeders
│   ├── jobs/                     # Background jobs
│   ├── events/                   # Event handlers
│   ├── utils/                    # Utility functions
│   ├── app.module.ts
│   └── main.ts
├── test/                         # Test files
├── docker-compose.yml
├── Dockerfile
├── nest-cli.json
├── tsconfig.json
└── package.json
```

---

## 4. Module Architecture

### 4.1 Auth Module

**Purpose:** Handle user authentication and authorization

```typescript
// Features
- Email/Password registration & login
- Google OAuth 2.0 integration
- JWT access & refresh tokens
- Password reset flow
- Email verification
- Session management
```

### 4.2 Users Module

**Purpose:** User profile and account management

```typescript
// Features
- User CRUD operations
- Profile management
- Role management (admin, creator, subscriber)
- Account settings
- Activity tracking
```

### 4.3 Creators Module

**Purpose:** Creator-specific features

```typescript
// Features
- Creator profile management
- Creator plan management
- Payout configuration
- Creator verification
- Public profile page data
```

### 4.4 Content Module

**Purpose:** Content management for creators

```typescript
// Features
- Content CRUD operations
- Multi-format support (video, article, audio, image, code, PDF)
- Tier-based access control
- Content scheduling
- Content analytics
- Likes, views tracking
```

### 4.5 Subscriptions Module

**Purpose:** Subscription management

```typescript
// Features
- Subscriber tier management
- Creator subscription handling
- Subscription lifecycle (create, upgrade, downgrade, cancel)
- Access verification
- Subscription history
```

### 4.6 Payments Module

**Purpose:** Payment processing with Stripe

```typescript
// Features
- Stripe customer management
- Subscription payments (recurring)
- Creator plan payments
- Webhook handling
- Invoice generation
- Payout processing
- Payment history
```

### 4.7 Notifications Module

**Purpose:** In-app and email notifications

```typescript
// Features
- Email notifications (via Nodemailer)
- Real-time in-app notifications (via Socket.io)
- Notification preferences
- Notification history
- Push notification support (future)
```

### 4.8 Analytics Module

**Purpose:** Platform and creator analytics

```typescript
// Features
- Creator analytics (subscribers, revenue, content performance)
- Platform analytics (users, revenue, content)
- Time-series data
- Export capabilities
```

### 4.9 Admin Module

**Purpose:** Platform administration

```typescript
// Features
- User management (view, suspend, ban)
- Content moderation
- Tier/pricing configuration
- Payout approval
- Platform announcements
- System configuration
```

### 4.10 Upload Module

**Purpose:** File upload handling

```typescript
// Features
- Multi-part file upload
- Cloudflare R2 integration
- File type validation
- Size limits
- Image optimization
- Video processing (future)
```

---

## 5. Authentication Flow

### 5.1 JWT Token Strategy

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│  Auth API   │────▶│  Database   │
│             │◀────│             │◀────│             │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │
       │  Access Token     │  Refresh Token
       │  (15 min TTL)     │  (7 days TTL)
       ▼                   ▼
┌─────────────────────────────────────────────────────┐
│                   Protected APIs                     │
└─────────────────────────────────────────────────────┘
```

### 5.2 Token Refresh Flow

```typescript
1. Client sends access token with request
2. If expired, client uses refresh token to get new pair
3. If refresh token expired, user must re-login
4. Refresh tokens are rotated on each use
```

### 5.3 Role-Based Access Control (RBAC)

```typescript
enum UserRole {
  ADMIN = 'admin',
  CREATOR = 'creator',
  SUBSCRIBER = 'subscriber'
}

// Guard example
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.CREATOR)
@Get('dashboard')
async getDashboard() {}
```

---

## 6. API Design Principles

### 6.1 RESTful Conventions

| Method | Purpose | Example |
|--------|---------|---------|
| GET | Retrieve resources | `GET /api/content` |
| POST | Create resource | `POST /api/content` |
| PUT | Replace resource | `PUT /api/content/:id` |
| PATCH | Update resource | `PATCH /api/content/:id` |
| DELETE | Delete resource | `DELETE /api/content/:id` |

### 6.2 Response Format

```typescript
// Success Response
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}

// Error Response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": [...]
  }
}
```

### 6.3 Pagination

```typescript
// Query params
?page=1&limit=10&sort=createdAt&order=desc

// Response meta
{
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 150,
    "totalPages": 15,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## 7. Error Handling

### 7.1 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid input data |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

### 7.2 Global Exception Filter

```typescript
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // Log error
    // Format response
    // Send to monitoring
  }
}
```

---

## 8. Background Jobs (Bull Queue)

### 8.1 Job Types

| Queue | Job | Description |
|-------|-----|-------------|
| `email` | `send-welcome` | Welcome email |
| `email` | `send-reset` | Password reset |
| `email` | `send-notification` | Content notifications |
| `payments` | `process-payout` | Creator payouts |
| `analytics` | `aggregate-daily` | Daily analytics |
| `content` | `process-video` | Video transcoding |

---

## 9. Real-time Events (Socket.io)

### 9.1 Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `notification:new` | Server → Client | New notification |
| `content:published` | Server → Client | New content from creator |
| `subscription:updated` | Server → Client | Subscription status change |

---

## 10. Security Measures

### 10.1 Implementation

- **Rate Limiting:** 100 requests/minute per IP
- **Helmet.js:** Security headers
- **CORS:** Configured allowed origins
- **Input Validation:** Class-validator + Zod
- **SQL Injection:** Prevented by Mongoose
- **XSS Prevention:** Input sanitization
- **Password Hashing:** bcrypt with salt rounds
- **HTTPS Only:** Enforced in production

---

## 11. Logging & Monitoring

### 11.1 Log Levels

```typescript
logger.error('Payment failed', { userId, error });
logger.warn('Rate limit approaching', { ip });
logger.info('User registered', { userId });
logger.debug('Query executed', { query, duration });
```

### 11.2 Monitoring Integration

- **Sentry:** Error tracking
- **Logtail/DataDog:** Log aggregation
- **Health checks:** `/api/health` endpoint

---

## 12. Environment Configuration

```env
# Application
NODE_ENV=development
PORT=3001
API_PREFIX=api

# Database
MONGODB_URI=mongodb://localhost:27017/nexora

# Authentication
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=

# Redis
REDIS_URL=redis://localhost:6379

# Email
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
EMAIL_FROM=

# Frontend URL
FRONTEND_URL=http://localhost:3000
```
