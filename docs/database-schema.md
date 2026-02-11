# Nexora - Database Schema

## 1. Overview

Nexora uses **MongoDB** with **Mongoose ODM** for data persistence. This document defines all collections, schemas, and relationships.

---

## 2. Collections Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│     Users       │────▶│   Creators      │────▶│    Content      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │                       │
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│ Subscriptions   │     │   Payouts       │     │    Likes        │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │
        ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Payments      │     │ Notifications   │     │    Tiers        │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

---

## 3. Schema Definitions

### 3.1 User Schema

```typescript
// users collection
const UserSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: false, // null for OAuth users
    select: false
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  avatar: {
    type: String,
    default: null
  },
  role: {
    type: String,
    enum: ['admin', 'creator', 'subscriber'],
    default: 'subscriber'
  },
  status: {
    type: String,
    enum: ['active', 'suspended', 'banned', 'pending'],
    default: 'pending'
  },
  emailVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  passwordResetToken: String,
  passwordResetExpires: Date,
  
  // OAuth
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  
  // Stripe
  stripeCustomerId: {
    type: String,
    unique: true,
    sparse: true
  },
  
  // Preferences
  preferences: {
    emailNotifications: { type: Boolean, default: true },
    newContentAlerts: { type: Boolean, default: true },
    marketingEmails: { type: Boolean, default: false }
  },
  
  lastLoginAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1, status: 1 });
UserSchema.index({ createdAt: -1 });
```

---

### 3.2 Creator Schema

```typescript
// creators collection
const CreatorSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  displayName: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    maxlength: 500
  },
  avatar: String,
  coverImage: String,
  
  // Social Links
  socialLinks: {
    website: String,
    twitter: String,
    instagram: String,
    youtube: String,
    tiktok: String
  },
  
  // Creator Plan
  plan: {
    type: String,
    enum: ['starter', 'professional', 'business'],
    default: 'starter'
  },
  planExpiresAt: Date,
  planSubscriptionId: String, // Stripe subscription
  
  // Stats (denormalized for performance)
  stats: {
    subscriberCount: { type: Number, default: 0 },
    contentCount: { type: Number, default: 0 },
    totalViews: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 }
  },
  
  // Payout
  payoutSettings: {
    method: { type: String, enum: ['stripe', 'paypal', 'bank'] },
    stripeAccountId: String,
    paypalEmail: String,
    bankDetails: {
      accountName: String,
      accountNumber: String,
      routingNumber: String,
      bankName: String
    }
  },
  
  // Verification
  isVerified: { type: Boolean, default: false },
  verifiedAt: Date,
  
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes
CreatorSchema.index({ slug: 1 });
CreatorSchema.index({ user: 1 });
CreatorSchema.index({ 'stats.subscriberCount': -1 });
CreatorSchema.index({ status: 1, plan: 1 });
```

---

### 3.3 Content Schema

```typescript
// contents collection
const ContentSchema = new Schema({
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'Creator',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true
  },
  description: {
    type: String,
    maxlength: 2000
  },
  type: {
    type: String,
    enum: ['video', 'article', 'audio', 'image', 'code', 'pdf'],
    required: true
  },
  tier: {
    type: String,
    enum: ['free', 'basic', 'pro', 'premium'],
    default: 'free'
  },
  
  // Media
  mediaUrl: String,
  thumbnailUrl: String,
  
  // For articles
  body: String, // Markdown/HTML content
  
  // For videos/audio
  duration: Number, // seconds
  
  // For files
  fileSize: Number, // bytes
  fileName: String,
  
  // Metadata
  tags: [String],
  category: String,
  
  // Stats (denormalized)
  stats: {
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 }
  },
  
  // Publishing
  status: {
    type: String,
    enum: ['draft', 'published', 'scheduled', 'archived', 'flagged'],
    default: 'draft'
  },
  publishedAt: Date,
  scheduledAt: Date,
  
  // Moderation
  moderationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  moderationNote: String,
  moderatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  moderatedAt: Date,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes
ContentSchema.index({ creator: 1, status: 1 });
ContentSchema.index({ creator: 1, slug: 1 }, { unique: true });
ContentSchema.index({ type: 1, tier: 1 });
ContentSchema.index({ tags: 1 });
ContentSchema.index({ publishedAt: -1 });
ContentSchema.index({ 'stats.views': -1 });

// Text search index
ContentSchema.index({ title: 'text', description: 'text', tags: 'text' });
```

---

### 3.4 Tier Schema (Admin-Configurable)

```typescript
// tiers collection
const TierSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  price: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'usd'
  },
  interval: {
    type: String,
    enum: ['month', 'year'],
    default: 'month'
  },
  features: [String],
  accessLevel: {
    type: Number, // 0=free, 1=basic, 2=pro, 3=premium
    required: true
  },
  stripePriceId: String,
  isActive: {
    type: Boolean,
    default: true
  },
  order: Number, // Display order
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});
```

---

### 3.5 Subscription Schema

