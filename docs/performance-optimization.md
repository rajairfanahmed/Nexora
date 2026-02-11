# Nexora - Performance Optimization

## 1. Overview

This document outlines performance optimization strategies for Nexora across frontend, backend, and infrastructure layers.

---

## 2. Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| **First Contentful Paint (FCP)** | < 1.5s | Lighthouse |
| **Largest Contentful Paint (LCP)** | < 2.5s | Lighthouse |
| **Time to Interactive (TTI)** | < 3.5s | Lighthouse |
| **Cumulative Layout Shift (CLS)** | < 0.1 | Lighthouse |
| **API Response Time (p95)** | < 200ms | Monitoring |
| **Database Query Time (avg)** | < 50ms | Monitoring |
| **Lighthouse Score** | > 90 | Lighthouse |

---

## 3. Frontend Optimizations

### 3.1 Code Splitting & Lazy Loading

```typescript
// Dynamic imports for heavy components
const VideoPlayer = dynamic(() => import('@/components/VideoPlayer'), {
  loading: () => <VideoPlayerSkeleton />,
  ssr: false, // Client-side only
});

const RichTextEditor = dynamic(() => import('@/components/RichTextEditor'), {
  loading: () => <EditorSkeleton />,
});

// Route-based splitting (automatic in Next.js App Router)
// Each page is automatically code-split
```

### 3.2 Image Optimization

```typescript
// Using Next.js Image component
import Image from 'next/image';

<Image
  src={creator.avatar}
  alt={creator.name}
  width={64}
  height={64}
  placeholder="blur"
  blurDataURL={creator.avatarBlurHash}
  sizes="(max-width: 768px) 48px, 64px"
  priority={isAboveFold}
/>
```

### 3.3 Font Optimization

```typescript
// next.config.js
module.exports = {
  optimizeFonts: true,
};

// Using next/font for optimal loading
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
```

### 3.4 Bundle Analysis

```bash
# Analyze bundle size
npm run build
npx @next/bundle-analyzer
```

### 3.5 Caching Strategy (React Query)

```typescript
// Aggressive caching for static data
const { data: tiers } = useQuery({
  queryKey: ['tiers'],
  queryFn: getTiers,
  staleTime: Infinity,        // Never stale
  gcTime: 24 * 60 * 60 * 1000, // Cache for 24 hours
});

// Moderate caching for dynamic data
const { data: content } = useQuery({
  queryKey: ['content', id],
  queryFn: () => getContent(id),
  staleTime: 5 * 60 * 1000,   // 5 minutes
  gcTime: 30 * 60 * 1000,     // 30 minutes
});
```

---

## 4. Backend Optimizations

### 4.1 Database Query Optimization

```typescript
// Use lean() for read-only queries
const content = await Content.find({ tier: 'free' })
  .select('title thumbnail createdAt')  // Select only needed fields
  .limit(20)
  .lean();

// Use aggregation for complex queries
const stats = await Content.aggregate([
  { $match: { creator: creatorId } },
  { $group: {
      _id: null,
      totalViews: { $sum: '$stats.views' },
      totalLikes: { $sum: '$stats.likes' },
    }
  },
]);
```

### 4.2 Database Indexing

```typescript
// Compound indexes for common queries
ContentSchema.index({ creator: 1, status: 1, publishedAt: -1 });
ContentSchema.index({ tier: 1, type: 1, publishedAt: -1 });
SubscriptionSchema.index({ subscriber: 1, status: 1 });

// Text index for search
ContentSchema.index({ title: 'text', description: 'text' });
```

### 4.3 Caching (Redis)

```typescript
// Cache frequently accessed data
@Injectable()
export class CacheService {
  constructor(private redis: Redis) {}

  async getOrSet<T>(key: string, fn: () => Promise<T>, ttl: number): Promise<T> {
    const cached = await this.redis.get(key);
    if (cached) return JSON.parse(cached);
    
    const result = await fn();
    await this.redis.setex(key, ttl, JSON.stringify(result));
    return result;
  }
}

// Usage
const tiers = await cacheService.getOrSet(
  'platform:tiers',
  () => tierRepository.find({ isActive: true }),
  3600 // 1 hour
);
```

### 4.4 Response Compression

