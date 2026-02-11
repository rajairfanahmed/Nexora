# Nexora - User Flow Documentation

## 1. Overview

This document defines all user flows in Nexora, including onboarding, core journeys, and error handling scenarios.

---

## 2. User Roles

| Role | Description | Key Flows |
|------|-------------|-----------|
| **Visitor** | Unauthenticated user | Browse, Sign up, Login |
| **Subscriber** | Authenticated user who subscribes to creators | Subscribe, Access content, Manage billing |
| **Creator** | User who publishes content | Upload, Manage content, View analytics |
| **Admin** | Platform administrator | Moderate, Configure, Manage users |

---

## 3. Authentication Flows

### 3.1 Registration Flow

```mermaid
flowchart TD
    A[Landing Page] --> B[Click Sign Up]
    B --> C[Registration Form]
    C --> D{Select Role}
    D -->|Subscriber| E[Enter Email, Password, Name]
    D -->|Creator| F[Enter Email, Password, Name]
    E --> G{Valid Input?}
    F --> G
    G -->|No| H[Show Validation Errors]
    H --> C
    G -->|Yes| I[Submit Form]
    I --> J{API Response}
    J -->|Success| K[Show Email Verification Message]
    K --> L[User Checks Email]
    L --> M[Click Verification Link]
    M --> N[Email Verified]
    N --> O[Redirect to Dashboard]
    J -->|Email Exists| P[Show Error: Email Already Registered]
    P --> C
    J -->|Server Error| Q[Show Generic Error]
    Q --> C
```

### 3.2 Login Flow

```mermaid
flowchart TD
    A[Login Page] --> B{Login Method}
    B -->|Email/Password| C[Enter Credentials]
    B -->|Google OAuth| D[Click Google Button]
    C --> E{Valid Credentials?}
    E -->|No| F[Show Error]
    F --> C
    E -->|Yes| G[API Login Request]
    D --> H[Google OAuth Popup]
    H --> I{Google Auth Success?}
    I -->|No| J[Show OAuth Error]
    J --> A
    I -->|Yes| K[API OAuth Login]
    G --> L{Login Success?}
    K --> L
    L -->|No| M[Show Login Error]
    M --> A
    L -->|Yes| N[Store Tokens]
    N --> O{User Role?}
    O -->|Subscriber| P[Redirect to Subscriber Dashboard]
    O -->|Creator| Q[Redirect to Creator Dashboard]
    O -->|Admin| R[Redirect to Admin Dashboard]
```

### 3.3 Password Reset Flow

```mermaid
flowchart TD
    A[Login Page] --> B[Click Forgot Password]
    B --> C[Enter Email]
    C --> D[Submit Request]
    D --> E{Email Exists?}
    E -->|No| F[Show Success Message anyway]
    E -->|Yes| G[Send Reset Email]
    F --> H[User Checks Email]
    G --> H
    H --> I[Click Reset Link]
    I --> J[Enter New Password]
    J --> K{Password Valid?}
    K -->|No| L[Show Validation Error]
    L --> J
    K -->|Yes| M[Submit New Password]
    M --> N[Password Updated]
    N --> O[Redirect to Login]
```

---

## 4. Subscriber Flows

### 4.1 Content Discovery Flow

```mermaid
flowchart TD
    A[Home/Dashboard] --> B[Browse Creators]
    B --> C[Filter by Category/Search]
    C --> D[View Creator Profile]
    D --> E[View Free Content]
    E --> F{Want Premium Content?}
    F -->|No| G[Continue Browsing]
    G --> B
    F -->|Yes| H[View Subscription Tiers]
    H --> I[Select Tier]
    I --> J[Checkout Flow]
```

### 4.2 Subscription Flow

