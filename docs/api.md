# Nexora - API Documentation

## 1. Overview

This document defines all API endpoints for Nexora. The API follows RESTful conventions and uses JSON for request/response bodies.

**Base URL:** `https://api.nexora.app/api` (Production)  
**Development:** `http://localhost:3001/api`

---

## 2. Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <access_token>
```

---

## 3. API Endpoints

### 3.1 Authentication (`/auth`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login with email/password | No |
| POST | `/auth/google` | Login with Google OAuth | No |
| POST | `/auth/refresh` | Refresh access token | No |
| POST | `/auth/logout` | Logout (invalidate tokens) | Yes |
| POST | `/auth/forgot-password` | Request password reset | No |
| POST | `/auth/reset-password` | Reset password with token | No |
| POST | `/auth/verify-email` | Verify email address | No |
| GET | `/auth/me` | Get current user | Yes |

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "name": "John Doe",
  "role": "subscriber" // or "creator"
}

// Response 201
{
  "success": true,
  "data": {
    "user": { "id": "...", "email": "...", "name": "..." },
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

// Response 200
{
  "success": true,
  "data": {
    "user": { ... },
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

---

### 3.2 Users (`/users`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/users/profile` | Get own profile | Yes | All |
| PATCH | `/users/profile` | Update own profile | Yes | All |
| PATCH | `/users/password` | Change password | Yes | All |
| DELETE | `/users/account` | Delete account | Yes | All |
| GET | `/users/:id` | Get user by ID (public profile) | No | - |

#### Update Profile
```http
PATCH /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "avatar": "https://...",
  "bio": "Content creator"
}
```

---

### 3.3 Creators (`/creators`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/creators` | List all creators | No | - |
| GET | `/creators/:slug` | Get creator by slug | No | - |
| GET | `/creators/:id/content` | Get creator's public content | No | - |
| POST | `/creators/setup` | Setup creator profile | Yes | Creator |
| PATCH | `/creators/profile` | Update creator profile | Yes | Creator |
| GET | `/creators/dashboard` | Get creator dashboard data | Yes | Creator |
| GET | `/creators/subscribers` | Get subscriber list | Yes | Creator |
| GET | `/creators/earnings` | Get earnings overview | Yes | Creator |

#### List Creators
```http
GET /creators?page=1&limit=10&category=tech&sort=popular

// Response 200
{
  "success": true,
  "data": [
    {
      "id": "...",
      "slug": "john-doe",
      "name": "John Doe",
      "avatar": "...",
      "bio": "...",
      "subscriberCount": 1500,
      "contentCount": 45
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 150
  }
}
```

---

### 3.4 Content (`/content`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/content` | List content (filtered) | No | - |
| GET | `/content/:id` | Get content by ID | Conditional | - |
| POST | `/content` | Create content | Yes | Creator |
| PATCH | `/content/:id` | Update content | Yes | Creator |
| DELETE | `/content/:id` | Delete content | Yes | Creator |
| POST | `/content/:id/like` | Like content | Yes | Subscriber |
| DELETE | `/content/:id/like` | Unlike content | Yes | Subscriber |
| POST | `/content/:id/view` | Track view | Yes | All |

#### Create Content
```http
POST /content
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My First Video",
  "description": "An amazing tutorial",
  "type": "video", // video, article, audio, image, code, pdf
  "tier": "pro", // free, basic, pro, premium
  "mediaUrl": "https://...",
  "thumbnailUrl": "https://...",
  "tags": ["tutorial", "tech"]
}
```

#### Get Content (with access check)
```http
GET /content/:id
Authorization: Bearer <token> (optional)

// Response 200 (if has access)
{
  "success": true,
  "data": {
    "id": "...",
    "title": "...",
    "description": "...",
    "type": "video",
    "tier": "pro",
    "mediaUrl": "https://...",
    "creator": { "id": "...", "name": "..." },
    "views": 1500,
    "likes": 230,
    "createdAt": "..."
  }
}

// Response 403 (if no access)
{
  "success": false,
  "error": {
    "code": "TIER_REQUIRED",
    "message": "Pro tier subscription required",
    "requiredTier": "pro"
  }
}
```

---

### 3.5 Subscriptions (`/subscriptions`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/subscriptions` | Get my subscriptions | Yes | Subscriber |
| POST | `/subscriptions` | Subscribe to creator | Yes | Subscriber |
| PATCH | `/subscriptions/:id` | Change tier | Yes | Subscriber |
| DELETE | `/subscriptions/:id` | Cancel subscription | Yes | Subscriber |
| GET | `/subscriptions/:id/access` | Check access level | Yes | Subscriber |

