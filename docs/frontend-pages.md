# Nexora - Frontend Pages & Components Specification

This document describes **WHAT** content is on each page and component. No design, no code, no layout - just content.

---

# PART 1: PAGES

---

## 🏠 PUBLIC PAGES

### Landing Page (`/`)
**Purpose:** First impression, convert visitors to sign up

**Content:**
- Hero headline: Platform value proposition
- Hero subheadline: Brief description of what creators can do
- Primary CTA button: "Start Creating"
- Secondary CTA: "Explore Creators"
- Feature cards (4-6): Each with icon, title, short description
  - Exclusive Content
  - Flexible Tiers
  - Community Building
  - Secure Payments
  - Analytics Dashboard
  - Direct Fan Engagement
- Social proof section: Number of creators, subscribers, total earnings
- Testimonial quotes from creators (3)
- Final CTA section: "Ready to monetize your passion?"
- Footer with links

---

### Pricing Page (`/pricing`)
**Purpose:** Show platform fees and creator benefits

**Content:**
- Page title: "Simple, transparent pricing"
- Subtitle: Explain the platform takes only X% fee
- Pricing card: Shows the percentage fee (e.g., 5%)
- Feature list: What creators get (unlimited content, tiers, analytics, etc.)
- Comparison note: "Compare with competitors who charge 10-20%"
- FAQ accordion: Common pricing questions
- CTA: "Get Started Free"

---

### Creators Discovery Page (`/creators`)
**Purpose:** Browse and discover creators to follow

**Content:**
- Page title: "Discover Creators"
- Search bar: Search by name, category, or tag
- Filter options: Category, popularity, newest
- Sort options: Most subscribers, trending, recently active
- Creator cards grid: Each card shows:
  - Banner image
  - Avatar
  - Display name
  - Category badge
  - Subscriber count
  - Short bio (truncated)
  - "View Profile" button
- Pagination or infinite scroll
- Empty state: "No creators found matching your criteria"

---

### Creator Public Profile (`/creators/[slug]`)
**Purpose:** View a creator's public page and subscribe

**Content:**
- Cover/banner image
- Creator avatar (large)
- Display name
- Verification badge (if verified)
- Category tag
- Bio/description (multi-line)
- Social links (Twitter, Instagram, YouTube, etc.)
- Stats row: Subscribers count, Content count, Join date
- Subscription tiers section:
  - Each tier card shows: Name, price, features list, "Subscribe" button
- Content preview section:
  - Grid of public/free content
  - Locked content shows blur + lock icon
- "Become a Creator" CTA (for non-creators)

---

## 🔐 AUTHENTICATION PAGES

### Login Page (`/login`)
**Purpose:** User sign in

**Content:**
- Logo
- Page title: "Welcome back"
- Subtitle: "Sign in to your account"
- Email input field
- Password input field
- "Remember me" checkbox
- "Forgot password?" link
- Login button
- Divider: "Or continue with"
- Google OAuth button
- Link to register: "Don't have an account? Sign up"

---

### Register Page (`/register`)
**Purpose:** New user sign up

**Content:**
- Logo
- Page title: "Create your account"
- Subtitle: "Start your journey as a creator or subscriber"
- Name input field
- Email input field
- Password input field
- Confirm password field
- Role selector: "I want to..." (Subscribe to creators / Become a creator)
- Terms checkbox: "I agree to Terms of Service and Privacy Policy"
- Register button
- Divider: "Or continue with"
- Google OAuth button
- Link to login: "Already have an account? Sign in"

---

### Forgot Password Page (`/forgot-password`)
**Purpose:** Request password reset

**Content:**
- Logo
- Page title: "Forgot your password?"
- Subtitle: "Enter your email and we'll send you a reset link"
- Email input field
- Submit button: "Send Reset Link"
- Success message: "Check your email for the reset link"
- Link back to login

---

### Verify Email Page (`/verify-email`)
**Purpose:** Email verification status

**Content:**
- Logo
- Page title: "Verify your email"
- Status message: "We sent a verification email to [email]"
- Instructions: "Click the link in the email to verify your account"
- Resend button: "Resend verification email"
- Countdown timer: "You can resend in X seconds"
- Link to login after verification

---

### Reset Password Page (`/reset-password`)
**Purpose:** Set new password after reset request

**Content:**
- Logo
- Page title: "Reset your password"
- New password input
- Confirm new password input
- Submit button: "Reset Password"
- Success message + redirect to login

