# Nexora - Complete Backend API Specification

This document describes **ALL** backend logic, endpoints, and their connections to frontend pages/components.
Format matches `frontend-pages.md` - no code, just specifications.

---

# PART 1: AUTHENTICATION MODULE

---

## 🔐 AUTH ENDPOINTS

### POST /api/auth/register
**Purpose:** Create new user account

**Connected Frontend:**
- Page: `app/(auth)/signup/page.tsx` (Line 29: form submit)
- Component: Register form with name, email, password, role

**Request Body:**
- `name` - User's display name (required)
- `email` - Valid email (required, unique)
- `password` - Min 8 chars (required)
- `role` - "user" or "creator" (optional, default: "user")

**Backend Logic:**
1. Validate email format
2. Check email not already exists
3. Hash password with bcrypt
4. Create user in MongoDB
5. Create creator profile if role="creator"
6. Generate JWT access token (1 hour)
7. Generate refresh token (7 days)
8. Send welcome email via SendGrid
9. Return user + tokens

**Response:**
- `user` - { id, name, email, role, avatar }
- `accessToken` - JWT token
- `refreshToken` - Refresh token

---

### POST /api/auth/login
**Purpose:** Authenticate existing user

**Connected Frontend:**
- Page: `app/(auth)/login/page.tsx` (Line 15: handleSubmit)
- Current: Uses `setTimeout()` mock at Line 18-22

**Request Body:**
- `email` - User's email
- `password` - User's password

**Backend Logic:**
1. Find user by email
2. Compare password hash
3. Check user status (not banned/suspended)
4. Generate new JWT tokens
5. Update lastLogin timestamp
6. Return user + tokens

---

### POST /api/auth/refresh
**Purpose:** Get new access token using refresh token

**Connected Frontend:**
- Location: `lib/api/client.ts` (needs to be created)
- Should be axios interceptor on 401 response

**Request Body:**
- `refreshToken` - Valid refresh token

**Backend Logic:**
1. Verify refresh token
2. Check token not expired
3. Generate new access token
4. Return new access token

---

### GET /api/auth/me
**Purpose:** Get current authenticated user

**Connected Frontend:**
- Store: `store/useAuthStore.ts` (Line 24-30: returns mocked user)
- Component: `components/features/auth/ProtectedRoute.tsx`
- Used by: All protected pages

**Backend Logic:**
1. Extract JWT from Authorization header
2. Verify token
3. Get user from database
4. Return user details

**Response:**
- `id`, `name`, `email`, `role`, `avatar`, `tier`, `createdAt`

---

### POST /api/auth/forgot-password
**Purpose:** Request password reset email

**Connected Frontend:**
- Page: `app/(auth)/forgot-password/page.tsx`

**Request Body:**
- `email` - User's email

