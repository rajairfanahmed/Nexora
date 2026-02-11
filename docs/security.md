# Nexora - Security Documentation

## 1. Overview

This document outlines the security measures, best practices, and compliance considerations for Nexora.

---

## 2. Security Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Security Layers                           │
├─────────────────────────────────────────────────────────────────┤
│  Layer 1: Edge Security (Cloudflare)                            │
│  - DDoS Protection                                               │
│  - WAF (Web Application Firewall)                               │
│  - Bot Detection                                                 │
│  - SSL/TLS Termination                                          │
├─────────────────────────────────────────────────────────────────┤
│  Layer 2: Application Security                                   │
│  - Authentication (JWT)                                          │
│  - Authorization (RBAC)                                          │
│  - Input Validation                                              │
│  - Rate Limiting                                                 │
├─────────────────────────────────────────────────────────────────┤
│  Layer 3: Data Security                                          │
│  - Encryption at Rest                                            │
│  - Encryption in Transit                                         │
│  - Secure Credential Storage                                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Authentication

### 3.1 JWT Token Strategy

```typescript
// Token Configuration
{
  accessToken: {
    expiresIn: '15m',      // Short-lived
    algorithm: 'HS256',
    secret: process.env.JWT_SECRET
  },
  refreshToken: {
    expiresIn: '7d',       // Longer-lived
    algorithm: 'HS256',
    secret: process.env.JWT_REFRESH_SECRET
  }
}
```

### 3.2 Password Security

```typescript
// Password hashing with bcrypt
const SALT_ROUNDS = 12;

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
```

### 3.3 Password Requirements

| Requirement | Value |
|-------------|-------|
| Minimum Length | 8 characters |
| Uppercase | At least 1 |
| Lowercase | At least 1 |
| Number | At least 1 |
| Special Character | Recommended |

### 3.4 OAuth 2.0 (Google)

```typescript
// Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback',
  scope: ['email', 'profile']
}, async (accessToken, refreshToken, profile, done) => {
  // Verify and create/update user
}));
```

---

## 4. Authorization (RBAC)

### 4.1 User Roles

| Role | Permissions |
|------|-------------|
| **Subscriber** | View content, manage subscriptions, like/save |
| **Creator** | All subscriber + create/edit content, view analytics |
| **Admin** | All permissions + user management, moderation |

### 4.2 Permission Matrix

| Resource | Subscriber | Creator | Admin |
|----------|-----------|---------|-------|
| View public content | ✅ | ✅ | ✅ |
| View paid content | ✅ (if subscribed) | ✅ | ✅ |
| Create content | ❌ | ✅ | ✅ |
| Edit own content | ❌ | ✅ | ✅ |
| Delete content | ❌ | Own only | ✅ |
| View analytics | ❌ | Own only | ✅ |
| Manage users | ❌ | ❌ | ✅ |
| Platform config | ❌ | ❌ | ✅ |

### 4.3 Guard Implementation

```typescript
// roles.guard.ts
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles) return true;
    
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.role === role);
  }
}
```

---

## 5. Input Validation & Sanitization

### 5.1 Validation Pipeline

```typescript
// Validation with class-validator
export class CreateContentDto {
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  title: string;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string;

  @IsEnum(['video', 'article', 'audio', 'image', 'code', 'pdf'])
  type: string;

  @IsEnum(['free', 'basic', 'pro', 'premium'])
  tier: string;

  @IsArray()
  @IsString({ each: true })
  @MaxLength(50, { each: true })
  @ArrayMaxSize(10)
  @IsOptional()
  tags?: string[];
}
```

### 5.2 Sanitization

```typescript
// HTML sanitization for article content
import DOMPurify from 'isomorphic-dompurify';

function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['p', 'b', 'i', 'em', 'strong', 'a', 'h1', 'h2', 'h3', 'ul', 'ol', 'li', 'code', 'pre'],
    ALLOWED_ATTR: ['href', 'class'],
  });
}
```

### 5.3 MongoDB Injection Prevention

```typescript
// Mongoose automatically sanitizes inputs
// Additional validation for query parameters
import mongoSanitize from 'express-mongo-sanitize';

app.use(mongoSanitize()); // Removes $ and . from req.body, req.query, req.params
```

---

## 6. Rate Limiting

### 6.1 Configuration

```typescript
// Rate limiting with @nestjs/throttler
@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000,  // 1 second
        limit: 3,   // 3 requests per second
      },
      {
        name: 'medium',
        ttl: 60000, // 1 minute
        limit: 60,  // 60 requests per minute
      },
      {
        name: 'long',
        ttl: 3600000, // 1 hour
        limit: 1000,  // 1000 requests per hour
      },
    ]),
  ],
})
```

### 6.2 Endpoint-Specific Limits

| Endpoint Type | Limit |
|---------------|-------|
| Auth (login, register) | 5/minute |
| API (authenticated) | 120/minute |
| Upload | 10/minute |
| Webhook | No limit (validated) |