---

## 📊 SUBSCRIBER DASHBOARD PAGES

### Subscriber Dashboard (`/dashboard`)
**Purpose:** Subscriber's home feed

**Content:**
- Welcome message with user's name
- "New from your creators" section:
  - Grid of recent content from subscribed creators
  - Each card: Thumbnail, title, creator name, time posted
- "Recommended for you" section:
  - Content based on viewing history and interests
- "Continue watching/reading" section:
  - Content user partially viewed
- Quick stats: Active subscriptions count, content viewed this month

---

### Library Page (`/library`)
**Purpose:** All content from subscribed creators

**Content:**
- Page title: "Your Library"
- Tab filters: All, Videos, Articles, Audio, Downloads
- Sort options: Newest, Oldest, Most viewed
- Content grid with filtering
- Empty state: "Subscribe to creators to see their content here"

---

### Following Page (`/following`)
**Purpose:** Manage subscribed creators

**Content:**
- Page title: "Following"
- List of subscribed creators:
  - Avatar, name, tier subscribed, subscription date
  - "View Profile" button
  - "Manage Subscription" button
- Subscription status badges: Active, Expiring soon, Cancelled
- Empty state: "You're not following any creators yet"

---

### History Page (`/history`)
**Purpose:** View watch/read history

**Content:**
- Page title: "History"
- Date-grouped list of viewed content
- Each item: Thumbnail, title, creator, date viewed, progress (if applicable)
- "Clear history" button
- Empty state: "No viewing history yet"

---

### Saved/Liked Page (`/saved`)
**Purpose:** Bookmarked and liked content

**Content:**
- Page title: "Saved"
- Tab filters: Liked, Bookmarked
- Content grid
- Each item: Thumbnail, title, creator, save date
- "Remove" option on each item
- Empty state: "No saved content yet"

---

### Billing Page (`/billing`)
**Purpose:** Manage subscriptions and payment methods

**Content:**
- Page title: "Billing & Subscriptions"
- Active subscriptions list:
  - Creator name, tier, price, next billing date
  - "Cancel" and "Change Tier" buttons
- Payment method section:
  - Current card on file (last 4 digits)
  - "Update payment method" button
- Billing history:
  - Table: Date, description, amount, status, downloadable receipt
- Cancel subscription modal with confirmation

---

### Settings Page (`/settings`)
**Purpose:** Account settings for subscribers

**Content:**
- Page title: "Settings"
- Profile section:
  - Avatar upload
  - Name input
  - Email (read-only or with change option)
- Password section:
  - Current password, new password, confirm new password
- Notification preferences:
  - Toggle: Email notifications for new content
  - Toggle: Email notifications for billing
  - Toggle: In-app notifications
- Theme preference: Light/Dark/System
- Language preference dropdown
- Delete account button (with confirmation)

---

### Notifications Page (`/notifications`)
**Purpose:** Full notifications history and management

**Content:**
- Page title: "Notifications"
- Filter tabs: All, Unread, Content Alerts, Billing, System
- Mark all as read button
- Notification list:
  - Icon by type (new content, new subscriber, payment, etc.)
  - Title and description
  - Timestamp (relative: "2 hours ago")
  - Read/unread indicator
  - Click to navigate to related content
- Pagination or infinite scroll
- Empty state: "No notifications yet"
- Notification preferences link

---


## 🎬 CREATOR DASHBOARD PAGES

### Creator Studio Dashboard (`/creator/dashboard`)
**Purpose:** Creator's main overview

**Content:**
- Welcome message with creator name
- Stats cards row:
  - Total Revenue (with comparison to last month)
  - Subscriber Count (with growth indicator)
  - Total Views (with comparison)
  - Content Count
- Revenue chart: Line graph showing earnings over time (7d/30d/90d toggle)
- Recent subscribers list: Name, tier, subscription date
- Recent activity feed: Likes, comments, new subscribers
- Quick actions: Upload content, View analytics, Payout

---

### Content Management (`/creator/content`)
**Purpose:** List and manage all creator's content

**Content:**
- Page title: "Your Content"
- "Upload New" button
- Tab filters: All, Published, Draft, Scheduled
- Search bar for content
- Table/grid of content:
  - Thumbnail, title, type (video/article/audio), tier access, publish date, views, likes
  - Actions: Edit, Delete, Analytics
- Pagination
- Empty state: "Upload your first piece of content"

---