```mermaid
flowchart TD
    A[Creator Profile] --> B[Click Subscribe]
    B --> C{Logged In?}
    C -->|No| D[Redirect to Login]
    D --> E[Login/Register]
    E --> F[Return to Creator Profile]
    F --> B
    C -->|Yes| G[Show Tier Options]
    G --> H[Select Tier]
    H --> I[Stripe Checkout]
    I --> J{Payment Successful?}
    J -->|No| K[Show Payment Error]
    K --> G
    J -->|Yes| L[Subscription Created]
    L --> M[Show Success Message]
    M --> N[Access Premium Content]
```

### 4.3 Content Access Flow

```mermaid
flowchart TD
    A[Content Page] --> B{Is Content Free?}
    B -->|Yes| C[Show Full Content]
    B -->|No| D{User Logged In?}
    D -->|No| E[Show Login Prompt]
    E --> F[Redirect to Login]
    D -->|Yes| G{Has Subscription?}
    G -->|No| H[Show Subscribe CTA]
    H --> I[Subscription Flow]
    G -->|Yes| J{Has Required Tier?}
    J -->|No| K[Show Upgrade CTA]
    K --> L[Upgrade Flow]
    J -->|Yes| C
    C --> M[Track View]
    M --> N[User Consumes Content]
    N --> O{Like Content?}
    O -->|Yes| P[Click Like]
    P --> Q[Update Like Count]
    O -->|No| R[Continue/Exit]
```

### 4.4 Billing Management Flow

```mermaid
flowchart TD
    A[Subscriber Dashboard] --> B[Go to Billing]
    B --> C[View Active Subscriptions]
    C --> D{Action?}
    D -->|View Invoice| E[Download Invoice PDF]
    D -->|Change Tier| F[Select New Tier]
    F --> G[Confirm Change]
    G --> H[Update Subscription]
    D -->|Cancel| I[Click Cancel]
    I --> J[Confirm Cancellation]
    J --> K{Confirm?}
    K -->|No| C
    K -->|Yes| L[Cancel at Period End]
    L --> M[Show Cancellation Confirmation]
```

---

## 5. Creator Flows

### 5.1 Creator Onboarding Flow

```mermaid
flowchart TD
    A[Register as Creator] --> B[Email Verified]
    B --> C[Complete Creator Profile]
    C --> D[Enter Display Name]
    D --> E[Upload Avatar]
    E --> F[Write Bio]
    F --> G[Add Social Links]
    G --> H[Setup Payout Method]
    H --> I{Payout Method}
    I -->|Stripe| J[Connect Stripe Account]
    I -->|PayPal| K[Enter PayPal Email]
    I -->|Bank| L[Enter Bank Details]
    J --> M[Choose Creator Plan]
    K --> M
    L --> M
    M --> N[Select Plan]
    N --> O[Payment via Stripe]
    O --> P{Payment Success?}
    P -->|No| Q[Show Error]
    Q --> M
    P -->|Yes| R[Creator Profile Active]
    R --> S[Redirect to Creator Dashboard]
```

### 5.2 Content Upload Flow

```mermaid
flowchart TD
    A[Creator Dashboard] --> B[Click New Content]
    B --> C[Select Content Type]
    C --> D{Content Type}
    D -->|Video| E[Upload Video File]
    D -->|Article| F[Open Rich Text Editor]
    D -->|Audio| G[Upload Audio File]
    D -->|Image| H[Upload Image File]
    D -->|PDF| I[Upload PDF File]
    D -->|Code| J[Upload ZIP or Paste Code]
    E --> K[Add Title & Description]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
    K --> L[Select Tier]
    L --> M[Add Tags]
    M --> N[Upload Thumbnail]
    N --> O{Publish Now?}
    O -->|Yes| P[Submit for Review]
    O -->|No| Q[Save as Draft]
    O -->|Schedule| R[Set Publish Date]
    P --> S[Awaiting Moderation]
    S --> T{Approved?}
    T -->|Yes| U[Content Published]
    T -->|No| V[Show Rejection Reason]
    V --> W[Edit Content]
    W --> P
```

### 5.3 Analytics View Flow

