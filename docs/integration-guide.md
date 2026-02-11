# Nexora - Frontend-Backend Integration Guide

Complete step-by-step guide to connect frontend with backend API.

---

# 🔴 CURRENT STATUS

## Backend: ✅ COMPLETE
| Module | Status |
|--------|--------|
| Auth | ✅ Complete |
| Content | ✅ Complete |
| Creators | ✅ Complete |
| Subscriptions | ✅ Complete |
| Payments | ✅ Complete |
| Upload | ✅ Complete |
| Analytics | ✅ Complete |
| Notifications | ✅ Complete |
| Admin | ✅ Complete |
| Users | ✅ Complete |
| Explore | ✅ Complete |
| Search | ✅ Complete |
| Categories | ✅ Complete |
| Recommendations | ✅ Complete |
| Support | ✅ Complete |
| Legal | ✅ Complete |
| Public (testimonials/stats) | ✅ Complete (static for testimonials - acceptable) |

**Total: 35+ backend modules implemented**

---

## Frontend: ❌ NO API INTEGRATION

| What Exists | What's Missing |
|-------------|----------------|
| 56 Pages (UI Complete) | API Client (axios/fetch) |
| 92 Components | React Query Hooks |
| Zustand Stores (mock data) | API Service Functions |
| WebSocket hook (disabled) | Error Handling |
| Beautiful Cinematic UI | Loading States (real) |

---

# PHASE 1: CREATE API CLIENT

## Step 1.1: Install Dependencies

```bash
cd frontend
npm install axios @tanstack/react-query
```

---

## Step 1.2: Create API Client

**File:** `frontend/lib/api/client.ts`

```typescript
import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Create axios instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor - add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle 401 and refresh token
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post(`${API_URL}/api/auth/refresh`, {
          refreshToken,
        });
        
        localStorage.setItem('accessToken', data.data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`;
        
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed - clear tokens and redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
```

---

## Step 1.3: Create React Query Provider

**File:** `frontend/providers/QueryProvider.tsx`

```typescript
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

---

## Step 1.4: Add Provider to Layout

**File:** `frontend/app/layout.tsx`

Add `QueryProvider` wrapper around children.

---

# PHASE 2: CREATE API SERVICE FILES

## Step 2.1: Auth Service

**File:** `frontend/lib/api/services/auth.service.ts`

```typescript
import apiClient from '../client';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'creator';
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    avatar?: string;
  };
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  login: async (data: LoginDto): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', data);
    return response.data.data;
  },

  register: async (data: RegisterDto): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', data);
    return response.data.data;
  },

  me: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data.data;
  },

  logout: async () => {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  forgotPassword: async (email: string) => {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (token: string, password: string) => {
    const response = await apiClient.post('/auth/reset-password', { token, password });
    return response.data;
  },

  resendVerification: async (email: string) => {
    const response = await apiClient.post('/auth/resend-verification', { email });
    return response.data;
  },
};
```

---

## Step 2.2: Content Service

**File:** `frontend/lib/api/services/content.service.ts`

