# Nexora Backend Logic Documentation

This document describes all backend API endpoints and logic required to connect the frontend to the backend. Based on complete frontend code analysis.

---

## 🔴 CRITICAL FINDING

**The frontend is 100% UI complete but has ZERO API integration.**

All pages currently use:
- Hardcoded `MOCK DATA` arrays
- `setTimeout()` simulated API calls
- Mocked `useAuthStore` with fake user data

---

# PART 1: AUTHENTICATION API

## Required Endpoints

### POST /api/auth/register
**Frontend Location:** `app/(auth)/signup/page.tsx`
**Current State:** Form exists, no API call

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "user" | "creator"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": { "id", "name", "email", "role" },
    "accessToken": "jwt_token",
    "refreshToken": "jwt_refresh"
  }
}
```

---

### POST /api/auth/login
**Frontend Location:** `app/(auth)/login/page.tsx`
**Current State:** Form exists with `setTimeout()` mock

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:** Same as register

---

### POST /api/auth/refresh
**Frontend Location:** Middleware/API client interceptor
**Current State:** Not implemented

**Request Body:**
```json
{
  "refreshToken": "string"
}
```

---

### GET /api/auth/me
**Frontend Location:** `useAuthStore.ts`, `ProtectedRoute.tsx`
**Current State:** Returns mocked user object

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "user" | "creator" | "admin",
    "avatar": "string",
    "createdAt": "date"
  }
}
```

---

### POST /api/auth/forgot-password
**Frontend Location:** `app/(auth)/forgot-password/page.tsx`

---

### POST /api/auth/reset-password
**Frontend Location:** `app/(auth)/reset-password/page.tsx`

---

### POST /api/auth/verify-email
**Frontend Location:** `app/(auth)/verify-email/page.tsx`

---

# PART 2: CONTENT API

## Required Endpoints

### GET /api/content
**Frontend Location:** `app/(main)/dashboard/page.tsx`, `app/(main)/library/page.tsx`
**Current State:** Uses `MOCK DATA` arrays

**Query Parameters:**
- `page`: number
- `limit`: number
- `type`: "video" | "article" | "audio" | "file"
- `creatorId`: string (optional)
- `tier`: string (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": "string",
        "title": "string",
        "type": "video" | "article" | "audio" | "file",
        "thumbnail": "url",
        "creator": { "id", "name", "avatar" },
        "views": "number",
        "likes": "number",
        "postedAt": "date",
        "tier": "free" | "tier1" | "tier2"
      }
    ],
    "pagination": { "page", "limit", "total", "totalPages" }
  }
}
```

---

### GET /api/content/:id
**Frontend Location:** `app/(main)/content/[id]/page.tsx`
**Current State:** Uses hardcoded video URL

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "type": "video" | "article" | "audio" | "file",
    "mediaUrl": "url (video/audio/file)",
    "thumbnailUrl": "url",
    "content": "string (for articles)",
    "creator": { "id", "name", "avatar", "subscriberCount" },
    "stats": { "views", "likes", "comments" },
    "tags": ["string"],
    "tier": "string",
    "postedAt": "date",
    "hasAccess": "boolean"
  }
}
```

---

### POST /api/content
**Frontend Location:** `app/(main)/creator/content/new/page.tsx`
**Current State:** Form complete (258 lines), no API call

**Request Body (multipart/form-data):**
```json
{
  "title": "string",
  "description": "string",
  "type": "video" | "article" | "audio" | "file",
  "content": "string (for articles)",
  "tier": "free" | "tier1" | "tier2" | "tier3",
  "tags": ["string"],
  "scheduledAt": "date (optional)",
  "file": "File (video/audio/file)",
  "thumbnail": "File (image)"
}
```

---

### PUT /api/content/:id
**Frontend Location:** `app/(main)/creator/content/[id]/edit/page.tsx`

---

### DELETE /api/content/:id
**Frontend Location:** Content management table actions

---

### POST /api/content/:id/like
**Frontend Location:** `components/features/social/LikeButton.tsx`

---

### POST /api/content/:id/view
**Frontend Location:** `VideoPlayer.tsx`, Content viewer pages
**Purpose:** Track view analytics

---

# PART 3: CREATOR API

## Required Endpoints

### GET /api/creators
**Frontend Location:** `app/(public)/creators/page.tsx`
**Current State:** Uses mock creator cards

**Query Parameters:**
- `page`, `limit`
- `category`: string
- `search`: string
- `sort`: "popular" | "newest" | "trending"

---