#### Subscribe to Creator
```http
POST /subscriptions
Authorization: Bearer <token>
Content-Type: application/json

{
  "creatorId": "creator_123",
  "tierId": "tier_pro"
}

// Response 201
{
  "success": true,
  "data": {
    "subscriptionId": "sub_...",
    "checkoutUrl": "https://checkout.stripe.com/..."
  }
}
```

---

### 3.6 Payments (`/payments`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| POST | `/payments/create-checkout` | Create Stripe checkout | Yes | All |
| POST | `/payments/webhook` | Stripe webhook | No | - |
| GET | `/payments/history` | Get payment history | Yes | All |
| GET | `/payments/invoices` | Get invoices | Yes | All |
| POST | `/payments/creator-plan` | Subscribe to creator plan | Yes | Creator |

---

### 3.7 Notifications (`/notifications`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/notifications` | Get notifications | Yes |
| PATCH | `/notifications/:id/read` | Mark as read | Yes |
| PATCH | `/notifications/read-all` | Mark all as read | Yes |
| DELETE | `/notifications/:id` | Delete notification | Yes |
| GET | `/notifications/preferences` | Get preferences | Yes |
| PATCH | `/notifications/preferences` | Update preferences | Yes |

---

### 3.8 Analytics (`/analytics`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/analytics/creator` | Creator analytics | Yes | Creator |
| GET | `/analytics/content/:id` | Content analytics | Yes | Creator |
| GET | `/analytics/platform` | Platform analytics | Yes | Admin |

---

### 3.9 Upload (`/upload`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| POST | `/upload/image` | Upload image | Yes | Creator |
| POST | `/upload/video` | Upload video | Yes | Creator |
| POST | `/upload/audio` | Upload audio | Yes | Creator |
| POST | `/upload/file` | Upload file (PDF, code) | Yes | Creator |
| GET | `/upload/signed-url` | Get signed upload URL | Yes | Creator |

#### Upload Image
```http
POST /upload/image
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <binary>

// Response 201
{
  "success": true,
  "data": {
    "url": "https://r2.nexora.app/images/...",
    "key": "images/...",
    "size": 102400,
    "type": "image/jpeg"
  }
}
```

---

### 3.10 Admin (`/admin`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/admin/users` | List all users | Yes | Admin |
| PATCH | `/admin/users/:id` | Update user | Yes | Admin |
| POST | `/admin/users/:id/suspend` | Suspend user | Yes | Admin |
| POST | `/admin/users/:id/ban` | Ban user | Yes | Admin |
| GET | `/admin/content` | Content moderation queue | Yes | Admin |
| PATCH | `/admin/content/:id/approve` | Approve content | Yes | Admin |
| PATCH | `/admin/content/:id/reject` | Reject content | Yes | Admin |
| GET | `/admin/config/tiers` | Get tier config | Yes | Admin |
| PATCH | `/admin/config/tiers` | Update tier config | Yes | Admin |
| GET | `/admin/payouts` | Get pending payouts | Yes | Admin |
| POST | `/admin/payouts/:id/process` | Process payout | Yes | Admin |
| POST | `/admin/announcements` | Send announcement | Yes | Admin |

---

## 4. Error Responses

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}
```

| HTTP Code | Error Code | Description |
|-----------|------------|-------------|
| 400 | `VALIDATION_ERROR` | Invalid input data |
| 401 | `UNAUTHORIZED` | Missing or invalid token |
| 403 | `FORBIDDEN` | Insufficient permissions |
| 404 | `NOT_FOUND` | Resource not found |
| 409 | `CONFLICT` | Resource already exists |
| 429 | `RATE_LIMITED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Server error |

---

## 5. Rate Limiting

| Endpoint Type | Limit |
|---------------|-------|
| Public endpoints | 60 requests/minute |
| Authenticated endpoints | 120 requests/minute |
| Upload endpoints | 10 requests/minute |
| Auth endpoints | 10 requests/minute |

---

## 6. Webhooks

### Stripe Webhook Events

| Event | Action |
|-------|--------|
| `checkout.session.completed` | Activate subscription |
| `invoice.paid` | Renew subscription |
| `invoice.payment_failed` | Notify & retry |
| `customer.subscription.deleted` | Cancel subscription |