```typescript
import apiClient from '../client';

export interface ContentFilters {
  page?: number;
  limit?: number;
  type?: 'video' | 'article' | 'audio' | 'file';
  creatorId?: string;
  tier?: string;
  status?: 'published' | 'draft' | 'scheduled';
  sort?: 'newest' | 'popular' | 'trending';
  search?: string;
}

export const contentService = {
  getAll: async (filters: ContentFilters = {}) => {
    const response = await apiClient.get('/content', { params: filters });
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get(`/content/${id}`);
    return response.data.data;
  },

  create: async (data: FormData) => {
    const response = await apiClient.post('/content', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  update: async (id: string, data: FormData) => {
    const response = await apiClient.put(`/content/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(`/content/${id}`);
  },

  like: async (id: string) => {
    const response = await apiClient.post(`/content/${id}/like`);
    return response.data.data;
  },

  save: async (id: string) => {
    const response = await apiClient.post(`/content/${id}/save`);
    return response.data.data;
  },

  trackView: async (id: string, duration?: number) => {
    await apiClient.post(`/content/${id}/view`, { duration });
  },

  saveProgress: async (id: string, progress: number, position: number) => {
    await apiClient.post(`/content/${id}/progress`, { progress, position });
  },

  getComments: async (id: string, page = 1) => {
    const response = await apiClient.get(`/content/${id}/comments`, { params: { page } });
    return response.data.data;
  },

  addComment: async (id: string, text: string, parentId?: string) => {
    const response = await apiClient.post(`/content/${id}/comment`, { text, parentId });
    return response.data.data;
  },

  report: async (id: string, reason: string, details?: string) => {
    await apiClient.post(`/content/${id}/report`, { reason, details });
  },
};
```

---

## Step 2.3: Create All Other Services

Create similar service files for:

**Files to create:**
- `frontend/lib/api/services/creators.service.ts`
- `frontend/lib/api/services/subscriptions.service.ts`
- `frontend/lib/api/services/payments.service.ts`
- `frontend/lib/api/services/notifications.service.ts`
- `frontend/lib/api/services/analytics.service.ts`
- `frontend/lib/api/services/admin.service.ts`
- `frontend/lib/api/services/users.service.ts`
- `frontend/lib/api/services/explore.service.ts`
- `frontend/lib/api/services/search.service.ts`
- `frontend/lib/api/services/upload.service.ts`
- `frontend/lib/api/services/public.service.ts`

**Index file:** `frontend/lib/api/services/index.ts`

```typescript
export * from './auth.service';
export * from './content.service';
export * from './creators.service';
export * from './subscriptions.service';
export * from './payments.service';
export * from './notifications.service';
export * from './analytics.service';
export * from './admin.service';
export * from './users.service';
export * from './explore.service';
export * from './search.service';
export * from './upload.service';
export * from './public.service';
```

---

# PHASE 3: CREATE REACT QUERY HOOKS

## Step 3.1: Auth Hooks

**File:** `frontend/hooks/useAuth.ts`

```typescript
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService, LoginDto, RegisterDto } from '@/lib/api/services/auth.service';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function useAuth() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { setUser, setIsAuthenticated, logout: clearStore } = useAuthStore();

  // Get current user
  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: authService.me,
    retry: false,
    staleTime: Infinity,
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      setUser(data.user);
      setIsAuthenticated(true);
      queryClient.setQueryData(['auth', 'me'], data.user);
      toast.success('Welcome back!');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Login failed');
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      setUser(data.user);
      setIsAuthenticated(true);
      queryClient.setQueryData(['auth', 'me'], data.user);
      toast.success('Account created successfully!');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Registration failed');
    },
  });

  // Logout
  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      clearStore();
      queryClient.clear();
      router.push('/login');
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutate,
    isRegistering: registerMutation.isPending,
    logout,
  };
}
```

---

## Step 3.2: Content Hooks

**File:** `frontend/hooks/useContent.ts`

```typescript
import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { contentService, ContentFilters } from '@/lib/api/services/content.service';
import { toast } from 'sonner';

export function useContent(filters: ContentFilters = {}) {
  return useQuery({
    queryKey: ['content', filters],
    queryFn: () => contentService.getAll(filters),
  });
}

export function useContentById(id: string) {
  return useQuery({
    queryKey: ['content', id],
    queryFn: () => contentService.getById(id),
    enabled: !!id,
  });
}

export function useCreateContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: contentService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
      toast.success('Content published successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create content');
    },
  });
}

export function useLikeContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: contentService.like,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['content', id] });
    },
  });
}

export function useSaveContent() {
  return useMutation({
    mutationFn: contentService.save,
    onSuccess: () => {
      toast.success('Content saved!');
    },
  });
}