### GET /api/creators/:slug
**Frontend Location:** `app/(public)/creators/[slug]/page.tsx`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "displayName": "string",
    "slug": "string",
    "avatar": "url",
    "banner": "url",
    "bio": "string",
    "category": "string",
    "socialLinks": { "twitter", "instagram", "youtube" },
    "stats": { "subscribers", "contentCount", "totalViews" },
    "isVerified": "boolean",
    "tiers": [
      { "id", "name", "price", "features": [], "isPopular" }
    ]
  }
}
```

---

### POST /api/creators/become
**Frontend Location:** Dashboard CTA "Become a Creator"
**Purpose:** Convert user to creator account

---

### GET /api/creators/me
**Frontend Location:** `app/(main)/creator/dashboard/page.tsx`
**Current State:** Uses `MOCK DATA` for stats

---

### PUT /api/creators/me
**Frontend Location:** `app/(main)/creator/settings/page.tsx`
**Purpose:** Update creator profile

---

# PART 4: SUBSCRIPTION API

## Required Endpoints

### POST /api/subscriptions/checkout
**Frontend Location:** Creator profile "Subscribe" buttons
**Current State:** Not implemented

**Request Body:**
```json
{
  "creatorId": "string",
  "tierId": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "checkoutUrl": "stripe_checkout_url"
  }
}
```

---

### GET /api/subscriptions/me
**Frontend Location:** `app/(main)/billing/page.tsx`, `app/(main)/following/page.tsx`
**Current State:** Uses `SUBSCRIPTIONS` mock array

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "creator": { "id", "name", "avatar" },
      "tier": { "id", "name", "price" },
      "status": "active" | "cancelled" | "past_due",
      "currentPeriodEnd": "date",
      "cancelAtPeriodEnd": "boolean"
    }
  ]
}
```

---

### DELETE /api/subscriptions/:id
**Frontend Location:** Billing page "Cancel" button with confirmation modal
**Purpose:** Cancel subscription

---

### PUT /api/subscriptions/:id/tier
**Frontend Location:** Billing page "Change" button
**Purpose:** Upgrade/downgrade tier

---

### GET /api/subscriptions/check/:creatorId
**Frontend Location:** Content access checks
**Purpose:** Check if user has access to creator's content

---

# PART 5: PAYMENT API

## Required Endpoints

### GET /api/payments/history
**Frontend Location:** `app/(main)/billing/page.tsx` - Invoices table
**Current State:** Uses `INVOICES` mock array

---

### GET /api/payments/:id/invoice
**Frontend Location:** Download invoice button
**Purpose:** Generate PDF invoice

---

### POST /api/payments/webhook
**Frontend Location:** N/A (Backend only)
**Purpose:** Stripe webhook handler

---

# PART 6: UPLOAD API

## Required Endpoints

### POST /api/upload/video
**Frontend Location:** `components/ui/FileUpload.tsx` in content upload form
**Purpose:** Upload video to R2/S3

**Request:** multipart/form-data with video file

**Response:**
```json
{
  "success": true,
  "data": {
    "url": "cdn_url",
    "key": "storage_key"
  }
}
```

---

### POST /api/upload/image
**Purpose:** Upload thumbnails, avatars, banners

---

### POST /api/upload/audio
**Purpose:** Upload audio content

---

### POST /api/upload/file
**Purpose:** Upload downloadable files (PDFs, ZIPs)

---

# PART 7: ANALYTICS API (Creator)

## Required Endpoints

### GET /api/analytics/stats
**Frontend Location:** `app/(main)/creator/dashboard/page.tsx`
**Current State:** Uses `STATS` mock array

**Response:**
```json
{
  "success": true,
  "data": {
    "totalRevenue": "number",
    "revenueChange": "percentage",
    "subscriberCount": "number",
    "subscriberChange": "percentage",
    "totalViews": "number",
    "viewsChange": "percentage",
    "contentCount": "number"
  }
}
```

---

### GET /api/analytics/earnings
**Frontend Location:** `app/(main)/creator/earnings/page.tsx`
**Query:** `?period=week|month|year`

**Response:**
```json
{
  "success": true,
  "data": {
    "available": "number",
    "pending": "number",
    "total": "number",
    "thisMonth": "number",
    "history": [
      { "date": "string", "amount": "number" }
    ]
  }
}
```

---

### GET /api/analytics/content
**Frontend Location:** `app/(main)/creator/analytics/page.tsx`
**Purpose:** Top performing content

---

### GET /api/analytics/subscribers
**Frontend Location:** `app/(main)/creator/subscribers/page.tsx`
**Current State:** Uses `RECENT_SUBSCRIBERS` mock array

---

# PART 8: PAYOUT API (Creator)

## Required Endpoints

### POST /api/payouts/request
**Frontend Location:** Earnings page "Request Payout" button

**Request Body:**
```json
{
  "amount": "number"
}
```

