# Nexora - Third-Party Libraries

## 1. Overview

This document lists all third-party libraries used in Nexora, organized by layer and purpose.

---

## 2. Frontend Libraries

### 2.1 Core Framework

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **Next.js** | ^14.0.0 | React framework with App Router | MIT |
| **React** | ^18.2.0 | UI library | MIT |
| **React DOM** | ^18.2.0 | React DOM renderer | MIT |
| **TypeScript** | ^5.3.0 | Type safety | Apache-2.0 |

### 2.2 Styling & UI

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **Tailwind CSS** | ^3.4.0 | Utility-first CSS | MIT |
| **Framer Motion** | ^10.16.0 | Animations | MIT |
| **Lucide React** | ^0.300.0 | Icon library | ISC |
| **clsx** | ^2.0.0 | Conditional classnames | MIT |
| **tailwind-merge** | ^2.2.0 | Merge Tailwind classes | MIT |
| **class-variance-authority** | ^0.7.0 | Variant styling | Apache-2.0 |

### 2.3 State Management

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **Zustand** | ^4.4.0 | Global state management | MIT |
| **@tanstack/react-query** | ^5.17.0 | Server state & caching | MIT |

### 2.4 Forms & Validation

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **React Hook Form** | ^7.49.0 | Form handling | MIT |
| **@hookform/resolvers** | ^3.3.0 | Validation resolvers | MIT |
| **Zod** | ^3.22.0 | Schema validation | MIT |

### 2.5 Authentication

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **NextAuth.js** | ^5.0.0 | Authentication | ISC |
| **@auth/prisma-adapter** | ^1.0.0 | Auth adapter | ISC |

### 2.6 Utilities

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **date-fns** | ^3.0.0 | Date manipulation | MIT |
| **axios** | ^1.6.0 | HTTP client | MIT |
| **lodash-es** | ^4.17.0 | Utility functions | MIT |
| **nanoid** | ^5.0.0 | ID generation | MIT |

### 2.7 Media & Content

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **react-player** | ^2.14.0 | Video player | MIT |
| **react-markdown** | ^9.0.0 | Markdown rendering | MIT |
| **rehype-highlight** | ^7.0.0 | Syntax highlighting | MIT |
| **sharp** | ^0.33.0 | Image optimization | Apache-2.0 |

### 2.8 Payments

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@stripe/stripe-js** | ^2.3.0 | Stripe client SDK | MIT |
| **@stripe/react-stripe-js** | ^2.4.0 | Stripe React components | MIT |

---

## 3. Backend Libraries

### 3.1 Core Framework

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **NestJS** | ^10.3.0 | Backend framework | MIT |
| **@nestjs/common** | ^10.3.0 | Core decorators & utilities | MIT |
| **@nestjs/core** | ^10.3.0 | Core module | MIT |
| **@nestjs/platform-express** | ^10.3.0 | Express adapter | MIT |
| **TypeScript** | ^5.3.0 | Type safety | Apache-2.0 |

### 3.2 Database

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **Mongoose** | ^8.0.0 | MongoDB ODM | MIT |
| **@nestjs/mongoose** | ^10.0.0 | NestJS Mongoose module | MIT |

### 3.3 Authentication & Security

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@nestjs/passport** | ^10.0.0 | Auth module | MIT |
| **passport** | ^0.7.0 | Auth middleware | MIT |
| **passport-jwt** | ^4.0.0 | JWT strategy | MIT |
| **passport-google-oauth20** | ^2.0.0 | Google OAuth | MIT |
| **@nestjs/jwt** | ^10.2.0 | JWT utilities | MIT |
| **bcrypt** | ^5.1.0 | Password hashing | MIT |
| **helmet** | ^7.1.0 | Security headers | MIT |

### 3.4 Validation

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **class-validator** | ^0.14.0 | DTO validation | MIT |
| **class-transformer** | ^0.5.0 | Object transformation | MIT |

### 3.5 Payments

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **stripe** | ^14.11.0 | Stripe Node.js SDK | MIT |

### 3.6 File Storage

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@aws-sdk/client-s3** | ^3.490.0 | S3/R2 client | Apache-2.0 |
| **@aws-sdk/s3-request-presigner** | ^3.490.0 | Presigned URLs | Apache-2.0 |
| **multer** | ^1.4.0 | File upload handling | MIT |