**Backend Logic:**
1. Find user by email
2. Generate reset token (expires in 1 hour)
3. Store token in database
4. Send reset email with link via SendGrid
5. Return success (don't reveal if email exists)

---

### POST /api/auth/reset-password
**Purpose:** Set new password with reset token

**Connected Frontend:**
- Page: `app/(auth)/reset-password/page.tsx`

**Request Body:**
- `token` - Reset token from email
- `password` - New password

**Backend Logic:**
1. Verify reset token
2. Check token not expired
3. Hash new password
4. Update user password
5. Invalidate reset token
6. Send confirmation email

---

### POST /api/auth/verify-email
**Purpose:** Verify user's email address

**Connected Frontend:**
- Page: `app/(auth)/verify-email/page.tsx`

**Request Body:**
- `token` - Verification token from email

**Backend Logic:**
1. Find user by verification token
2. Set emailVerified = true
3. Clear verification token
4. Return success

---

### POST /api/auth/logout
**Purpose:** Invalidate tokens

**Connected Frontend:**
- Store: `useAuthStore.ts` logout function
- Component: Navbar user dropdown "Sign Out"

**Backend Logic:**
1. Optionally add refresh token to blacklist
2. Return success

---

# PART 2: CONTENT MODULE

---

## 📹 CONTENT ENDPOINTS

### GET /api/content
**Purpose:** Get list of content with filtering

**Connected Frontend:**
- Page: `app/(main)/dashboard/page.tsx` (Line 25-36: NEW_ARRIVALS, RECOMMENDED mock)
- Page: `app/(main)/library/page.tsx`
- Page: `app/(main)/history/page.tsx`
- Page: `app/(main)/saved/page.tsx`
- Component: Content grids everywhere

**Query Parameters:**
- `page` - Pagination (default: 1)
- `limit` - Items per page (default: 20)
- `type` - "video" | "article" | "audio" | "file"
- `creatorId` - Filter by creator
- `tier` - Filter by access tier
- `status` - "published" | "draft" | "scheduled"
- `sort` - "newest" | "popular" | "trending"
- `search` - Search title/description

**Backend Logic:**
1. Build query based on filters
2. For subscriber: Filter content they have access to
3. Populate creator info
4. Calculate pagination
5. Return content array + pagination

**Response Array Item:**
- `id` - Content ID
- `title` - Content title
- `type` - video/article/audio/file
- `thumbnailUrl` - Thumbnail image
- `creator` - { id, displayName, avatar }
- `stats` - { views, likes, comments }
- `tier` - Required tier for access
- `postedAt` - Publish date
- `duration` - For video/audio
- `readTime` - For articles

---

### GET /api/content/:id
**Purpose:** Get single content details

**Connected Frontend:**
- Page: `app/(main)/content/[id]/page.tsx`
- Page: `app/(public)/watch/[id]/page.tsx`
- Component: `components/features/content/VideoPlayer.tsx` (358 lines)
- Component: `components/features/content/LockedContent.tsx`

**Backend Logic:**
1. Find content by ID
2. Populate creator details
3. Check if user has access (subscription check)
4. If no access, return limited preview
5. If has access, return full content including mediaUrl
6. Increment view count

**Response:**
- `id`, `title`, `description`
- `type` - video/article/audio/file
- `mediaUrl` - Full URL (only if hasAccess)
- `thumbnailUrl` - Always available
- `content` - Article body (only if hasAccess)
- `creator` - { id, displayName, avatar, subscriberCount }
- `stats` - { views, likes, comments }
- `tags` - Array of tags
- `tier` - Required tier
- `hasAccess` - Boolean
- `postedAt` - Date
- `relatedContent` - Array of related items

---

### POST /api/content
**Purpose:** Create new content (Creator only)

**Connected Frontend:**
- Page: `app/(main)/creator/content/new/page.tsx` (258 lines)
- Has: Video/Article/Audio/File type selector
- Has: Title, Description, Tier, Tags, Schedule inputs
- Component: `components/ui/FileUpload.tsx`
- Component: `components/ui/RichTextEditor.tsx`

**Request Body (multipart/form-data):**
- `title` - Content title
- `description` - Content description
- `type` - video/article/audio/file
- `content` - Article HTML (for articles)
- `tier` - free/tier1/tier2/tier3
- `tags` - Array of tag strings
- `scheduledAt` - ISO date (optional)
- `file` - Video/audio/file upload
- `thumbnail` - Thumbnail image

**Backend Logic:**
1. Validate creator is authenticated
2. Upload file to Cloudflare R2
3. Get file URL and metadata
4. If video, generate thumbnail (or use uploaded)
5. Create content document
6. If scheduledAt, set status="scheduled"
7. Else set status="published"
8. Notify subscribers about new content
9. Return created content

---

### PUT /api/content/:id
**Purpose:** Update existing content (Creator only)

**Connected Frontend:**
- Page: `app/(main)/creator/content/[id]/edit/page.tsx`

**Request Body:**
- Same as create, all optional
- `status` - Can change to draft/published

**Backend Logic:**
1. Verify content belongs to creator
2. If file changed, upload new file
3. Update document
4. Return updated content

---

### DELETE /api/content/:id
**Purpose:** Delete content (Creator only)

**Connected Frontend:**
- Page: `app/(main)/creator/content/page.tsx` - Table delete action

**Backend Logic:**
1. Verify content belongs to creator
2. Delete from database
3. Optionally delete file from R2
4. Return success

---

### POST /api/content/:id/like
**Purpose:** Like/unlike content

**Connected Frontend:**
- Component: `components/features/social/LikeButton.tsx` (Line 927 in features)

**Backend Logic:**
1. Check if user already liked
2. If liked, unlike (remove like document)
3. If not liked, like (create like document)
4. Update content.stats.likes count
5. Notify creator of new like (optional)
6. Return new like status and count

---

### POST /api/content/:id/save
**Purpose:** Save/unsave content to user's saved list

**Connected Frontend:**
- Page: `app/(main)/saved/page.tsx`
- Component: Save button on content cards

**Backend Logic:**
1. Toggle save status for user
2. Return success

---

### POST /api/content/:id/view
**Purpose:** Track content view

**Connected Frontend:**
- Component: `components/features/content/VideoPlayer.tsx` - on video play
- Pages: All content viewing pages

**Request Body:**
- `duration` - Optional: How long viewed

**Backend Logic:**
1. Check if recent view from same user (prevent spam)
2. Create view document
3. Increment content.stats.views
4. Update user's history
5. Return success

---

### POST /api/content/:id/comment
**Purpose:** Add comment to content

**Connected Frontend:**
- Component: `components/features/social/CommentSection.tsx`
- Component: `components/features/social/Comment.tsx`

**Request Body:**
- `text` - Comment text
- `parentId` - For replies (optional)

**Backend Logic:**
1. Create comment document
2. Increment content.stats.comments
3. Notify content creator
4. Return comment with user info

---

### GET /api/content/:id/comments
**Purpose:** Get comments for content

**Connected Frontend:**
- Component: `components/features/social/CommentSection.tsx`

**Query Parameters:**
- `page`, `limit`
- `sort` - newest/oldest/popular

**Response:**
- Array of comments with user info and nested replies

---

# PART 3: CREATOR MODULE

---

## 👤 CREATOR ENDPOINTS

### GET /api/creators
**Purpose:** Get list of all public creators

**Connected Frontend:**
- Page: `app/(public)/creators/page.tsx`
- Component: `components/ui/CreatorCard.tsx`

**Query Parameters:**
- `page`, `limit`
- `category` - Filter by category
- `search` - Search by name
- `sort` - popular/newest/trending

**Response Array Item:**
- `id`, `slug`, `displayName`
- `avatar`, `banner`
- `bio` - Truncated
- `category`
- `stats` - { subscribers, contentCount }
- `isVerified`

---

### GET /api/creators/:slug
**Purpose:** Get creator public profile

**Connected Frontend:**
- Page: `app/(public)/creators/[slug]/page.tsx`
- Shows: Banner, avatar, bio, tiers, content preview

**Response:**
- `id`, `slug`, `displayName`
- `avatar`, `banner`
- `bio` - Full bio
- `category`
- `socialLinks` - { twitter, instagram, youtube, website }
- `stats` - { subscribers, contentCount, totalViews }
- `isVerified`
- `tiers` - Array of subscription tiers
- `recentContent` - Preview of latest content
- `isSubscribed` - If current user is subscribed
- `subscribedTier` - Which tier user has

---

### GET /api/creators/me
**Purpose:** Get own creator profile (Creator only)

**Connected Frontend:**
- Page: `app/(main)/creator/dashboard/page.tsx` (Line 32-37: STATS mock)
- Page: `app/(main)/creator/settings/page.tsx`

**Response:**
- All public fields
- Plus: `payoutSettings`, `earnings`, `pendingBalance`

---

### PUT /api/creators/me
**Purpose:** Update creator profile

**Connected Frontend:**
- Page: `app/(main)/creator/settings/page.tsx`
- Has: Display name, slug, bio, avatar, banner, category, social links

**Request Body:**
- `displayName` - Display name
- `slug` - URL slug (unique)
- `bio` - Full bio
- `category` - Category
- `socialLinks` - Object with social URLs
- `avatar` - Avatar file
- `banner` - Banner file

**Backend Logic:**
1. Validate slug uniqueness if changed
2. Upload avatar/banner to R2 if provided
3. Update creator document
4. Return updated creator

---

### POST /api/creators/become
**Purpose:** Convert user to creator

**Connected Frontend:**
- Page: `app/(main)/dashboard/page.tsx` (Line 78: "Apply Now" CTA)
- Any "Become a Creator" buttons

**Backend Logic:**
1. Verify user not already a creator
2. Create creator document
3. Update user.role = "creator"
4. Return success

---

### POST /api/creators/me/tiers
**Purpose:** Create subscription tier

**Connected Frontend:**
- Page: `app/(main)/creator/settings/page.tsx` - Tier management

**Request Body:**
- `name` - Tier name (e.g., "Gold")
- `price` - Monthly price
- `description` - Tier description
- `features` - Array of feature strings
- `accessLevel` - 1, 2, 3 (for content access)

**Backend Logic:**
1. Create Stripe Price object
2. Create tier document with stripePriceId
3. Return tier

---

### PUT /api/creators/me/tiers/:id
**Purpose:** Update tier

**Backend Logic:**
1. Update tier document
2. If price changed, create new Stripe Price
3. Return updated tier

---

### DELETE /api/creators/me/tiers/:id
**Purpose:** Deactivate tier

**Backend Logic:**
1. Set tier.isActive = false
2. Don't delete (existing subscribers need reference)
3. Return success

---

# PART 4: SUBSCRIPTION MODULE

---

## 💳 SUBSCRIPTION ENDPOINTS

### POST /api/subscriptions/checkout
**Purpose:** Create Stripe checkout session

**Connected Frontend:**
- Page: `app/(public)/creators/[slug]/page.tsx` - "Subscribe" button on tier card
- Component: `components/subscription/tier-card.tsx`
- Component: `components/subscription/checkout-button.tsx`

**Request Body:**
- `creatorId` - Creator to subscribe to
- `tierId` - Which tier

**Backend Logic:**
1. Get tier with Stripe price ID
2. Create Stripe Checkout Session
3. Set success_url and cancel_url
4. Return checkout URL

**Response:**
- `checkoutUrl` - Stripe hosted checkout URL

---

### GET /api/subscriptions/me
**Purpose:** Get user's active subscriptions

**Connected Frontend:**
- Page: `app/(main)/billing/page.tsx` (Line 27-30: SUBSCRIPTIONS mock)
- Page: `app/(main)/following/page.tsx`

**Response Array Item:**
- `id` - Subscription ID
- `creator` - { id, displayName, avatar }
- `tier` - { id, name, price, features }
- `status` - active/cancelled/past_due
- `currentPeriodEnd` - Date
- `cancelAtPeriodEnd` - Boolean

---

### DELETE /api/subscriptions/:id
**Purpose:** Cancel subscription

**Connected Frontend:**
- Page: `app/(main)/billing/page.tsx` (Line 103-109: Cancel button)
- Opens: Cancel confirmation modal at Line 209-225

**Backend Logic:**
1. Find subscription
2. Call Stripe to cancel at period end
3. Update subscription.cancelAtPeriodEnd = true
4. Notify creator
5. Return updated subscription

---

### PUT /api/subscriptions/:id/tier
**Purpose:** Change subscription tier

**Connected Frontend:**
- Page: `app/(main)/billing/page.tsx` (Line 102: "Change" button)

**Request Body:**
- `newTierId` - New tier to switch to

**Backend Logic:**
1. Get new tier's Stripe Price
2. Update Stripe subscription
3. Handle proration
4. Update local subscription
5. Return updated subscription

---

### GET /api/subscriptions/check/:creatorId
**Purpose:** Check subscription status for a creator

**Connected Frontend:**
- Component: `components/features/content/LockedContent.tsx`
- Component: `components/features/access/SubscriptionGate.tsx`
- Used: Before loading gated content

**Response:**
- `isSubscribed` - Boolean
- `tier` - Current tier details (if subscribed)
- `accessLevel` - Number

---

# PART 5: PAYMENT MODULE

---

## 💰 PAYMENT ENDPOINTS

### GET /api/payments/history
**Purpose:** Get user's payment history

**Connected Frontend:**
- Page: `app/(main)/billing/page.tsx` (Line 32-36: INVOICES mock)
- Table: Invoice history with download buttons

**Response Array Item:**
- `id` - Payment ID
- `date` - Payment date
- `amount` - Amount charged
- `status` - succeeded/failed/refunded
- `description` - What was paid for
- `invoiceUrl` - Stripe invoice URL

---

### GET /api/payments/:id/invoice
**Purpose:** Get downloadable invoice PDF

**Connected Frontend:**
- Page: `app/(main)/billing/page.tsx` (Line 146-148: Download button)

**Backend Logic:**
1. Get payment record
2. Get Stripe invoice PDF URL
3. Return PDF or redirect URL

---

### POST /api/payments/webhook
**Purpose:** Handle Stripe webhooks

**Connected Frontend:** None (Backend only)

**Events Handled:**
- `checkout.session.completed` - Create subscription
- `invoice.paid` - Record payment
- `invoice.payment_failed` - Mark subscription past_due
- `customer.subscription.updated` - Sync changes
- `customer.subscription.deleted` - Mark cancelled

**Backend Logic:**
1. Verify Stripe webhook signature
2. Parse event type
3. Update local database accordingly
4. Create payment record
5. Update creator earnings
6. Send notification emails

---

# PART 6: UPLOAD MODULE

---

## 📁 UPLOAD ENDPOINTS

### POST /api/upload/video
**Purpose:** Upload video file to cloud storage

**Connected Frontend:**
- Component: `components/ui/FileUpload.tsx`
- Used in: `app/(main)/creator/content/new/page.tsx` (Line 129-131)

**Request:** multipart/form-data with video file

**Backend Logic:**
1. Validate file type (mp4, webm, mov)
2. Validate file size (max 2GB)
3. Generate unique filename
4. Upload to Cloudflare R2
5. Return public URL

**Response:**
- `url` - CDN URL of video
- `key` - Storage key
- `size` - File size
- `duration` - Video duration (if extractable)

---

### POST /api/upload/image
**Purpose:** Upload image file

**Connected Frontend:**
- Component: `components/ui/FileUpload.tsx`
- Used for: Thumbnails, avatars, banners, article images

**Request:** multipart/form-data with image file

**Backend Logic:**
1. Validate file type (jpg, png, webp, gif)
2. Optionally resize/optimize
3. Upload to R2
4. Return URL

---

### POST /api/upload/audio
**Purpose:** Upload audio file

**Connected Frontend:**
- Page: `app/(main)/creator/content/new/page.tsx` (Line 159-161: Audio upload)

**Accepts:** mp3, wav, m4a, flac

---

### POST /api/upload/file
**Purpose:** Upload downloadable file

**Connected Frontend:**
- Page: `app/(main)/creator/content/new/page.tsx` (Line 176-178: File upload)

**Accepts:** pdf, zip, rar, psd, ai, etc.

---

# PART 7: ANALYTICS MODULE (Creator)

---

## 📊 ANALYTICS ENDPOINTS

### GET /api/analytics/stats
**Purpose:** Get creator dashboard stats

**Connected Frontend:**
- Page: `app/(main)/creator/dashboard/page.tsx` (Line 33-38: STATS mock)
- Displays: Revenue, Subscribers, Views, Content count

**Response:**
- `totalRevenue` - All time earnings
- `revenueChange` - % change from last period
- `subscriberCount` - Active subscribers
- `subscriberChange` - +/- from last period
- `totalViews` - All time views
- `viewsChange` - % change from last period
- `contentCount` - Total published content

---

### GET /api/analytics/earnings
**Purpose:** Get earnings chart data

**Connected Frontend:**
- Page: `app/(main)/creator/dashboard/page.tsx` (Line 136-158: Revenue chart)
- Page: `app/(main)/creator/earnings/page.tsx`

**Query Parameters:**
- `period` - week/month/year

**Response:**
- `available` - Available to withdraw
- `pending` - Processing
- `total` - All time
- `thisMonth` - Current month
- `history` - Array of { date, amount }

---

### GET /api/analytics/content
**Purpose:** Get content performance

**Connected Frontend:**
- Page: `app/(main)/creator/analytics/page.tsx`

**Response:**
- Array of top performing content with views, likes, engagement

---

### GET /api/analytics/subscribers
**Purpose:** Get subscriber insights

**Connected Frontend:**
- Page: `app/(main)/creator/dashboard/page.tsx` (Line 40-45: RECENT_SUBSCRIBERS mock)
- Page: `app/(main)/creator/subscribers/page.tsx`

**Response:**
- `total` - Total count
- `newThisMonth` - New this month
- `churnRate` - % churn
- `subscribers` - Paginated list

---

### GET /api/analytics/activity
**Purpose:** Get recent activity feed

**Connected Frontend:**
- Page: `app/(main)/creator/dashboard/page.tsx` (Line 47-51: ACTIVITY_FEED mock)

**Response:**
- Array of recent likes, comments, subscribes

---

# PART 8: PAYOUT MODULE (Creator)

---

## 💸 PAYOUT ENDPOINTS

### POST /api/payouts/request
**Purpose:** Request a payout

**Connected Frontend:**
- Page: `app/(main)/creator/earnings/page.tsx` - "Request Payout" button

**Request Body:**
- `amount` - Amount to withdraw

**Backend Logic:**
1. Verify creator has sufficient balance
2. Create payout request (status: pending)
3. Return payout request

---

### GET /api/payouts/history
**Purpose:** Get payout history

**Connected Frontend:**
- Page: `app/(main)/creator/earnings/page.tsx` - Payout table

**Response:**
- Array of payouts with date, amount, status, method

---

### GET /api/payouts/settings
**Purpose:** Get payout settings

**Connected Frontend:**
- Page: `app/(main)/creator/settings/page.tsx` - Payout section

**Response:**
- `method` - bank/paypal/stripe_connect
- `details` - Bank/PayPal account details
- `threshold` - Min payout amount
- `stripeConnectId` - If using Stripe Connect

---

### PUT /api/payouts/settings
**Purpose:** Update payout settings

**Connected Frontend:**
- Page: `app/(main)/creator/settings/page.tsx`

**Request Body:**
- `method`, `bankDetails`, `paypalEmail`, etc.

---

# PART 9: NOTIFICATION MODULE

---

## 🔔 NOTIFICATION ENDPOINTS

### GET /api/notifications
**Purpose:** Get user notifications

**Connected Frontend:**
- Page: `app/(main)/notifications/page.tsx`
- Component: `components/features/notifications/NotificationBell.tsx`
- Component: `components/features/notifications/NotificationList.tsx`

**Query Parameters:**
- `page`, `limit`
- `unreadOnly` - Boolean

**Response:**
- `notifications` - Array of notification objects
- `unreadCount` - Total unread

**Notification Object:**
- `id`, `type` - new_content/new_subscriber/payment/etc.
- `title`, `message`
- `data` - Relevant IDs/links
- `read` - Boolean
- `createdAt` - Date

---

### PUT /api/notifications/read-all
**Purpose:** Mark all notifications as read

**Connected Frontend:**
- Page: Notifications page "Mark all as read" button

---

### PUT /api/notifications/:id/read
**Purpose:** Mark single notification as read

**Connected Frontend:**
- Component: `NotificationItem.tsx` - on click

---

### WebSocket /ws/notifications
**Purpose:** Real-time notification push

**Connected Frontend:**
- Hook: `hooks/useSocket.ts` (disabled at Line 69)

**Events:**
- `notification:new` - Push new notification to user
- `notification:unread-count` - Update badge count

---

# PART 10: ADMIN MODULE

---

## 🛡️ ADMIN ENDPOINTS

### GET /api/admin/stats
**Purpose:** Get platform-wide statistics

**Connected Frontend:**
- Page: `app/(main)/admin/page.tsx` (Line 32-38: ADMIN_STATS mock)

**Response:**
- `totalRevenue`, `revenueChange`
- `activeUsers`, `usersChange`
- `activeCreators`, `creatorsChange`
- `pendingApprovals`
- `flaggedContent`

---

### GET /api/admin/users
**Purpose:** Get all users

**Connected Frontend:**
- Page: `app/(main)/admin/users/page.tsx`

**Query Parameters:**
- `page`, `limit`
- `search` - Name/email search
- `role` - Filter by role
- `status` - active/suspended/banned

**Response:**
- Paginated list of users with full details

---

### PUT /api/admin/users/:id/status
**Purpose:** Change user status

**Connected Frontend:**
- Page: `app/(main)/admin/users/page.tsx` - Row actions

**Request Body:**
- `status` - active/suspended/banned

---

### PUT /api/admin/users/:id/role
**Purpose:** Change user role

**Request Body:**
- `role` - user/creator/admin

---

### GET /api/admin/creators
**Purpose:** Get all creators with pending applications

**Connected Frontend:**
- Page: `app/(main)/admin/creators/page.tsx`

---

### PUT /api/admin/creators/:id/verify
**Purpose:** Verify or reject creator

**Connected Frontend:**
- Page: `app/(main)/admin/page.tsx` (Line 226-247: Creator requests cards)

**Request Body:**
- `verified` - true/false
- `reason` - Rejection reason (if false)

---

### GET /api/admin/content
**Purpose:** Get all content for moderation

**Connected Frontend:**
- Page: `app/(main)/admin/content/page.tsx`

**Query Parameters:**
- `status` - published/pending/flagged/removed

---

### PUT /api/admin/content/:id/moderate
**Purpose:** Moderate content

**Request Body:**
- `action` - approve/reject/remove
- `reason` - Moderation reason

---

### GET /api/admin/reports
**Purpose:** Get content/user reports

**Connected Frontend:**
- Page: `app/(main)/admin/page.tsx` (Line 40-45: RECENT_REPORTS mock)

**Response:**
- Array of reports with type, reason, severity, reporter info

---

### PUT /api/admin/reports/:id/resolve
**Purpose:** Resolve a report

**Request Body:**
- `action` - dismiss/warn/remove_content/ban_user

---

### GET /api/admin/payouts
**Purpose:** Get all pending payouts

**Connected Frontend:**
- Page: `app/(main)/admin/payouts/page.tsx`

---

### PUT /api/admin/payouts/:id/process
**Purpose:** Process payout request

**Request Body:**
- `status` - approved/rejected/completed
- `transactionId` - External transaction ID

---

### GET /api/admin/tiers
**Purpose:** Get platform default tiers

**Connected Frontend:**
- Page: `app/(main)/admin/config/page.tsx`

---

### POST/PUT/DELETE /api/admin/tiers/:id
**Purpose:** Manage platform tiers

---

### POST /api/admin/announcements
**Purpose:** Create platform announcement

**Connected Frontend:**
- Page: `app/(main)/admin/announcements/page.tsx`

**Request Body:**
- `title`, `message`
- `audience` - all/creators/subscribers
- `priority` - info/warning/critical
- `scheduledAt` - Date (optional)

---

# PART 11: USER MODULE

---

## 👤 USER ENDPOINTS

### GET /api/users/me
**Purpose:** Get current user profile

**Connected Frontend:**
- Page: `app/(main)/settings/page.tsx`

---

### PUT /api/users/me
**Purpose:** Update user profile

**Connected Frontend:**
- Page: `app/(main)/settings/page.tsx`

**Request Body:**
- `name` - Display name
- `avatar` - Avatar file
- `notificationPreferences` - Email/push settings
- `theme` - light/dark/system

---

### PUT /api/users/me/password
**Purpose:** Change password

**Connected Frontend:**
- Page: `app/(main)/settings/page.tsx` - Password section

**Request Body:**
- `currentPassword`
- `newPassword`

---

### GET /api/users/history
**Purpose:** Get viewing history

**Connected Frontend:**
- Page: `app/(main)/history/page.tsx`

**Response:**
- Date-grouped list of viewed content with progress

---

### DELETE /api/users/history
**Purpose:** Clear viewing history

**Connected Frontend:**
- Page: `app/(main)/history/page.tsx` - "Clear history" button

---

### GET /api/users/saved
**Purpose:** Get saved/bookmarked content

**Connected Frontend:**
- Page: `app/(main)/saved/page.tsx`

---

### DELETE /api/users/me
**Purpose:** Delete account

**Connected Frontend:**
- Page: `app/(main)/settings/page.tsx` - Delete account button

---

# PART 12: SEARCH API

---

## 🔍 SEARCH ENDPOINTS

### GET /api/search
**Purpose:** Global search

**Connected Frontend:**
- Component: `components/layout/GlobalSearch.tsx`
- Page: `app/(main)/search/page.tsx`

**Query Parameters:**
- `q` - Search query
- `type` - all/creators/content

**Response:**
- `creators` - Matching creators
- `content` - Matching content

---

# PART 13: PUBLIC ENDPOINTS

---

## 🌐 PUBLIC ENDPOINTS

### GET /api/public/tiers
**Purpose:** Get public tier information

**Connected Frontend:**
- Page: `app/(public)/pricing/page.tsx`

---

### GET /api/public/featured
**Purpose:** Get featured creators/content

**Connected Frontend:**
- Page: `app/(public)/page.tsx` (Landing page)

---

# PART 14: ADDITIONAL ENDPOINTS (From Frontend Analysis)

---

## 🔐 GOOGLE OAUTH

### GET /api/auth/google
**Purpose:** Initiate Google OAuth login

**Connected Frontend:**
- Page: `app/(auth)/login/page.tsx` (Line 125-148: Google button)
- Page: `app/(auth)/signup/page.tsx` (Google button)

**Backend Logic:**
1. Redirect to Google OAuth consent screen
2. Include callback URL

---

### GET /api/auth/google/callback
**Purpose:** Handle Google OAuth callback

**Backend Logic:**
1. Exchange code for tokens
2. Get user profile from Google
3. Find or create user
4. Generate JWT tokens
5. Redirect to dashboard with tokens

---

## 🔍 EXPLORE & TRENDING

### GET /api/explore/trending
**Purpose:** Get trending content for explore page

**Connected Frontend:**
- Page: `app/(main)/explore/page.tsx` (Line 21-25: TRENDING_CONTENT mock)

**Query Parameters:**
- `limit` - Number of items (default: 10)
- `period` - day/week/month

**Response:**
- Array of trending content with creator info

---

### GET /api/explore/recent
**Purpose:** Get recently uploaded content

**Connected Frontend:**
- Page: `app/(main)/explore/page.tsx` (Line 27-32: RECENT_UPLOADS mock)

---

### GET /api/categories
**Purpose:** Get all content categories

**Connected Frontend:**
- Page: `app/(main)/explore/page.tsx` (Line 13-19: CATEGORIES)
- Page: `app/(public)/creators/page.tsx` (Category filters)

**Response:**
- Array of { id, name, icon, contentCount }

---

### GET /api/content/by-category/:category
**Purpose:** Get content filtered by category

**Query Parameters:**
- `page`, `limit`, `sort`

---

## 📧 CONTACT / SUPPORT

### POST /api/support/contact
**Purpose:** Submit contact form

**Connected Frontend:**
- Page: `app/(public)/support/page.tsx` (Line 43-65: Contact form)

**Request Body:**
- `firstName` - First name
- `lastName` - Last name  
- `email` - Email address
- `message` - Support message

**Backend Logic:**
1. Validate inputs
2. Create support ticket in database
3. Send notification email to support team
4. Send confirmation email to user
5. Return ticket ID

---

### POST /api/support/chat
**Purpose:** Initiate live chat session

**Connected Frontend:**
- Page: `app/(public)/support/page.tsx` (Line 31: "Start Chat" button)

---

## 📊 EXPORT ENDPOINTS

### GET /api/creators/me/subscribers/export
**Purpose:** Export subscriber list as CSV

**Connected Frontend:**
- Page: `app/(main)/creator/subscribers/page.tsx` (Line 387: "Export button")

**Backend Logic:**
1. Get all subscribers for creator
2. Generate CSV file
3. Return download stream

**Response:** CSV file download

---

### GET /api/admin/users/export
**Purpose:** Export users list (Admin)

**Connected Frontend:**
- Page: `app/(main)/admin/users/page.tsx` (Export action)

---

## 🚩 REPORT ENDPOINTS

### POST /api/content/:id/report
**Purpose:** Report content for moderation

**Connected Frontend:**
- Content viewer pages (Report option in menu)

**Request Body:**
- `reason` - harassment/copyright/spam/inappropriate/other
- `details` - Additional details (optional)

**Backend Logic:**
1. Create report document
2. Increment content flag count
3. Notify admin if threshold reached
4. Return success

---

### POST /api/users/:id/report
**Purpose:** Report a user

**Request Body:**
- `reason` - impersonation/harassment/spam/other
- `details` - Additional details

---

## 📖 READING PROGRESS

### POST /api/content/:id/progress
**Purpose:** Save reading/watching progress

**Connected Frontend:**
- Component: `components/features/content/PDFViewer.tsx` (Bookmark functionality)
- Component: `components/features/content/VideoPlayer.tsx` (Resume position)

**Request Body:**
- `progress` - Percentage or page number
- `position` - Timestamp or page

**Backend Logic:**
1. Update or create progress document for user+content
2. Return success

---

### GET /api/users/me/progress
**Purpose:** Get all content progress for user

**Connected Frontend:**
- Page: `app/(main)/dashboard/page.tsx` (Continue watching section)

**Response:**
- Array of { contentId, progress, position, lastViewed }

---

## 📧 EMAIL VERIFICATION

### POST /api/auth/resend-verification
**Purpose:** Resend email verification

**Connected Frontend:**
- Page: `app/(auth)/verify-email/page.tsx` (Line 153: "Resend verification email" button)

**Request Body:**
- `email` - User's email

**Backend Logic:**
1. Find user by email
2. Generate new verification token
3. Send verification email
4. Return success with rate limit info

---

## 🔔 NOTIFICATION PREFERENCES

### GET /api/users/me/notification-preferences
**Purpose:** Get notification preferences

**Connected Frontend:**
- Page: `app/(main)/settings/page.tsx` (Line 269-272: Notification toggles)

**Response:**
- `emailNewContent` - Boolean
- `emailBilling` - Boolean
- `inApp` - Boolean
- `push` - Boolean

---

### PUT /api/users/me/notification-preferences
**Purpose:** Update notification preferences

**Request Body:**
- Same as response fields

---

## 🎯 RECOMMENDATION ENGINE

### GET /api/recommendations/content
**Purpose:** Get personalized content recommendations

**Connected Frontend:**
- Page: `app/(main)/dashboard/page.tsx` (Line 31-36: RECOMMENDED mock)

**Query Parameters:**
- `limit` - Number of items

**Backend Logic:**
1. Analyze user's viewing history
2. Find similar content
3. Filter by subscribed creators
4. Return recommendations

---

### GET /api/recommendations/creators
**Purpose:** Get creator recommendations

**Connected Frontend:**
- Discovery pages, Explore page

**Backend Logic:**
1. Analyze user's subscriptions
2. Find similar creators
3. Exclude already subscribed
4. Return recommendations

---

## 📜 LEGAL PAGES (Static/CMS)

### GET /api/legal/terms
**Purpose:** Get terms of service content

**Connected Frontend:**
- Page: `app/(public)/legal/terms/page.tsx`

---

### GET /api/legal/privacy
**Purpose:** Get privacy policy content

**Connected Frontend:**
- Page: `app/(public)/legal/privacy/page.tsx`

---

## 🏠 LANDING PAGE DATA

### GET /api/public/stats
**Purpose:** Get platform statistics for landing page

**Connected Frontend:**
- Page: `app/(public)/page.tsx` (Social proof section)
- Page: `app/(public)/about/page.tsx` (Line 43-54: Stats section)

**Response:**
- `creatorsCount` - "10K+"
- `usersCount` - "2M+"
- `paidOut` - "$50M+"
- `countries` - "120+"

---

### GET /api/public/testimonials
**Purpose:** Get creator testimonials

**Connected Frontend:**
- Page: `app/(public)/page.tsx` (Testimonials section)

---

# SUMMARY: FRONTEND → BACKEND MAPPING

| Frontend File | Mock Data | API Endpoint Needed |
|--------------|-----------|---------------------|
| `useAuthStore.ts` (L24-30) | Hardcoded user | `GET /api/auth/me` |
| `dashboard/page.tsx` (L14-36) | STATS, WATCHING, NEW_ARRIVALS, RECOMMENDED | `GET /api/content`, `GET /api/users/history`, `GET /api/recommendations/content` |
| `creator/dashboard/page.tsx` (L33-51) | STATS, RECENT_SUBSCRIBERS, ACTIVITY_FEED | `GET /api/analytics/stats`, `GET /api/analytics/subscribers`, `GET /api/analytics/activity` |
| `billing/page.tsx` (L27-36) | SUBSCRIPTIONS, INVOICES | `GET /api/subscriptions/me`, `GET /api/payments/history` |
| `admin/page.tsx` (L32-45) | ADMIN_STATS, RECENT_REPORTS | `GET /api/admin/stats`, `GET /api/admin/reports` |
| `login/page.tsx` (L18-22) | setTimeout mock | `POST /api/auth/login`, `GET /api/auth/google` |
| `content/new/page.tsx` | No submit handler | `POST /api/content`, `POST /api/upload/*` |
| `explore/page.tsx` (L13-32) | CATEGORIES, TRENDING, RECENT | `GET /api/categories`, `GET /api/explore/trending`, `GET /api/explore/recent` |
| `search/page.tsx` (L16-29) | SEARCH_RESULTS mock | `GET /api/search` |
| `support/page.tsx` (L43-65) | No submit handler | `POST /api/support/contact` |
| `GlobalSearch.tsx` (L17-27) | Mock navigation items | `GET /api/search` |
| `VideoPlayer.tsx` | Hardcoded video | `GET /api/content/:id` with mediaUrl |
| `NotificationBell.tsx` | No data | `GET /api/notifications` |
| `about/page.tsx` (L43-54) | Static stats | `GET /api/public/stats` |
| `verify-email/page.tsx` | No resend API | `POST /api/auth/resend-verification` |

---

**TOTAL ENDPOINTS: 85+**
**TOTAL FRONTEND FILES NEEDING INTEGRATION: 56+**
**ALL PAGES COVERED: 100%**