```typescript
// subscriptions collection
const SubscriptionSchema = new Schema({
  subscriber: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'Creator',
    required: true
  },
  tier: {
    type: Schema.Types.ObjectId,
    ref: 'Tier',
    required: true
  },
  
  // Stripe
  stripeSubscriptionId: {
    type: String,
    unique: true,
    sparse: true
  },
  
  status: {
    type: String,
    enum: ['active', 'past_due', 'canceled', 'expired', 'trialing'],
    default: 'active'
  },
  
  currentPeriodStart: Date,
  currentPeriodEnd: Date,
  cancelAtPeriodEnd: { type: Boolean, default: false },
  canceledAt: Date,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes
SubscriptionSchema.index({ subscriber: 1, creator: 1 }, { unique: true });
SubscriptionSchema.index({ creator: 1, status: 1 });
SubscriptionSchema.index({ status: 1, currentPeriodEnd: 1 });
```

---

### 3.6 Payment Schema

```typescript
// payments collection
const PaymentSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['subscription', 'creator_plan', 'one_time'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'usd'
  },
  status: {
    type: String,
    enum: ['pending', 'succeeded', 'failed', 'refunded'],
    default: 'pending'
  },
  
  // Stripe
  stripePaymentIntentId: String,
  stripeInvoiceId: String,
  
  // Related entities
  subscription: { type: Schema.Types.ObjectId, ref: 'Subscription' },
  creator: { type: Schema.Types.ObjectId, ref: 'Creator' },
  
  metadata: Schema.Types.Mixed,
  
  createdAt: { type: Date, default: Date.now }
}, {
  timestamps: false
});

// Indexes
PaymentSchema.index({ user: 1, createdAt: -1 });
PaymentSchema.index({ status: 1 });
PaymentSchema.index({ createdAt: -1 });
```

---

### 3.7 Notification Schema

```typescript
// notifications collection
const NotificationSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: [
      'new_subscriber',
      'new_content',
      'payment_received',
      'payment_failed',
      'subscription_expiring',
      'content_approved',
      'content_rejected',
      'announcement'
    ],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  link: String,
  
  // Related entities
  relatedContent: { type: Schema.Types.ObjectId, ref: 'Content' },
  relatedCreator: { type: Schema.Types.ObjectId, ref: 'Creator' },
  relatedUser: { type: Schema.Types.ObjectId, ref: 'User' },
  
  isRead: { type: Boolean, default: false },
  readAt: Date,
  
  createdAt: { type: Date, default: Date.now }
});

// Indexes
NotificationSchema.index({ user: 1, isRead: 1, createdAt: -1 });
NotificationSchema.index({ createdAt: -1 });

// TTL index - delete after 90 days
NotificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 7776000 });
```

---

### 3.8 Like Schema

```typescript
// likes collection
const LikeSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: Schema.Types.ObjectId,
    ref: 'Content',
    required: true
  },
  createdAt: { type: Date, default: Date.now }
});

// Compound unique index
LikeSchema.index({ user: 1, content: 1 }, { unique: true });
LikeSchema.index({ content: 1 });
```

---

### 3.9 View Schema

```typescript
// views collection
const ViewSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User' }, // null for anonymous
  content: {
    type: Schema.Types.ObjectId,
    ref: 'Content',
    required: true
  },
  duration: Number, // Watch/read time in seconds
  completedAt: Date, // null if not completed
  ip: String,
  userAgent: String,
  createdAt: { type: Date, default: Date.now }
});

// Indexes
ViewSchema.index({ content: 1, createdAt: -1 });
ViewSchema.index({ user: 1, content: 1 });

// TTL - clean up after 1 year
ViewSchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 });
```

---

### 3.10 Payout Schema

```typescript
// payouts collection
const PayoutSchema = new Schema({
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'Creator',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'usd'
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  method: {
    type: String,
    enum: ['stripe', 'paypal', 'bank']
  },
  
  // Period covered
  periodStart: Date,
  periodEnd: Date,
  
  // Processing details
  processedAt: Date,
  processedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  transactionId: String,
  failureReason: String,
  
  createdAt: { type: Date, default: Date.now }
});

// Indexes
PayoutSchema.index({ creator: 1, status: 1 });
PayoutSchema.index({ status: 1, createdAt: -1 });
```

---

## 4. Relationships Diagram

```mermaid
erDiagram
    USER ||--o| CREATOR : "has"
    USER ||--o{ SUBSCRIPTION : "has"
    USER ||--o{ PAYMENT : "makes"
    USER ||--o{ NOTIFICATION : "receives"
    USER ||--o{ LIKE : "creates"
    
    CREATOR ||--o{ CONTENT : "publishes"
    CREATOR ||--o{ SUBSCRIPTION : "receives"
    CREATOR ||--o{ PAYOUT : "receives"
    
    CONTENT ||--o{ LIKE : "has"
    CONTENT ||--o{ VIEW : "has"
    
    TIER ||--o{ SUBSCRIPTION : "used_in"
    
    SUBSCRIPTION ||--o{ PAYMENT : "generates"
```

---

## 5. Data Seeding

Default tiers to seed:

```javascript
const defaultTiers = [
  { name: 'Free', slug: 'free', price: 0, accessLevel: 0 },
  { name: 'Basic', slug: 'basic', price: 5, accessLevel: 1 },
  { name: 'Pro', slug: 'pro', price: 15, accessLevel: 2 },
  { name: 'Premium', slug: 'premium', price: 30, accessLevel: 3 }
];
```
