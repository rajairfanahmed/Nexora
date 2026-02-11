# Nexora - Testing Plan

## 1. Overview

This document outlines the testing strategy, frameworks, and best practices for Nexora.

---

## 2. Testing Stack

| Type | Tool | Purpose |
|------|------|---------|
| **Unit Testing** | Jest | Component, function, service testing |
| **Integration Testing** | Jest + Supertest | API endpoint testing |
| **E2E Testing** | Playwright | Full user flow testing |
| **Component Testing** | React Testing Library | React component testing |
| **Coverage** | Istanbul (Jest) | Code coverage reports |
| **Mocking** | MSW (Mock Service Worker) | API mocking |

---

## 3. Testing Pyramid

```
                    ┌────────────┐
                    │    E2E     │  10%
                    │  (Playwright) │
                    └────────────┘
                  ┌────────────────┐
                  │  Integration   │  20%
                  │ (Jest+Supertest)│
                  └────────────────┘
              ┌────────────────────────┐
              │       Unit Tests        │  70%
              │  (Jest + RTL)           │
              └────────────────────────┘
```

---

## 4. Frontend Testing

### 4.1 Unit Tests

```typescript
// components/ui/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when loading', () => {
    render(<Button loading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('applies correct variant styles', () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-secondary');
  });
});
```

### 4.2 Hook Tests

```typescript
// hooks/useAuth.test.tsx
import { renderHook, act } from '@testing-library/react';
import { useAuth } from './useAuth';

describe('useAuth', () => {
  it('returns initial state as not authenticated', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
  });

  it('sets user after login', async () => {
    const { result } = renderHook(() => useAuth());
    
    await act(async () => {
      await result.current.login('test@example.com', 'password');
    });
    
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBeDefined();
  });
});
```

### 4.3 Component Integration Tests

```typescript
// pages/LoginPage.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginPage } from './LoginPage';
import { server } from '@/mocks/server';
import { rest } from 'msw';

describe('LoginPage', () => {
  it('shows error on invalid credentials', async () => {
    server.use(
      rest.post('/api/auth/login', (req, res, ctx) => {
        return res(ctx.status(401), ctx.json({ message: 'Invalid credentials' }));
      })
    );

    render(<LoginPage />);
    
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'wrongpassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });

  it('redirects on successful login', async () => {
    const mockRouter = { push: jest.fn() };
    
    render(<LoginPage />);
    
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'correctpassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => {
      expect(mockRouter.push).toHaveBeenCalledWith('/dashboard');
    });
  });
});
```

---

## 5. Backend Testing

### 5.1 Unit Tests (Services)

```typescript
// modules/auth/auth.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: jest.Mocked<UsersService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn(),
            create: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn(() => 'mock-token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get(UsersService);
  });

  describe('register', () => {
    it('should create a new user', async () => {
      const dto = { email: 'test@example.com', password: 'pass123', name: 'Test' };
      usersService.findByEmail.mockResolvedValue(null);
      usersService.create.mockResolvedValue({ id: '1', ...dto });

      const result = await service.register(dto);

      expect(result.user.email).toBe(dto.email);
      expect(result.accessToken).toBeDefined();
    });

    it('should throw if email exists', async () => {
      usersService.findByEmail.mockResolvedValue({ id: '1', email: 'test@example.com' });

      await expect(service.register({ email: 'test@example.com', password: 'pass', name: 'Test' }))
        .rejects.toThrow('Email already registered');
    });
  });
});
```

### 5.2 Integration Tests (Controllers)