### New Content Upload (`/creator/content/new`)
**Purpose:** Upload and create new content

**Content:**
- Page title: "Upload New Content"
- Content type selector: Video, Article, Audio, File
- **For Video:**
  - Video file upload dropzone
  - Title input
  - Description textarea
  - Thumbnail upload
  - Tier access selector (Free, Tier 1, Tier 2, etc.)
  - Tags input
  - Schedule publish date/time (optional)
  - Publish/Save Draft buttons
- **For Article:**
  - Title input
  - Rich text editor (WYSIWYG)
  - Featured image upload
  - Tier access selector
  - Tags input
  - Schedule publish
- **For Audio:**
  - Audio file upload
  - Title, description
  - Cover image upload
  - Tier access, tags
- **For File (downloads):**
  - File upload (PDFs, ZIPs, etc.)
  - Title, description
  - Tier access

---

### Content Edit (`/creator/content/[id]/edit`)
**Purpose:** Edit existing content

**Content:**
- Same as upload form but pre-filled
- "Delete Content" button
- View content button

---

### Subscribers List (`/creator/subscribers`)
**Purpose:** View and manage subscribers

**Content:**
- Page title: "Your Subscribers"
- Stats row: Total subscribers, New this month, Churn rate
- Filters: All, Active, Cancelled, By tier
- Table:
  - Avatar, name, email (if settings allow), tier, start date, status, lifetime value
- Export button (CSV download)
- Empty state: "No subscribers yet"

---

### Earnings Page (`/creator/earnings`)
**Purpose:** Revenue and payout management

**Content:**
- Page title: "Earnings"
- Stats cards:
  - Available balance (can withdraw)
  - Pending balance (not yet available)
  - Total earnings (all time)
  - This month earnings
- Payout button: "Request Payout" (opens modal)
- Earnings breakdown chart by tier
- Transaction history table:
  - Date, type (subscription/one-time), amount, subscriber, status
- Payout history table:
  - Date, amount, method, status

---

### Analytics Page (`/creator/analytics`)
**Purpose:** Performance metrics and insights

**Content:**
- Page title: "Analytics"
- Date range selector: 7d, 30d, 90d, Custom
- Overview cards: Views, Watch time, Likes, New subscribers
- Views over time chart (line graph)
- Top performing content list:
  - Rank, thumbnail, title, views, engagement rate
- Subscriber growth chart
- Audience demographics (if available):
  - Country breakdown
  - Device breakdown
- Engagement metrics: Average watch time, completion rate

---

### Creator Settings (`/creator/settings`)
**Purpose:** Creator profile and payout settings

**Content:**
- Page title: "Creator Settings"
- Profile section:
  - Display name
  - Slug/username
  - Bio textarea
  - Avatar upload
  - Banner image upload
  - Category selector
  - Social links (multiple inputs)
- Payout settings:
  - Payout method: Bank transfer, PayPal, Stripe Connect
  - Payout threshold
  - Tax information
- Subscription tiers section:
  - List of current tiers
  - Add new tier button
  - Tier edit: Name, price, description, features list

---

## 🛡️ ADMIN DASHBOARD PAGES

### Admin Overview (`/admin`)
**Purpose:** Platform-wide statistics

**Content:**
- Page title: "Admin Dashboard"
- Stats cards:
  - Total Revenue (platform earnings)
  - Active Users count
  - Active Creators count
  - Pending Approvals
  - Flagged Content count
- Revenue trend chart
- Recent reports/flags list
- Quick links to moderation queues

---

### User Management (`/admin/users`)
**Purpose:** Manage all users

**Content:**
- Page title: "User Management"
- Search bar
- Filters: Role (all/subscriber/creator/admin), Status (active/suspended/banned)
- Table:
  - Avatar, name, email, role, status, join date, actions
- Actions dropdown: View, Suspend, Ban, Delete, Make Admin
- Pagination
- User detail modal/page

---

### Creator Management (`/admin/creators`)
**Purpose:** Manage creators and approvals

**Content:**
- Page title: "Creator Management"
- Tabs: All, Pending Verification, Verified, Suspended
- Table:
  - Avatar, display name, email, subscriber count, revenue, status, actions
- Actions: Verify, Reject, Suspend
- Creator detail modal with full profile info

---

### Content Moderation (`/admin/content`)
**Purpose:** Review and moderate content