### 3.7 Caching & Queues

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@nestjs/cache-manager** | ^2.2.0 | Caching module | MIT |
| **cache-manager** | ^5.3.0 | Cache management | MIT |
| **cache-manager-redis-store** | ^3.0.0 | Redis store | MIT |
| **@nestjs/bull** | ^10.0.0 | Job queue module | MIT |
| **bull** | ^4.12.0 | Redis-based queues | MIT |
| **ioredis** | ^5.3.0 | Redis client | MIT |

### 3.8 Real-time

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@nestjs/websockets** | ^10.3.0 | WebSocket module | MIT |
| **@nestjs/platform-socket.io** | ^10.3.0 | Socket.io adapter | MIT |
| **socket.io** | ^4.7.0 | Real-time engine | MIT |

### 3.9 Email

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@nestjs-modules/mailer** | ^1.10.0 | Email module | MIT |
| **nodemailer** | ^6.9.0 | Email sending | MIT |
| **handlebars** | ^4.7.0 | Email templates | MIT |

### 3.10 Logging & Monitoring

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **winston** | ^3.11.0 | Logging | MIT |
| **@sentry/node** | ^7.91.0 | Error tracking | MIT |

### 3.11 Documentation

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@nestjs/swagger** | ^7.2.0 | API documentation | MIT |
| **swagger-ui-express** | ^5.0.0 | Swagger UI | MIT |

### 3.12 Rate Limiting

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **@nestjs/throttler** | ^5.1.0 | Rate limiting | MIT |

---

## 4. Development Libraries

### 4.1 Testing

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **Jest** | ^29.7.0 | Test runner | MIT |
| **@testing-library/react** | ^14.1.0 | React testing | MIT |
| **@testing-library/jest-dom** | ^6.2.0 | DOM matchers | MIT |
| **Playwright** | ^1.41.0 | E2E testing | Apache-2.0 |
| **supertest** | ^6.3.0 | HTTP testing | MIT |
| **msw** | ^2.1.0 | API mocking | MIT |

### 4.2 Code Quality

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **ESLint** | ^8.56.0 | Linting | MIT |
| **Prettier** | ^3.2.0 | Code formatting | MIT |
| **typescript-eslint** | ^6.18.0 | TS linting | MIT |
| **husky** | ^8.0.0 | Git hooks | MIT |
| **lint-staged** | ^15.2.0 | Staged file linting | MIT |
| **commitlint** | ^18.4.0 | Commit linting | MIT |

### 4.3 Build Tools

| Library | Version | Purpose | License |
|---------|---------|---------|---------|
| **turbo** | ^1.11.0 | Monorepo build | MPL-2.0 |
| **tsx** | ^4.7.0 | TS execution | MIT |
| **tsup** | ^8.0.0 | TS bundler | MIT |

---

## 5. Installation Commands

### 5.1 Frontend Dependencies

```bash
# Core
npm install next react react-dom typescript

# UI & Styling
npm install tailwindcss framer-motion lucide-react clsx tailwind-merge class-variance-authority

# State Management
npm install zustand @tanstack/react-query

# Forms
npm install react-hook-form @hookform/resolvers zod

# Auth
npm install next-auth

# Utilities
npm install date-fns axios lodash-es nanoid

# Media
npm install react-player react-markdown rehype-highlight

# Payments
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### 5.2 Backend Dependencies

```bash
# Core
npm install @nestjs/common @nestjs/core @nestjs/platform-express

# Database
npm install mongoose @nestjs/mongoose

# Auth
npm install @nestjs/passport passport passport-jwt passport-google-oauth20 @nestjs/jwt bcrypt helmet

# Validation
npm install class-validator class-transformer

# Payments
npm install stripe

# Storage
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner multer

# Cache & Queue
npm install @nestjs/cache-manager cache-manager @nestjs/bull bull ioredis

# Real-time
npm install @nestjs/websockets @nestjs/platform-socket.io socket.io

# Email
npm install @nestjs-modules/mailer nodemailer handlebars

# Logging
npm install winston @sentry/node

# Docs
npm install @nestjs/swagger swagger-ui-express

# Rate Limiting
npm install @nestjs/throttler
```

---

## 6. Security Considerations

| Library | Consideration |
|---------|--------------|
| **bcrypt** | Use salt rounds ≥ 12 |
| **stripe** | Never log secret keys |
| **helmet** | Configure CSP properly |
| **passport-jwt** | Use short token expiry |

---

## 7. Update Policy

- **Security patches**: Apply immediately
- **Minor updates**: Monthly review
- **Major updates**: Quarterly evaluation
- **Deprecated libraries**: Plan migration within 6 months