export function useContentComments(contentId: string) {
  return useInfiniteQuery({
    queryKey: ['content', contentId, 'comments'],
    queryFn: ({ pageParam = 1 }) => contentService.getComments(contentId, pageParam),
    getNextPageParam: (lastPage) => lastPage.pagination?.nextPage,
    initialPageParam: 1,
  });
}
```

---

## Step 3.3: Create All Other Hooks

Create similar hook files for:

**Files to create:**
- `frontend/hooks/useCreators.ts`
- `frontend/hooks/useSubscriptions.ts`
- `frontend/hooks/usePayments.ts`
- `frontend/hooks/useNotifications.ts`
- `frontend/hooks/useAnalytics.ts`
- `frontend/hooks/useAdmin.ts`
- `frontend/hooks/useExplore.ts`
- `frontend/hooks/useSearch.ts`

---

# PHASE 4: UPDATE AUTH STORE

**File:** `frontend/store/useAuthStore.ts` (UPDATE)

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'creator' | 'admin';
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setIsAuthenticated: (value: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user }),
      setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
```

---

# PHASE 5: UPDATE PAGES TO USE REAL DATA

## Step 5.1: Login Page

**File:** `frontend/app/(auth)/login/page.tsx`

Replace mock `setTimeout` with real API call:

```typescript
// Before (mock):
const handleSubmit = () => {
  setTimeout(() => {
    // mock login
  }, 1000);
};

// After (real):
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const { login, isLoggingIn } = useAuth();
  
  const handleSubmit = (data: LoginDto) => {
    login(data);
  };
  
  // Use isLoggingIn for loading state
}
```

---

## Step 5.2: Dashboard Page

**File:** `frontend/app/(main)/dashboard/page.tsx`

Replace mock arrays with API hooks:

```typescript
// Before (mock):
const STATS = [/*...*/];
const NEW_ARRIVALS = [/*...*/];

// After (real):
import { useContent } from '@/hooks/useContent';
import { useExplore } from '@/hooks/useExplore';

export default function DashboardPage() {
  const { data: newArrivals, isLoading } = useContent({ sort: 'newest', limit: 10 });
  const { data: recommended } = useExplore({ type: 'recommended' });
  
  if (isLoading) return <DashboardSkeleton />;
  
  // Use real data instead of mock arrays
}
```

---

## Step 5.3: Creator Dashboard

**File:** `frontend/app/(main)/creator/dashboard/page.tsx`

```typescript
import { useAnalytics } from '@/hooks/useAnalytics';

export default function CreatorDashboard() {
  const { data: stats } = useAnalytics.useStats();
  const { data: subscribers } = useAnalytics.useRecentSubscribers();
  const { data: activity } = useAnalytics.useActivityFeed();
  
  // ...
}
```

---

## Step 5.4: Billing Page

**File:** `frontend/app/(main)/billing/page.tsx`

```typescript
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { usePayments } from '@/hooks/usePayments';

export default function BillingPage() {
  const { data: subscriptions } = useSubscriptions();
  const { data: payments } = usePayments.useHistory();
  
  // Replace SUBSCRIPTIONS and INVOICES mock arrays
}
```

---

# PHASE 6: FILE UPLOAD INTEGRATION

**File:** `frontend/components/ui/FileUpload.tsx`

Update to upload to backend:

```typescript
import { uploadService } from '@/lib/api/services/upload.service';

const handleUpload = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  try {
    setUploading(true);
    setProgress(0);
    
    const result = await uploadService.uploadFile(formData, {
      onUploadProgress: (e) => {
        setProgress(Math.round((e.loaded / e.total) * 100));
      },
    });
    
    onUploadComplete(result.url);
  } catch (error) {
    toast.error('Upload failed');
  } finally {
    setUploading(false);
  }
};
```

---

# PHASE 7: WEBSOCKET CONNECTION

**File:** `frontend/hooks/useSocket.ts`

Enable real-time notifications:

```typescript
import { useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/useAuthStore';

let socket: Socket | null = null;

export function useSocket() {
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      const token = localStorage.getItem('accessToken');
      
      socket = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001', {
        auth: { token },
      });

      socket.on('notification:new', (notification) => {
        // Handle new notification
        toast.info(notification.title);
      });

      socket.on('connect_error', (error) => {
        console.error('Socket error:', error);
      });

      return () => {
        socket?.disconnect();
      };
    }
  }, [isAuthenticated, user]);

  return socket;
}
```