**Content:**
- Page title: "Content Moderation"
- Tabs: All, Flagged, Under Review, Approved, Removed
- Table/cards:
  - Thumbnail, title, creator, type, flag count, status, actions
- Actions: Approve, Remove, Warn Creator
- Content preview modal
- Report details when viewing flagged content

---

### Payout Management (`/admin/payouts`)
**Purpose:** Manage creator payouts

**Content:**
- Page title: "Payout Management"
- Stats: Pending payouts total, Processed this month
- Tabs: Pending, Processing, Completed, Failed
- Table:
  - Creator name, amount, method, request date, status, actions
- Actions: Approve, Reject, Mark as Paid
- Payout detail modal with creator info

---

### Tier Configuration (`/admin/config`)
**Purpose:** Platform-wide tier and pricing settings

**Content:**
- Page title: "Platform Configuration"
- Default tiers section:
  - List of platform default tiers
  - Add/edit/delete tiers
  - Each tier: Name, price, features list, access level
- Platform fees section:
  - Platform percentage cut
  - Stripe/payment processing note
- Content settings:
  - Allowed content types
  - Max upload sizes

---

### Announcements (`/admin/announcements`)
**Purpose:** Platform-wide announcements

**Content:**
- Page title: "Announcements"
- "Create Announcement" button
- List of announcements:
  - Title, status (active/scheduled/expired), audience, created date
- Announcement form:
  - Title, message body
  - Audience selector: All, Creators only, Subscribers only
  - Schedule date (optional)
  - Priority level

---

## 💰 CHECKOUT PAGES

### Checkout Success (`/checkout/success`)
**Purpose:** Confirm successful subscription

**Content:**
- Success icon/animation
- Title: "Subscription Successful!"
- Message: "You're now subscribed to [Creator Name]"
- Subscription details: Tier, price, next billing date
- "View Content" button
- "Go to Dashboard" button

---

### Checkout Cancel (`/checkout/cancel`)
**Purpose:** Handle cancelled checkout

**Content:**
- Title: "Checkout Cancelled"
- Message: "Your subscription was not completed"
- "Try Again" button
- "Browse Creators" button

---

## 📺 CONTENT VIEWING PAGES

### Video Player Page (`/content/[id]`)
**Purpose:** Watch video content

**Content:**
- Video player (full-width or large)
  - Play/pause, progress bar, volume, fullscreen, quality selector
  - Playback speed control
- Video title (large)
- Creator info row: Avatar, name, subscriber count, "Subscribe" button
- Video stats: Views, likes, date posted
- Action buttons: Like, Save, Share
- Description section (expandable)
- Tags
- Comments section (if enabled)
- Related content sidebar or below-player section

---

### Article Viewer Page (`/content/[id]`)
**Purpose:** Read article content

**Content:**
- Featured image (if any)
- Title (large heading)
- Creator info: Avatar, name, post date
- Reading time estimate
- Article body (rich text, headings, images, code blocks, etc.)
- Action buttons: Like, Save, Share
- Tags
- Comments section
- Related articles

---

### Locked Content Preview
**Purpose:** Show when user doesn't have access

**Content:**
- Blurred/obscured content preview
- Lock icon overlay
- Message: "This content is for [Tier Name] subscribers"
- Subscription CTA: "Subscribe to unlock"
- Tier details and price

---

### E-book/PDF Viewer Page (`/content/[id]`)
**Purpose:** Read e-books or PDF documents

**Content:**
- PDF/E-book viewer component:
  - Page navigation (prev/next, page number input)
  - Zoom controls (fit width, fit page, custom zoom)
  - Table of contents sidebar (if available)
  - Search within document
  - Fullscreen mode
  - Download button (if allowed by creator)
- Document title (large heading)
- Creator info: Avatar, name, post date
- Page count and current page
- Action buttons: Like, Save, Share
- Bookmark functionality (save reading position)
- Comments section (optional)

---

### Code Repository/Snippet Page (`/content/[id]`)
**Purpose:** View code files or snippets shared by creators

**Content:**
- Code viewer with syntax highlighting
- Language indicator
- Line numbers
- Copy code button
- Download file/ZIP button
- File tree navigation (for multi-file repos)
- README display (if available)
- Title and description
- Creator info
- Action buttons: Like, Save, Share

---

# PART 2: COMPONENTS


---

## 🧱 BASE UI COMPONENTS

### Button
- Variants: Primary, Secondary, Outline, Ghost, Destructive
- Sizes: Small, Medium, Large
- States: Default, Hover, Active, Disabled, Loading

