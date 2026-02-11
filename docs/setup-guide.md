# Nexora - Complete Setup Guide

Step-by-step instructions to set up all required services for Nexora.

---

# 1️⃣ MONGODB SETUP

## Option A: Local MongoDB (Development)

### Windows Installation:
1. Go to: https://www.mongodb.com/try/download/community
2. Download "MongoDB Community Server" for Windows
3. Run installer, select "Complete" installation
4. ✅ Check "Install MongoDB as a Service"
5. ✅ Check "Install MongoDB Compass" (GUI tool)
6. Finish installation

### Start MongoDB:
```bash
# MongoDB runs as a Windows service automatically
# To check if running:
mongosh
```

### Connection String:
```
MONGODB_URI=mongodb://localhost:27017/nexora
```

---

## Option B: MongoDB Atlas (Production/Free Cloud)

### Steps:
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create free account
3. Click "Build a Database"
4. Choose "FREE" (M0 Sandbox)
5. Select region closest to you
6. Click "Create"

### Configure Access:
1. Database Access → Add New Database User
   - Username: `nexora_admin`
   - Password: Generate secure password
   - Role: "Atlas Admin"
   
2. Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP

### Get Connection String:
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your password

```
MONGODB_URI=mongodb+srv://nexora_admin:<password>@cluster0.xxxxx.mongodb.net/nexora?retryWrites=true&w=majority
```

---

# 2️⃣ STRIPE SETUP

## Create Account:
1. Go to: https://stripe.com
2. Click "Start now" → Create account
3. Verify email

## Get API Keys:
1. Login to Stripe Dashboard
2. Click "Developers" in left sidebar
3. Click "API keys"
4. You'll see:
   - **Publishable key**: `pk_test_...` (for frontend)
   - **Secret key**: `sk_test_...` (for backend)

```env
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
```

## Create Products & Prices (for Subscription Tiers):

### Method 1: Dashboard (Easy)
1. Products → Add Product
2. Name: "Silver Tier" (example)
3. Pricing: $9.99/month, Recurring
4. Save → Copy the Price ID (`price_xxxxx`)

### Method 2: API (Automatic - Done by Backend)
The backend will create products/prices automatically when creators make tiers.

## Configure Webhooks:
1. Developers → Webhooks
2. Add endpoint
3. URL: `https://your-domain.com/api/payments/webhook`
4. For local testing, use Stripe CLI (see below)
5. Select events:
   - `checkout.session.completed`
   - `invoice.paid`
   - `invoice.payment_failed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
6. Copy "Signing secret" → `STRIPE_WEBHOOK_SECRET`

```env
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
```

## Local Webhook Testing with Stripe CLI:
```bash
# Install Stripe CLI
# Windows (using Scoop):
scoop install stripe

# Or download from: https://stripe.com/docs/stripe-cli

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3001/api/payments/webhook

# Copy the webhook signing secret it shows
```

---

# 3️⃣ SENDGRID SETUP (Email)

## Create Account:
1. Go to: https://signup.sendgrid.com/
2. Create free account (100 emails/day free)
3. Complete verification

## Create API Key:
1. Settings → API Keys
2. Click "Create API Key"
3. Name: "Nexora"
4. Permissions: "Full Access"
5. Copy the API key immediately (only shown once!)

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.xxxxxxxxxxxxxxxxxxxxxxxx
```

## Verify Sender:
1. Settings → Sender Authentication
2. Choose "Single Sender Verification" (for testing)
3. Add your email address
4. Click verification link in email

```env
EMAIL_FROM=your-verified-email@domain.com
```

## Optional: Domain Authentication (Production)
1. Settings → Sender Authentication
2. "Authenticate Your Domain"
3. Add DNS records to your domain
4. Better deliverability

---

# 4️⃣ CLOUDFLARE R2 SETUP (File Storage)

## Create Account:
1. Go to: https://dash.cloudflare.com/sign-up
2. Create free account

## Enable R2:
1. Left sidebar → R2
2. Click "Enable R2"
3. Add payment method (required but free tier generous)
   - 10GB storage free
   - 1 million requests/month free

## Create Bucket:
1. R2 → Create bucket
2. Name: `nexora-content`
3. Location: Auto or choose region
4. Click Create

## Get API Credentials:
1. R2 → Manage R2 API Tokens
2. Create API Token
3. Permissions: "Object Read & Write"
4. Specify bucket: `nexora-content`
5. Create Token
6. Copy credentials:

```env
R2_ACCOUNT_ID=your_account_id (from URL: dash.cloudflare.com/:account_id)
R2_ACCESS_KEY_ID=your_access_key_id
R2_SECRET_ACCESS_KEY=your_secret_access_key
R2_BUCKET_NAME=nexora-content
```