---

## 7. Data Encryption

### 7.1 Encryption at Rest

| Data | Encryption |
|------|------------|
| Database | MongoDB Atlas encryption (AES-256) |
| File Storage | Cloudflare R2 encryption |
| Backups | Encrypted snapshots |

### 7.2 Encryption in Transit

- TLS 1.3 for all connections
- HTTPS enforced (HSTS)
- Encrypted database connections (SSL)

### 7.3 Sensitive Data Handling

```typescript
// Never log sensitive data
logger.info('User logged in', { 
  userId: user.id,
  email: maskEmail(user.email), // j***@example.com
  // NEVER: password, tokens, etc.
});

// Mask sensitive fields in responses
function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  return `${local[0]}***@${domain}`;
}
```

---

## 8. Security Headers

```typescript
// helmet.config.ts
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://js.stripe.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.stripe.com"],
      frameSrc: ["https://js.stripe.com"],
    },
  },
  crossOriginEmbedderPolicy: false, // Allow embeds
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
}));
```

---

## 9. CORS Configuration

```typescript
// cors.config.ts
app.enableCors({
  origin: [
    'https://nexora.app',
    'https://www.nexora.app',
    'https://staging.nexora.app',
    process.env.NODE_ENV === 'development' && 'http://localhost:3000',
  ].filter(Boolean),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400, // 24 hours
});
```

---

## 10. Stripe Security

### 10.1 Webhook Verification

```typescript
// stripe.webhook.ts
async handleWebhook(req: RawBodyRequest, signature: string) {
  const event = stripe.webhooks.constructEvent(
    req.rawBody,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET
  );
  
  // Process verified event
}
```

### 10.2 Client-Side Security

- Use Stripe Elements (PCI compliant)
- Never handle raw card data
- Use Stripe Checkout for sensitive flows

---

## 11. File Upload Security

```typescript
// upload.config.ts
const uploadConfig = {
  maxFileSize: 100 * 1024 * 1024, // 100MB
  allowedMimeTypes: {
    video: ['video/mp4', 'video/webm', 'video/quicktime'],
    image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    audio: ['audio/mpeg', 'audio/wav', 'audio/mp4'],
    document: ['application/pdf'],
    archive: ['application/zip'],
  },
  scanForMalware: true, // ClamAV or similar
};

// Validate file type by magic bytes, not extension
import fileType from 'file-type';

async function validateFile(buffer: Buffer, expectedType: string) {
  const type = await fileType.fromBuffer(buffer);
  if (!type || !uploadConfig.allowedMimeTypes[expectedType].includes(type.mime)) {
    throw new BadRequestException('Invalid file type');
  }
}
```

---

## 12. Logging & Audit

### 12.1 Security Events to Log

| Event | Severity | Details Logged |
|-------|----------|----------------|
| Login Success | Info | userId, IP, userAgent |
| Login Failure | Warn | email attempt, IP, reason |
| Password Change | Info | userId, IP |
| Role Change | Warn | userId, oldRole, newRole, changedBy |
| Content Deletion | Info | contentId, deletedBy |
| User Suspension | Warn | userId, reason, suspendedBy |
| Payment Event | Info | userId, amount, status |

### 12.2 Audit Log Schema

```typescript
const AuditLogSchema = new Schema({
  action: String,          // 'user.login', 'content.delete', etc.
  actor: ObjectId,         // Who performed the action
  target: ObjectId,        // What was affected
  targetType: String,      // 'User', 'Content', etc.
  changes: Mixed,          // Before/after for updates
  ip: String,
  userAgent: String,
  timestamp: Date,
});
```

---

## 13. Incident Response

### 13.1 Response Procedure

1. **Detect**: Automated alerts or manual discovery
2. **Contain**: Isolate affected systems
3. **Investigate**: Analyze logs and impact
4. **Remediate**: Apply fixes
5. **Recover**: Restore services
6. **Review**: Post-incident analysis

### 13.2 Contact Points

| Role | Contact |
|------|---------|
| Security Lead | security@nexora.app |
| On-Call Engineer | PagerDuty rotation |
| Cloud Provider | MongoDB Atlas / Railway support |

---

## 14. Security Checklist

- [ ] All secrets in environment variables (not code)
- [ ] HTTPS enforced everywhere
- [ ] JWT tokens with short expiry
- [ ] Password hashing with bcrypt (12+ rounds)
- [ ] Input validation on all endpoints
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Security headers (Helmet.js)
- [ ] SQL/NoSQL injection prevention
- [ ] XSS prevention (sanitization)
- [ ] CSRF tokens for forms
- [ ] File upload validation
- [ ] Audit logging enabled
- [ ] Error messages don't leak sensitive info
- [ ] Dependencies regularly updated
- [ ] Security scans in CI/CD (npm audit)