### Input
- Types: Text, Email, Password, Number, Search
- States: Default, Focus, Error, Disabled
- With/without icon prefix
- With/without helper text

### Textarea
- Multi-line text input
- Character count (optional)
- Auto-resize option

### Select / Dropdown
- Single select
- Multi-select option
- Searchable option
- Custom option rendering

### Checkbox
- Checked, unchecked, indeterminate states
- With label

### Radio Group
- Multiple options, single selection
- Horizontal or vertical layout

### Switch / Toggle
- On/off toggle
- With label

### Slider
- Range selection
- Single value or range

### Avatar
- Image or initials fallback
- Sizes: XS, SM, MD, LG, XL
- Status indicator (online dot)

### Badge
- Variants: Default, Success, Warning, Error, Info
- Sizes: Small, Default

### Card
- Container with optional header, body, footer sections
- Hover/active states

### Modal / Dialog
- Overlay background
- Close button
- Header, body, footer slots
- Sizes: Small, Medium, Large, Full

### Drawer / Sheet
- Slide from left/right/bottom
- Close button
- Content area

### Popover
- Triggered by click
- Positioned relative to trigger

### Tooltip
- Triggered by hover
- Positioned relative to trigger
- Delay options

### Toast / Notification
- Types: Success, Error, Warning, Info
- Title and description
- Auto-dismiss timer
- Close button
- Action button (optional)

### Alert
- Inline notification
- Types: Success, Error, Warning, Info
- Icon, title, description, action

### Skeleton
- Loading placeholder
- Shapes: Text lines, circle, rectangle, custom

### Progress Bar
- Determinate (with value)
- Indeterminate (loading)

### Spinner / Loader
- Animated loading indicator
- Sizes: Small, Medium, Large

### Preloader
- Full-page loading screen
- Logo animation
- Progress indicator
- Shown during initial app load

---

## 📐 LAYOUT COMPONENTS

### Navbar
- Logo
- Search bar (desktop)
- Navigation links (desktop)
- Upload button
- Notifications bell
- User avatar/menu dropdown
- Mobile: Hamburger menu

### Sidebar
- Collapsible (icon-only mode)
- Navigation items with icons
- Active state highlighting
- Sections/groups
- Footer with user info

### Footer
- Logo
- Link columns: Product, Company, Resources, Legal
- Social media icons
- Copyright notice
- Newsletter signup (optional)

### Page Header
- Breadcrumbs
- Page title
- Subtitle/description
- Action buttons area

### Dashboard Layout
- Navbar (top)
- Sidebar (left)
- Main content area
- Responsive: sidebar becomes drawer on mobile

### Container
- Max-width wrapper
- Responsive padding

---

## 📋 DATA DISPLAY COMPONENTS

### Table
- Column headers with sort indicators
- Rows with alternating colors (optional)
- Pagination controls
- Selection checkboxes (optional)
- Actions column
- Empty state
- Loading state

### Data Table (Advanced)
- Sorting per column
- Filtering
- Column visibility toggle
- Bulk actions
- Export options

### Pagination
- Page numbers
- Previous/Next buttons
- Items per page selector
- "Showing X-Y of Z" text

### List
- Simple vertical list
- With icons
- With actions

### Grid
- Responsive columns (1-4 depending on screen)
- Gap customization

---

## 🃏 CARD COMPONENTS

### Content Card
- Thumbnail with aspect ratio
- Play/lock overlay
- Title (line-clamp)
- Creator info (avatar, name)
- Stats (views, likes)
- Posted time
- Hover: scale/shadow effect

### Creator Card
- Banner image
- Avatar (centered)
- Display name
- Category badge
- Subscriber count
- Bio (truncated)
- "View Profile" CTA

### Tier Card
- Tier name
- Price (monthly)
- Features list with checkmarks
- Popular badge (optional)
- "Subscribe" CTA

### Stats Card
- Icon
- Metric label
- Value (large number)
- Comparison text (+X% from last period)

---

## 📝 FORM COMPONENTS

### Form
- Form wrapper with validation
- Submit handling
- Error display

### Form Field
- Label
- Input/select/textarea
- Error message
- Help text

### File Upload
- Dropzone
- File preview
- Progress bar
- Remove button
- Multiple file support

### Rich Text Editor
- Toolbar: Bold, Italic, Headings, Lists, Links, Images, Code
- Content area
- Character count