## Enable Public Access (for serving content):
1. Click on bucket → Settings
2. Public Access → Allow
3. Copy public URL:

```env
R2_PUBLIC_URL=https://pub-xxxxx.r2.dev
```

## Alternative: Custom Domain
1. Settings → Custom Domains
2. Add your domain (e.g., cdn.nexora.com)

---

# 5️⃣ LOCAL STORAGE (Development Alternative)

If you don't want to set up R2 for development, configure local storage:

### Create uploads folder:
```bash
cd backend/nexora-app
mkdir uploads
mkdir uploads/videos
mkdir uploads/images
mkdir uploads/audio
mkdir uploads/files
```

### Backend .env:
```env
STORAGE_TYPE=local
UPLOAD_PATH=./uploads
PUBLIC_URL=http://localhost:3001/uploads
```

The backend will need to serve static files and save uploads locally.

---

# 6️⃣ COMPLETE .ENV FILES

## Backend: `backend/nexora-app/.env`

```env
# Server
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/nexora

# JWT
JWT_SECRET=your-super-secure-jwt-secret-minimum-32-characters-long
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-super-secure-refresh-token-secret-minimum-32-chars
JWT_REFRESH_EXPIRES_IN=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# SendGrid (Email)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.your_sendgrid_api_key
EMAIL_FROM=noreply@nexora.com

# Cloudflare R2 (Storage)
R2_ACCOUNT_ID=your_cloudflare_account_id
R2_ACCESS_KEY_ID=your_r2_access_key
R2_SECRET_ACCESS_KEY=your_r2_secret_key
R2_BUCKET_NAME=nexora-content
R2_PUBLIC_URL=https://pub-xxxx.r2.dev

# Or for local storage
# STORAGE_TYPE=local
# UPLOAD_PATH=./uploads
# PUBLIC_URL=http://localhost:3001/uploads
```

## Frontend: `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

---

# 7️⃣ NODE.JS SETUP

## Install Node.js:
1. Go to: https://nodejs.org/
2. Download LTS version (20.x recommended)
3. Run installer
4. Verify installation:
```bash
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

---

# 8️⃣ GIT SETUP

## Install Git:
1. Go to: https://git-scm.com/download/win
2. Download and install
3. Verify:
```bash
git --version
```

---

# 9️⃣ OPTIONAL: REDIS (For Sessions/Caching)

If you want to add caching or session storage:

## Install Redis:
1. Download: https://github.com/microsoftarchive/redis/releases
2. Or use Docker:
```bash
docker run -d -p 6379:6379 redis
```

```env
REDIS_URL=redis://localhost:6379
```

---

# 🔟 VERIFICATION CHECKLIST

Run these commands to verify everything is set up:

```bash
# Check MongoDB
mongosh
> show dbs
> exit

# Check Node
node --version

# Check if env files exist
# Backend
cat backend/nexora-app/.env

# Frontend
cat frontend/.env.local

# Start backend
cd backend/nexora-app
npm install
npm run start:dev
# Should start without errors on port 3001

# Start frontend
cd frontend
npm install
npm run dev
# Should start on port 3000
```

---

# 🆘 TROUBLESHOOTING

## MongoDB won't connect:
- Check if MongoDB service is running
- Windows: Services → MongoDB → Start
- Verify connection string format

## Stripe webhooks not working:
- Use Stripe CLI for local testing
- Check webhook URL is correct
- Verify webhook secret is copied correctly

## SendGrid emails not sending:
- Verify sender email is verified
- Check API key is correct
- Check spam folder

## R2 upload failing:
- Verify all credentials are correct
- Check bucket permissions
- Ensure bucket name matches

## Port already in use:
```bash
# Find process using port
netstat -ano | findstr :3001

# Kill process
taskkill /PID <PID> /F
```

---

# 📋 QUICK REFERENCE

| Service | Dashboard URL |
|---------|---------------|
| MongoDB Atlas | https://cloud.mongodb.com |
| Stripe | https://dashboard.stripe.com |
| SendGrid | https://app.sendgrid.com |
| Cloudflare R2 | https://dash.cloudflare.com |

| Service | Free Tier |
|---------|-----------|
| MongoDB Atlas | 512MB storage |
| Stripe | No monthly fee, 2.9% + 30¢ per transaction |
| SendGrid | 100 emails/day |
| Cloudflare R2 | 10GB storage, 1M requests/month |

---

**Next Step:** After setting up all services, copy your credentials to the .env files and run the project!
