# Nexora Frontend System Architecture
> **Design Philosophy**: "Cinematic Functionalism" — Verified Mobile-First

## 1. Core UX Philosophy
Nexora is not just a website; it is an **immersive application**. We reject "responsive" (desktop-shrunk-to-mobile) in favor of **Mobile-Source** design styling.

-   **Base Reality**: 320px (iPhone SE 1st Gen / Foldables closed).
-   **Aesthetic**: "Cinematic Dark" — Deep blacks, neon accents, glassmorphism.
-   **Interaction**: Physics-based, tactile, gesture-driven.

---

## 2. Frontend Inventory Analysis

### 2.1 Page Architecture
-   **(Public)**: Landing, Pricing, Creator Discovery.
-   **(Auth)**: Login, Register, Forgot Password (Forms centered/bottom-sheet).
-   **(Dashboard)**: Subscriber (Library, Saved), Creator (Analytics, Upload), Admin.
-   **(Content)**: Watch Page (Video Player + Chat/Comments), Article Reader.

### 2.2 Component Systems
#### **Navigation**
-   `Navbar`: Floating Glass Pill (Desktop) / Bottom Tab Bar (Mobile - Planned).
-   `Sidebar`: Collapsible Glass Panel (Desktop) / Slide-over Drawer (Mobile).
-   `Footer`: Minimal legal/sitemap.

#### **Core UI (`src/components/ui`)**
-   **Interactive**: `Button` (Prism variants), `Input` (Floating label), `Switch`, `Slider`.
-   **Feedback**: `Toast` (Sonner), `Progress`, `Skeleton`.
-   **Overlay**: `Dialog`, `Sheet` (Drawer), `Popover`, `DropdownMenu`.
-   **Data Display**: `Avatar`, `Badge`, `Card`, `Table`.

#### **Feature Components**
-   `ContentCard`: Glassmorphic media card with hover video preview.
-   `NotificationList`: Real-time updates panel.
-   `CheckoutButton`: Stripe integration trigger.

---

## 3. Mobile-First Base Strategy (320px)

**Constraint**: 320px width.
**Goal**: Zero horizontal scroll, 44px+ touch targets, legible text.

### 3.1 Base Layout (Root)
```css
/* Mobile Base */
.layout-root {
  display: flex;
  flex-direction: column;
  padding: 0 16px; /* standard mobile gutter */
  width: 100%;
  overflow-x: hidden;
}
```

### 3.2 Typography Scale (Base)
-   **H1**: `24px` (Tight leading)
-   **H2**: `20px`
-   **Body**: `16px` (Minimum readable size)
-   **Caption**: `14px` (Secondary data)

### 3.3 Touch & Interaction
-   **Tap Targets**: Min `44x44px`.
-   **Inputs**: `height: 48px`, `font-size: 16px` (prevents iOS zoom).
-   **Stickiness**: Primary actions (e.g., "Subscribe", "Checkout") sticky at bottom on scroll.

---

## 4. Progressive Enhancement Model

| Breakpoint | Scale Logic | Navigation Pattern | Layout Change |
| :--- | :--- | :--- | :--- |
| **320px** | Single Col, 100% W | Hamburger / Bottom Actions | Vertical Stack |
| **375px** | Standard Mobile | + Bottom Tab Bar | Card margins increase |
| **768px** | Tablet (2-Col) | Sidebar (Icon only) | Grid: 2 Columns |
| **1024px** | Laptop (3-Col) | Sidebar (Expanded) | Grid: 3 Cols, Floating Nav |
| **1440px+** | Ultra-Wide | Max-width container (`1400px`) | Grid: 4-5 Cols, Masonry |

---

## 5. Ultra-Premium UI System ("Cinematic")

### 5.1 Color Palette
-   **Background**: `#0f0f11` (Deepest Black/Purple) — *Not pure black*.
-   **Surface**: `#18181b` (Zinc-900) with `backdrop-filter: blur(12px)`.
-   **Primary**: Electric Violet Gradient (`from-violet-600 to-indigo-500`).
-   **Secondary**: Neon Teal (`#14b8a6`) for success/growth metrics.
-   **Glass**: `bg-white/5 border-white/10` (The "Frosted" look).

### 5.2 Typography System
-   **Headings**: `Outfit` — Geometric, bold, tracking-tight.
-   **Body**: `Inter` — High readability, neutral.
-   **Monospace**: `Geist Mono` — For code/data.

### 5.3 Depth & Lighting
-   **Shadows**: We use colored shadows (`shadow-glow`) to simulate light emission.
-   **Borders**: 1px internal borders with `white/5` to define edges without harsh lines.

---

## 6. Interactions & Motion (Framer Motion)
**Rule**: Motion must inform, not just decorate.

-   **Page Transition**:
    -   *Enter*: Opacity 0 -> 1, Y +20px -> 0 (Staggered).
    -   *Exit*: Opacity 1 -> 0 (Instant).
-   **Micro-Interactions**:
    -   *Button Click*: `scale: 0.95`.
    -   *Card Hover* (Desktop): `y: -5px`, `shadow-glow`, Image `scale: 1.05`.
    -   *Modal Open*: Spring physics (mass: 0.5, damping: 25).

---

## 7. Component Deep Dive

### 7.1 The "Prism" Button
-   **Mobile**: Full width (block), 48px height. Bottom sticky in flows.
-   **Desktop**: Inline, auto-width. Hover triggers gradient shine animation.

### 7.2 Content Cards ("Glass Shards")
-   **Structure**: Thumbnail (16:9) + Meta Data.
-   **Mobile**:
    -   List view (Thumbnail Left, Text Right) OR Stacked (Thumbnail Top).
    -   Metadata reduced to "Title" + "Creator".
-   **Desktop**:
    -   Grid view.
    -   Hover plays video preview (muted).
    -   Shows full metadata (Views, Date, Description excerpt).

### 7.3 Forms & Inputs
-   **Mobile Input**:
    -   Label floats or moves to top.
    -   Error messages appear *below* input with icon.
    -   Keyboard type specific (`email`, `decimal`).
-   **Validation**: Real-time Zod validation, red glow border, shake animation on error.

---

## 8. Video & Media UX
The player is the heart of Nexora.

-   **Mobile**:
    -   16:9 Aspect Ratio locked.
    -   "Sticky" player when scrolling down to comments (Picture-in-Picture internal).
    -   Double-tap to seek (10s).
-   **Desktop**:
    -   "Theater Mode" toggle (expands to full container width).
    -   Side-by-side Chat/Related Content.

---

## 9. Future-Proofing & Scalability
-   **Tailwind Architecture**: Utility-first means zero CSS bloat as we scale.
-   **Component Composition**: Using Radix UI primitives ensures accessibility (screen readers, keyboard nav) stays perfect as we customize visuals.
-   **Server Components**: Heavy lifting (data fetching) on server, Client components only for interactivity (`framer-motion`, `useState`).

---

**Conclusion**: This system is designed to trigger dopamine through "Cinematic" visuals while retaining the robust, high-conversion utility of a mobile-first SaaS product.