### Date Picker
- Calendar popup
- Single date or range
- Time selection (optional)

### Search Input
- Search icon
- Clear button
- Debounced input

---

## 🎥 MEDIA COMPONENTS

### Video Player
- Play/pause toggle
- Progress bar with seek
- Volume control with mute toggle
- Fullscreen toggle
- Playback speed selector
- Quality selector
- Picture-in-picture (optional)
- Keyboard shortcuts
- Video thumbnail before play

### Audio Player
- Play/pause
- Progress bar
- Duration display
- Volume control
- Cover image display

### Image Gallery
- Grid of images
- Lightbox on click
- Navigation arrows
- Zoom support

### Lightbox
- Full-screen overlay
- Image/video display
- Navigation
- Close button

### PDF/E-book Viewer
- Multi-page document display
- Page navigation (prev/next, jump to page)
- Zoom controls (fit width, fit page, percentage)
- Table of contents panel
- Search functionality
- Bookmark/save position
- Download option (if enabled)
- Fullscreen mode
- Loading states for large documents

### Code Viewer
- Syntax highlighting (multiple languages)
- Line numbers
- Code wrapping toggle
- Copy to clipboard button
- Download button
- Dark/light theme for code
- File tabs (for multi-file content)
- Language auto-detection

---


## 💬 SOCIAL COMPONENTS

### Comment
- User avatar
- Username
- Timestamp
- Comment text
- Like button with count
- Reply button
- Nested replies (collapsible)

### Comment Section
- Comment count
- Sort options (newest, oldest, popular)
- Comment input
- Comment list
- Load more

### Like Button
- Heart/thumbs icon
- Count display
- Animated on click

### Share Button
- Share icon
- Dropdown: Copy link, Twitter, Facebook, etc.

---

## 🔔 NOTIFICATION COMPONENTS

### Notification Bell
- Bell icon
- Unread count badge
- Dropdown on click

### Notification Item
- Icon by type
- Title
- Message (truncated)
- Timestamp
- Read/unread indicator
- Link to action

### Notification List
- List of notification items
- "Mark all as read" button
- "See all" link
- Empty state

### Notification Toast
- Appears in corner
- Auto-dismiss
- Action button

---

## 🔒 ACCESS COMPONENTS

### Protected Route Wrapper
- Checks authentication
- Redirects to login if not authenticated
- Shows loading while checking

### Role Guard
- Checks user role
- Shows 403 page if unauthorized

### Subscription Gate
- Checks if user has required tier
- Shows locked content preview if not

---

## ⚡ UTILITY COMPONENTS

### Scroll Area
- Custom scrollbar styling
- Smooth scroll
- Overflow handling

### Custom Scrollbar
- Thin scrollbar
- Themed colors
- Hide/show on hover

### Infinite Scroll
- Detects scroll position
- Loads more content
- Loading indicator
- End of list indicator

### Back to Top Button
- Appears after scrolling down
- Smooth scroll to top

### Keyboard Shortcuts
- Global shortcuts (e.g., / for search)
- Context-specific shortcuts

### Copy to Clipboard
- Copy button
- Success feedback

### Error Boundary
- Catches React errors
- Displays fallback UI
- Error reporting

### Empty State
- Illustration/icon
- Title
- Description
- Action button

### 404 Page
- "Page not found" message
- Illustration
- "Go Home" button

### 500 Page
- "Something went wrong" message
- Retry button
- Contact support link

### Maintenance Page
- "Under maintenance" message
- Estimated time

---

# PART 3: GLOBAL FEATURES

---

## 🌙 Theme
- Light mode
- Dark mode (primary)
- System preference detection
- Theme toggle in settings/navbar

## 🔍 Global Search
- Accessible from navbar
- Search creators and content
- Recent searches
- Quick results dropdown

## 🔔 Real-time Notifications
- WebSocket connection
- Push new notifications
- Toast for important events

## 📱 Responsive Design
- Mobile-first approach
- Breakpoints: Mobile, Tablet, Desktop
- Touch-friendly interactions

## ⌨️ Keyboard Navigation
- Tab navigation
- Focus indicators
- Shortcut hints

## 🌐 Internationalization (Future)
- Language selector
- RTL support ready

---

**Total Pages: 35+**
**Total Component Types: 65+**

---


> This document serves as the content specification. For design and layout, refer to `frontend.md`. For implementation order, refer to `implementation-guide.md`.
