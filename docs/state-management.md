# Nexora - State Management Documentation

## 1. Overview

This document outlines the state management architecture for Nexora, covering local state, global state, and server state management.

---

## 2. State Management Stack

| Type | Library | Purpose |
|------|---------|---------|
| **Global State** | Zustand | UI state, auth, preferences |
| **Server State** | TanStack Query (React Query) | API data caching & sync |
| **Form State** | React Hook Form + Zod | Form handling & validation |
| **Local State** | React useState/useReducer | Component-specific state |
| **Persistence** | LocalStorage / IndexedDB | Offline persistence |

---

## 3. State Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        React Components                      │
├──────────────┬──────────────┬──────────────┬────────────────┤
│  Local State │ Global State │ Server State │   Form State   │
│  (useState)  │  (Zustand)   │ (React Query)│(React Hook Form)│
├──────────────┴──────────────┴──────────────┴────────────────┤
│                     Persistence Layer                        │
│              (LocalStorage / IndexedDB)                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Zustand Stores

### 4.1 Auth Store

```typescript
// stores/authStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  avatar: string | null;
  role: 'admin' | 'creator' | 'subscriber';
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User) => void;
  setTokens: (access: string, refresh: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,
      
      setUser: (user) => set({ user, isAuthenticated: true }),
      
      setTokens: (accessToken, refreshToken) => 
        set({ accessToken, refreshToken }),
      
      logout: () => set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false
      }),
      
      setLoading: (isLoading) => set({ isLoading })
    }),
    {
      name: 'nexora-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);
```

---

### 4.2 UI Store

```typescript
// stores/uiStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // Theme
  theme: 'light' | 'dark' | 'system';
  
  // Modals
  activeModal: string | null;
  modalData: Record<string, unknown>;
  
  // Toast notifications
  toasts: Toast[];
  
  // Actions
  toggleSidebar: () => void;
  collapseSidebar: (collapsed: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  openModal: (modalId: string, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      sidebarOpen: true,
      sidebarCollapsed: false,
      theme: 'system',
      activeModal: null,
      modalData: {},
      toasts: [],
      
      toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
      
      collapseSidebar: (collapsed) => set({ sidebarCollapsed: collapsed }),
      
      setTheme: (theme) => set({ theme }),
      
      openModal: (modalId, data = {}) => 
        set({ activeModal: modalId, modalData: data }),
      
      closeModal: () => set({ activeModal: null, modalData: {} }),
      
      addToast: (toast) => {
        const id = Math.random().toString(36).slice(2);
        set({ toasts: [...get().toasts, { ...toast, id }] });
        
        // Auto-remove after duration
        setTimeout(() => {
          get().removeToast(id);
        }, toast.duration || 5000);
      },
      
      removeToast: (id) => 
        set({ toasts: get().toasts.filter(t => t.id !== id) })
    }),
    {
      name: 'nexora-ui',
      partialize: (state) => ({
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed
      })
    }
  )
);
```

---

### 4.3 Creator Store

```typescript
// stores/creatorStore.ts
import { create } from 'zustand';

interface CreatorProfile {
  id: string;
  slug: string;
  displayName: string;
  bio: string;
  avatar: string;
  plan: 'starter' | 'professional' | 'business';
  stats: {
    subscriberCount: number;
    contentCount: number;
    totalViews: number;
    totalEarnings: number;
  };
}

interface CreatorState {
  profile: CreatorProfile | null;
  isCreator: boolean;
  
  setProfile: (profile: CreatorProfile) => void;
  updateStats: (stats: Partial<CreatorProfile['stats']>) => void;
  clearProfile: () => void;
}

export const useCreatorStore = create<CreatorState>((set, get) => ({
  profile: null,
  isCreator: false,
  
  setProfile: (profile) => set({ profile, isCreator: true }),
  
  updateStats: (stats) => {
    const current = get().profile;
    if (current) {
      set({
        profile: {
          ...current,
          stats: { ...current.stats, ...stats }
        }
      });
    }
  },
  
  clearProfile: () => set({ profile: null, isCreator: false })
}));
```

---

### 4.4 Notifications Store

```typescript
// stores/notificationStore.ts
import { create } from 'zustand';

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  
  setNotifications: (notifications) => set({
    notifications,
    unreadCount: notifications.filter(n => !n.isRead).length
  }),
  
  addNotification: (notification) => {
    set({
      notifications: [notification, ...get().notifications],
      unreadCount: get().unreadCount + (notification.isRead ? 0 : 1)
    });
  },
  
  markAsRead: (id) => {
    const notifications = get().notifications.map(n =>
      n.id === id ? { ...n, isRead: true } : n
    );
    set({
      notifications,
      unreadCount: notifications.filter(n => !n.isRead).length
    });
  },
  
  markAllAsRead: () => {
    set({
      notifications: get().notifications.map(n => ({ ...n, isRead: true })),
      unreadCount: 0
    });
  },
  
  removeNotification: (id) => {
    const notification = get().notifications.find(n => n.id === id);
    set({
      notifications: get().notifications.filter(n => n.id !== id),
      unreadCount: get().unreadCount - (notification?.isRead ? 0 : 1)
    });
  }
}));
```

---

## 5. React Query Setup

### 5.1 Query Client Configuration

```typescript
// lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: 3,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});
```

### 5.2 Query Keys