```typescript
// modules/content/content.controller.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../app.module';
import { setupTestDatabase, teardownTestDatabase } from '../test-utils';

describe('ContentController (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    await setupTestDatabase();
    
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // Get auth token
    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'creator@test.com', password: 'password' });
    authToken = loginRes.body.accessToken;
  });

  afterAll(async () => {
    await teardownTestDatabase();
    await app.close();
  });

  describe('POST /content', () => {
    it('should create content for authenticated creator', () => {
      return request(app.getHttpServer())
        .post('/content')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Content',
          type: 'article',
          tier: 'free',
          body: 'Test body content',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.data.title).toBe('Test Content');
        });
    });

    it('should reject unauthenticated request', () => {
      return request(app.getHttpServer())
        .post('/content')
        .send({ title: 'Test' })
        .expect(401);
    });
  });

  describe('GET /content', () => {
    it('should return paginated content list', () => {
      return request(app.getHttpServer())
        .get('/content?page=1&limit=10')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeInstanceOf(Array);
          expect(res.body.meta.page).toBe(1);
        });
    });
  });
});
```

---

## 6. End-to-End Testing (Playwright)

### 6.1 Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### 6.2 E2E Test Examples

```typescript
// e2e/auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('user can register a new account', async ({ page }) => {
    await page.goto('/register');
    
    await page.fill('[name="name"]', 'Test User');
    await page.fill('[name="email"]', `test${Date.now()}@example.com`);
    await page.fill('[name="password"]', 'SecurePass123!');
    await page.fill('[name="confirmPassword"]', 'SecurePass123!');
    
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL(/\/verify-email/);
    await expect(page.getByText('Check your email')).toBeVisible();
  });

  test('user can login with valid credentials', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('[name="email"]', 'existing@example.com');
    await page.fill('[name="password"]', 'password123');
    
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('shows error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('[name="email"]', 'wrong@example.com');
    await page.fill('[name="password"]', 'wrongpassword');
    
    await page.click('button[type="submit"]');
    
    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });
});
```

```typescript
// e2e/subscription.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Subscription Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login as subscriber
    await page.goto('/login');
    await page.fill('[name="email"]', 'subscriber@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/\/dashboard/);
  });

  test('user can subscribe to a creator', async ({ page }) => {
    await page.goto('/creators/john-doe');
    
    await page.click('text=Subscribe');
    await page.click('[data-tier="pro"]');
    
    // Stripe checkout
    await page.waitForURL(/checkout.stripe.com/);
    
    // Fill Stripe test card
    const stripeFrame = page.frameLocator('iframe').first();
    await stripeFrame.locator('[name="cardNumber"]').fill('4242424242424242');
    await stripeFrame.locator('[name="cardExpiry"]').fill('12/30');
    await stripeFrame.locator('[name="cardCvc"]').fill('123');
    
    await page.click('button:has-text("Subscribe")');
    
    await expect(page).toHaveURL(/\/subscription-success/);
  });
});
```

---

## 7. Test Coverage Requirements

| Area | Minimum Coverage |
|------|------------------|
| Backend Services | 80% |
| API Controllers | 70% |
| Frontend Components | 70% |
| Utility Functions | 90% |
| Critical Paths | 100% |

---

## 8. Test Commands

```bash
# Frontend
npm run test              # Run unit tests
npm run test:watch        # Watch mode
npm run test:coverage     # With coverage report

# Backend
npm run test              # Run unit tests
npm run test:e2e          # Run integration tests
npm run test:cov          # With coverage report

# E2E (Playwright)
npm run test:e2e          # Run all E2E tests
npm run test:e2e:ui       # With UI mode
npm run test:e2e:debug    # Debug mode
```

---

## 9. CI Integration

```yaml
# GitHub Actions test job
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run unit tests
        run: npm run test:ci
      
      - name: Run E2E tests
        run: npx playwright test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

---

## 10. Testing Best Practices

### Do's ✅

- Write tests before/alongside code (TDD/BDD)
- Use descriptive test names
- Test edge cases and error scenarios
- Mock external dependencies
- Keep tests independent and isolated
- Use factories for test data

### Don'ts ❌

- Don't test implementation details
- Don't use hard-coded waits (use `waitFor`)
- Don't share state between tests
- Don't test third-party libraries
- Don't ignore flaky tests