---

### GET /api/payouts/history
**Frontend Location:** Earnings page payout history table

---

### GET /api/payouts/settings
**Purpose:** Get payout method settings

---

### PUT /api/payouts/settings
**Frontend Location:** `app/(main)/creator/settings/page.tsx`
**Purpose:** Update payout method (bank, PayPal, Stripe Connect)

---

# PART 9: NOTIFICATION API

## Required Endpoints

### GET /api/notifications
**Frontend Location:** `app/(main)/notifications/page.tsx`, `NotificationBell.tsx`
**Current State:** Components exist but no API

---

### PUT /api/notifications/read-all
**Purpose:** Mark all as read

---

### PUT /api/notifications/:id/read
**Purpose:** Mark single as read

---

### WebSocket: `/ws/notifications`
**Frontend Location:** `hooks/useSocket.ts` (disabled in dev)
**Purpose:** Real-time notification push

---

# PART 10: ADMIN API

## Required Endpoints

### GET /api/admin/stats
**Frontend Location:** `app/(main)/admin/page.tsx`
**Current State:** Uses `ADMIN_STATS` mock array

---

### GET /api/admin/users
**Frontend Location:** `app/(main)/admin/users/page.tsx`

---

### PUT /api/admin/users/:id/status
**Purpose:** Ban/suspend/activate user

---

### GET /api/admin/creators
**Frontend Location:** `app/(main)/admin/creators/page.tsx`

---

### PUT /api/admin/creators/:id/verify
**Purpose:** Verify/reject creator application

---

### GET /api/admin/content
**Frontend Location:** `app/(main)/admin/content/page.tsx`

---

### PUT /api/admin/content/:id/moderate
**Purpose:** Approve/reject/remove content

---

### GET /api/admin/reports
**Frontend Location:** Admin dashboard reports table
**Current State:** Uses `RECENT_REPORTS` mock array

---

### GET /api/admin/payouts
**Frontend Location:** `app/(main)/admin/payouts/page.tsx`

---

### PUT /api/admin/payouts/:id/process
**Purpose:** Approve/reject/mark as paid

---

### GET /api/admin/tiers
**Frontend Location:** `app/(main)/admin/config/page.tsx`

---

### POST/PUT/DELETE /api/admin/tiers/:id
**Purpose:** Manage platform tiers

---

# PART 11: USER API

## Required Endpoints

### GET /api/users/me
**Frontend Location:** Settings pages

---

### PUT /api/users/me
**Frontend Location:** `app/(main)/settings/page.tsx`
**Purpose:** Update profile, avatar, password

---

### GET /api/users/history
**Frontend Location:** `app/(main)/history/page.tsx`
**Purpose:** Watch/read history

---

### GET /api/users/saved
**Frontend Location:** `app/(main)/saved/page.tsx`
**Purpose:** Liked/bookmarked content

---

### POST /api/users/saved/:contentId
**Purpose:** Save/unsave content

---

# PART 12: TIER API

## Required Endpoints

### GET /api/tiers
**Frontend Location:** Pricing page, creator profile
**Purpose:** Get public tiers

---

### GET /api/tiers/creator/:creatorId
**Purpose:** Get creator's membership tiers

---

### POST/PUT/DELETE /api/creators/me/tiers
**Frontend Location:** Creator settings
**Purpose:** Manage own tiers

---

# SUMMARY: FRONTEND FILES NEEDING API INTEGRATION

| File | Lines | Mock Data Present |
|------|-------|-------------------|
| `useAuthStore.ts` | 34 | ✅ Hardcoded user |
| `dashboard/page.tsx` | 197 | ✅ STATS, WATCHING, NEW_ARRIVALS, RECOMMENDED |
| `creator/dashboard/page.tsx` | 270 | ✅ STATS, RECENT_SUBSCRIBERS, ACTIVITY_FEED |
| `billing/page.tsx` | 229 | ✅ SUBSCRIPTIONS, INVOICES |
| `admin/page.tsx` | 256 | ✅ ADMIN_STATS, RECENT_REPORTS |
| `login/page.tsx` | 162 | ✅ setTimeout mock |
| `content/new/page.tsx` | 258 | ❌ No submit handler |
| All other pages | ~2000+ | ✅ Various mock arrays |

---

# NEXT STEPS

1. **Create API Client** - `lib/api/client.ts` with axios and interceptors
2. **Create React Query Hooks** - `hooks/use*.ts` for each entity
3. **Replace Mock Data** - Swap hardcoded arrays with API calls
4. **Add Loading States** - Use `isLoading` from React Query
5. **Add Error Handling** - Toast notifications for API errors
6. **Test End-to-End** - Full user flows