```typescript
// lib/queryKeys.ts
export const queryKeys = {
  // Auth
  auth: {
    me: ['auth', 'me'] as const,
  },
  
  // Users
  users: {
    all: ['users'] as const,
    detail: (id: string) => ['users', id] as const,
    profile: ['users', 'profile'] as const,
  },
  
  // Creators
  creators: {
    all: ['creators'] as const,
    detail: (slug: string) => ['creators', slug] as const,
    dashboard: ['creators', 'dashboard'] as const,
    subscribers: ['creators', 'subscribers'] as const,
    earnings: ['creators', 'earnings'] as const,
  },
  
  // Content
  content: {
    all: ['content'] as const,
    list: (filters: object) => ['content', 'list', filters] as const,
    detail: (id: string) => ['content', id] as const,
    byCreator: (creatorId: string) => ['content', 'creator', creatorId] as const,
  },
  
  // Subscriptions
  subscriptions: {
    all: ['subscriptions'] as const,
    detail: (id: string) => ['subscriptions', id] as const,
  },
  
  // Notifications
  notifications: {
    all: ['notifications'] as const,
    unreadCount: ['notifications', 'unread'] as const,
  },
  
  // Analytics
  analytics: {
    creator: ['analytics', 'creator'] as const,
    platform: ['analytics', 'platform'] as const,
    content: (id: string) => ['analytics', 'content', id] as const,
  },
};
```

---

### 5.3 Custom Hooks Examples

```typescript
// hooks/useCreators.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creatorsApi } from '@/lib/api/creators';
import { queryKeys } from '@/lib/queryKeys';

export function useCreators(filters?: CreatorFilters) {
  return useQuery({
    queryKey: queryKeys.creators.all,
    queryFn: () => creatorsApi.getAll(filters),
  });
}

export function useCreator(slug: string) {
  return useQuery({
    queryKey: queryKeys.creators.detail(slug),
    queryFn: () => creatorsApi.getBySlug(slug),
    enabled: !!slug,
  });
}

export function useCreatorDashboard() {
  return useQuery({
    queryKey: queryKeys.creators.dashboard,
    queryFn: () => creatorsApi.getDashboard(),
  });
}

// hooks/useContent.ts
export function useContent(id: string) {
  return useQuery({
    queryKey: queryKeys.content.detail(id),
    queryFn: () => contentApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateContentDTO) => contentApi.create(data),
    onSuccess: () => {
      // Invalidate content list
      queryClient.invalidateQueries({ queryKey: queryKeys.content.all });
      // Update creator stats
      queryClient.invalidateQueries({ queryKey: queryKeys.creators.dashboard });
    },
  });
}

export function useLikeContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (contentId: string) => contentApi.like(contentId),
    onMutate: async (contentId) => {
      // Optimistic update
      await queryClient.cancelQueries({ 
        queryKey: queryKeys.content.detail(contentId) 
      });
      
      const previous = queryClient.getQueryData(
        queryKeys.content.detail(contentId)
      );
      
      queryClient.setQueryData(
        queryKeys.content.detail(contentId),
        (old: any) => ({
          ...old,
          stats: { ...old.stats, likes: old.stats.likes + 1 },
          isLiked: true
        })
      );
      
      return { previous };
    },
    onError: (err, contentId, context) => {
      // Rollback on error
      queryClient.setQueryData(
        queryKeys.content.detail(contentId),
        context?.previous
      );
    },
  });
}
```

---

## 6. Form State Management

### 6.1 Form Schema Example

```typescript
// validations/content.ts
import { z } from 'zod';

export const createContentSchema = z.object({
  title: z.string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters'),
  description: z.string()
    .max(2000, 'Description must be less than 2000 characters')
    .optional(),
  type: z.enum(['video', 'article', 'audio', 'image', 'code', 'pdf']),
  tier: z.enum(['free', 'basic', 'pro', 'premium']),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed').optional(),
});

export type CreateContentInput = z.infer<typeof createContentSchema>;
```

### 6.2 Form Component Example

```typescript
// components/forms/CreateContentForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createContentSchema, CreateContentInput } from '@/validations/content';

export function CreateContentForm() {
  const { mutate, isPending } = useCreateContent();
  
  const form = useForm<CreateContentInput>({
    resolver: zodResolver(createContentSchema),
    defaultValues: {
      title: '',
      description: '',
      type: 'article',
      tier: 'free',
      tags: [],
    },
  });
  
  const onSubmit = (data: CreateContentInput) => {
    mutate(data);
  };
  
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields */}
    </form>
  );
}
```

---

## 7. State Persistence

### 7.1 Persisted State

| Store | Persisted Data |
|-------|----------------|
| Auth Store | user, tokens, isAuthenticated |
| UI Store | theme, sidebarCollapsed |
| Preferences | notification settings, display preferences |

### 7.2 Non-Persisted State

| Store | Transient Data |
|-------|----------------|
| UI Store | modals, toasts |
| Notifications | notification list (fetched fresh) |
| Creator Store | creator profile (fetched fresh) |

---

## 8. State Flow Diagram

```mermaid
flowchart TD
    A[User Action] --> B{State Type?}
    
    B -->|UI State| C[Zustand Store]
    B -->|Server Data| D[React Query]
    B -->|Form Data| E[React Hook Form]
    
    C --> F[Component Re-render]
    D --> G[Cache & Re-render]
    E --> H[Form State Update]
    
    D -->|Mutation| I[API Call]
    I -->|Success| J[Invalidate Queries]
    J --> G
    
    C -->|Persist| K[LocalStorage]
```