---

# PHASE 8: PROTECTED ROUTE UPDATE

**File:** `frontend/components/features/auth/ProtectedRoute.tsx`

Update to use real auth check:

```typescript
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export function ProtectedRoute({ children, requiredRole }: Props) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
    
    if (requiredRole && user?.role !== requiredRole) {
      router.push('/unauthorized');
    }
  }, [isLoading, isAuthenticated, user, requiredRole]);

  if (isLoading) return <LoadingScreen />;
  
  if (!isAuthenticated) return null;
  
  return children;
}
```

---

# INTEGRATION CHECKLIST

## Files to Create:
- [ ] `frontend/lib/api/client.ts`
- [ ] `frontend/lib/api/services/*.ts` (13 service files)
- [ ] `frontend/hooks/useAuth.ts`
- [ ] `frontend/hooks/useContent.ts`
- [ ] `frontend/hooks/useCreators.ts`
- [ ] `frontend/hooks/useSubscriptions.ts`
- [ ] `frontend/hooks/usePayments.ts`
- [ ] `frontend/hooks/useNotifications.ts`
- [ ] `frontend/hooks/useAnalytics.ts`
- [ ] `frontend/hooks/useAdmin.ts`
- [ ] `frontend/hooks/useExplore.ts`
- [ ] `frontend/hooks/useSearch.ts`
- [ ] `frontend/providers/QueryProvider.tsx`

## Files to Update:
- [ ] `frontend/app/layout.tsx` - Add QueryProvider
- [ ] `frontend/store/useAuthStore.ts` - Remove mock data
- [ ] `frontend/app/(auth)/login/page.tsx` - Use useAuth hook
- [ ] `frontend/app/(auth)/signup/page.tsx` - Use useAuth hook
- [ ] `frontend/app/(main)/dashboard/page.tsx` - Use useContent hook
- [ ] `frontend/app/(main)/creator/dashboard/page.tsx` - Use useAnalytics
- [ ] `frontend/app/(main)/billing/page.tsx` - Use subscriptions/payments hooks
- [ ] `frontend/app/(main)/admin/page.tsx` - Use admin hooks
- [ ] `frontend/app/(main)/explore/page.tsx` - Use explore hooks
- [ ] `frontend/app/(main)/search/page.tsx` - Use search hook
- [ ] All other pages with mock data...

## Environment Variables:
```env
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

---

# TESTING INTEGRATION

## Step 1: Start Backend
```bash
cd backend/nexora-app
npm run start:dev
```

## Step 2: Start Frontend
```bash
cd frontend
npm run dev
```

## Step 3: Test Flow
1. Register new user → Check MongoDB for user
2. Login → Check tokens in localStorage
3. View dashboard → Check API calls in Network tab
4. Create content → Check file in R2, content in MongoDB
5. Subscribe → Check Stripe dashboard

---

# ESTIMATED EFFORT

| Phase | Files | Time |
|-------|-------|------|
| Phase 1: API Client | 2 | 30 min |
| Phase 2: Services | 13 | 2 hours |
| Phase 3: Hooks | 10 | 2 hours |
| Phase 4: Update Store | 1 | 15 min |
| Phase 5: Update Pages | 20+ | 4 hours |
| Phase 6: File Upload | 1 | 30 min |
| Phase 7: WebSocket | 1 | 30 min |
| Phase 8: Protected Route | 1 | 15 min |
| Testing | - | 2 hours |

**Total: ~12 hours**

---

# NOTE ON TESTIMONIALS

The testimonials endpoint (`/api/public/testimonials`) intentionally uses static data as noted in the code comment:

```typescript
// In production, this could come from a CMS or dedicated testimonials collection
// For now, returning static testimonials
```

This is **acceptable** because:
1. Testimonials rarely change
2. Could be moved to CMS later
3. Static data is fine for launch

To make dynamic later, create a `Testimonial` schema and admin UI to manage them.