```mermaid
flowchart TD
    A[Creator Dashboard] --> B[Click Analytics]
    B --> C[Overview Dashboard]
    C --> D{View Details}
    D -->|Subscribers| E[Subscriber Growth Chart]
    D -->|Revenue| F[Earnings Breakdown]
    D -->|Content| G[Content Performance]
    E --> H[View by Time Period]
    F --> I[View by Content/Tier]
    G --> J[View Individual Content Stats]
    J --> K[See Views, Likes, Watch Time]
```

---

## 6. Admin Flows

### 6.1 Content Moderation Flow

```mermaid
flowchart TD
    A[Admin Dashboard] --> B[Content Moderation Queue]
    B --> C[Select Pending Content]
    C --> D[Review Content]
    D --> E{Decision}
    E -->|Approve| F[Click Approve]
    F --> G[Content Published]
    G --> H[Notify Creator]
    E -->|Reject| I[Click Reject]
    I --> J[Enter Rejection Reason]
    J --> K[Content Rejected]
    K --> L[Notify Creator]
    E -->|Flag| M[Mark as Flagged]
    M --> N[Escalate for Review]
```

### 6.2 User Management Flow

```mermaid
flowchart TD
    A[Admin Dashboard] --> B[User Management]
    B --> C[Search/Filter Users]
    C --> D[Select User]
    D --> E[View User Profile]
    E --> F{Action}
    F -->|View Details| G[Show Full Profile]
    F -->|Suspend| H[Suspend User]
    H --> I[Enter Reason]
    I --> J[User Suspended]
    J --> K[Notify User via Email]
    F -->|Ban| L[Ban User]
    L --> M[Confirm Ban]
    M --> N[User Banned]
    N --> O[Revoke All Access]
    F -->|Restore| P[Restore User]
    P --> Q[User Activated]
```

---

## 7. Error Handling Flows

### 7.1 Payment Failure Flow

```mermaid
flowchart TD
    A[Stripe Webhook: Payment Failed] --> B[Identify Subscription]
    B --> C[Mark as Past Due]
    C --> D[Send Email: Payment Failed]
    D --> E[Wait 3 Days]
    E --> F{Payment Recovered?}
    F -->|Yes| G[Mark as Active]
    F -->|No| H[Send Reminder Email]
    H --> I[Wait 4 Days]
    I --> J{Payment Recovered?}
    J -->|Yes| G
    J -->|No| K[Cancel Subscription]
    K --> L[Revoke Access]
    L --> M[Send Cancellation Email]
```

### 7.2 Session Expiry Flow

```mermaid
flowchart TD
    A[User Makes Request] --> B{Access Token Valid?}
    B -->|Yes| C[Process Request]
    B -->|No| D{Refresh Token Valid?}
    D -->|Yes| E[Get New Access Token]
    E --> F[Retry Request]
    F --> C
    D -->|No| G[Session Expired]
    G --> H[Show Login Modal]
    H --> I[User Re-authenticates]
    I --> J[Restore Session]
    J --> F
```

---

## 8. Notification Triggers

| Trigger | Recipient | Channel | Description |
|---------|-----------|---------|-------------|
| New Subscriber | Creator | Email, In-App | Someone subscribed |
| New Content | Subscriber | Email, In-App | Creator posted new content |
| Payment Received | Creator | Email | Payment for subscription |
| Payment Failed | Subscriber | Email | Subscription payment failed |
| Subscription Expiring | Subscriber | Email | 3 days before expiry |
| Content Approved | Creator | Email, In-App | Content passed moderation |
| Content Rejected | Creator | Email, In-App | Content failed moderation |
| Welcome | All | Email | After registration |
| Password Reset | All | Email | Password reset requested |

---

## 9. Edge Cases

| Scenario | Handling |
|----------|----------|
| **Offline Mode** | Show cached content, queue actions |
| **Expired Session** | Auto-refresh token, fallback to login |
| **Upload Timeout** | Retry mechanism, resume upload |
| **Concurrent Edits** | Last-write-wins with warning |
| **Deleted Creator** | Maintain access until subscription ends |
| **Banned User** | Immediate logout, email notification |