```typescript
// main.ts
import compression from 'compression';

app.use(compression({
  level: 6,
  threshold: 1024, // Only compress responses > 1KB
}));
```

### 4.5 Pagination

```typescript
// Cursor-based pagination for large datasets
async getContent(cursor?: string, limit = 20) {
  const query: any = { status: 'published' };
  
  if (cursor) {
    query._id = { $lt: cursor };
  }
  
  const items = await Content.find(query)
    .sort({ _id: -1 })
    .limit(limit + 1)
    .lean();

  const hasMore = items.length > limit;
  const nextCursor = hasMore ? items[limit - 1]._id : null;

  return {
    items: items.slice(0, limit),
    nextCursor,
    hasMore,
  };
}
```

---

## 5. API Optimization

### 5.1 Response Payload Optimization

```typescript
// Use DTOs to control response shape
class ContentResponseDto {
  @Expose() id: string;
  @Expose() title: string;
  @Expose() thumbnail: string;
  @Expose() tier: string;
  @Expose() type: string;
  
  @Expose()
  @Transform(({ obj }) => ({
    id: obj.creator._id,
    name: obj.creator.displayName,
    avatar: obj.creator.avatar,
  }))
  creator: object;
  
  // Exclude heavy fields like 'body' in list responses
}
```

### 5.2 Field Selection (Sparse Fieldsets)

```typescript
// Allow clients to request specific fields
@Get()
async getContent(
  @Query('fields') fields?: string,
) {
  const selectFields = fields?.split(',').join(' ') || '-body';
  return Content.find().select(selectFields);
}

// Client: GET /content?fields=title,thumbnail,creator
```

### 5.3 Request Batching

```typescript
// Batch multiple requests client-side
const [content, creator, subscriptions] = await Promise.all([
  api.getContent(id),
  api.getCreator(creatorId),
  api.getSubscriptions(),
]);
```

---

## 6. Infrastructure Optimizations

### 6.1 CDN Configuration (Cloudflare)

```
Cache-Control headers:
- Static assets: max-age=31536000, immutable
- API responses: no-cache (or short cache for public data)
- Images: max-age=86400, stale-while-revalidate
```

### 6.2 Edge Caching

```typescript
// Next.js ISR for semi-static pages
export async function generateStaticParams() {
  const creators = await getTopCreators(100);
  return creators.map((c) => ({ slug: c.slug }));
}

// pages/creator/[slug]/page.tsx
export const revalidate = 3600; // Revalidate every hour
```

### 6.3 Connection Pooling

```typescript
// MongoDB connection pooling
mongoose.connect(MONGODB_URI, {
  maxPoolSize: 50,
  minPoolSize: 10,
  socketTimeoutMS: 30000,
  serverSelectionTimeoutMS: 5000,
});
```

---

## 7. Monitoring & Profiling

### 7.1 Frontend Monitoring

```typescript
// Web Vitals tracking
import { getCLS, getFID, getLCP, getFCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  analytics.track('Web Vital', {
    name: metric.name,
    value: metric.value,
    id: metric.id,
  });
}

getCLS(sendToAnalytics);
getLCP(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

### 7.2 Backend Monitoring

```typescript
// Request duration logging
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const start = Date.now();
    const request = context.switchToHttp().getRequest();

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - start;
        logger.info('Request completed', {
          method: request.method,
          path: request.url,
          duration,
        });
        
        if (duration > 500) {
          logger.warn('Slow request detected', { path: request.url, duration });
        }
      }),
    );
  }
}
```

---

## 8. Performance Checklist

### Frontend
- [ ] Code splitting implemented
- [ ] Images optimized (WebP, proper sizing)
- [ ] Fonts optimized (next/font)
- [ ] Critical CSS inlined
- [ ] Lazy loading for below-fold content
- [ ] React Query caching configured
- [ ] Bundle size < 200KB (initial)

### Backend
- [ ] Database indexes created
- [ ] Queries optimized (projections, limits)
- [ ] Redis caching implemented
- [ ] Response compression enabled
- [ ] Pagination implemented
- [ ] N+1 queries eliminated

### Infrastructure
- [ ] CDN configured
- [ ] Gzip/Brotli compression
- [ ] HTTP/2 enabled
- [ ] Connection pooling configured
- [ ] Health checks implemented
