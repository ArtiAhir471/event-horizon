# 🚀 Deployment Guide - EventHorizon

Complete guide to deploying your EventHorizon platform to production.

---

## 📋 Pre-Deployment Checklist

### **1. Code Preparation**
- [ ] All features tested locally
- [ ] No console errors or warnings
- [ ] TypeScript compilation successful
- [ ] Linting passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)
- [ ] Environment variables configured
- [ ] API routes tested
- [ ] Database migrations ready

### **2. Security**
- [ ] Environment variables secured
- [ ] API keys rotated for production
- [ ] CORS configured properly
- [ ] Rate limiting implemented
- [ ] Input validation on all forms
- [ ] SQL injection prevention
- [ ] XSS protection enabled
- [ ] HTTPS enforced

### **3. Performance**
- [ ] Images optimized
- [ ] Code splitting configured
- [ ] Lazy loading implemented
- [ ] Caching strategy defined
- [ ] CDN configured
- [ ] Database indexes created
- [ ] API response times acceptable

---

## 🌐 Deployment Options

### **Option 1: Firebase Hosting (Requested)**

**Why Firebase?**
- ✅ Free tier is generous.
- ✅ Integrated with the database and auth we just set up.
- ✅ Supports Next.js via "Web Frameworks".

**Steps:**

1.  **Install Firebase Tools**
    ```bash
    npm install -g firebase-tools
    ```

2.  **Login to Firebase**
    ```bash
    npx firebase login
    ```

3.  **Initialize Project**
    ```bash
    npx firebase init hosting
    # 1. Select "Use an existing project" (the one you created in console.firebase.google.com)
    # 2. Detected an existing Next.js codebase. Proceed? Yes
    # 3. Source directory: . (current directory)
    # 4. Region: us-central1 (or closest to you)
    # 5. Automatic builds with GitHub? (Optional, say No for now)
    ```

4.  **Deploy**
    ```bash
    npx firebase deploy
    ```

### **Option 2: Vercel (Alternative)**

**Why Vercel?**
- ✅ Built for Next.js
- ✅ Automatic deployments
- ✅ Edge network (CDN)
- ✅ Serverless functions
- ✅ Free tier available
- ✅ Easy environment variables

**Steps:**

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
# From project root
vercel

# For production
vercel --prod
```

4. **Configure Environment Variables**
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Add all variables from `.env.local`
- Separate variables for Production, Preview, and Development

5. **Custom Domain** (Optional)
- Go to Settings → Domains
- Add your custom domain
- Update DNS records as instructed

**Automatic Deployments:**
- Connect GitHub repository
- Every push to `main` branch deploys to production
- Pull requests create preview deployments

---

### **Option 2: AWS (Advanced)**

**Components Needed:**
- EC2 or ECS for hosting
- RDS for PostgreSQL
- S3 for file storage
- CloudFront for CDN
- Route 53 for DNS
- Certificate Manager for SSL

**Steps:**

1. **Set up RDS Database**
```bash
# Create PostgreSQL instance
aws rds create-db-instance \
  --db-instance-identifier eventhorizon-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password your-password \
  --allocated-storage 20
```

2. **Set up S3 Bucket**
```bash
aws s3 mb s3://eventhorizon-uploads
aws s3api put-bucket-cors --bucket eventhorizon-uploads --cors-configuration file://cors.json
```

3. **Deploy with Docker**

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

4. **Build and Push to ECR**
```bash
# Build image
docker build -t eventhorizon .

# Tag for ECR
docker tag eventhorizon:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/eventhorizon:latest

# Push to ECR
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/eventhorizon:latest
```

5. **Deploy to ECS**
```bash
# Create ECS cluster, task definition, and service
# Use AWS Console or CLI
```

---

### **Option 3: DigitalOcean App Platform**

**Steps:**

1. **Connect GitHub Repository**
- Go to DigitalOcean → Apps → Create App
- Connect your GitHub account
- Select repository

2. **Configure Build Settings**
```yaml
name: eventhorizon
services:
  - name: web
    github:
      repo: your-username/eventhorizon
      branch: main
    build_command: npm run build
    run_command: npm start
    environment_slug: node-js
    envs:
      - key: DATABASE_URL
        value: ${db.DATABASE_URL}
      - key: NEXTAUTH_SECRET
        value: your-secret
```

3. **Add Database**
- Add PostgreSQL database component
- Connect to your app

4. **Deploy**
- Click "Deploy"
- App Platform handles everything

---

### **Option 4: Self-Hosted (VPS)**

**Requirements:**
- Ubuntu 22.04 LTS server
- Node.js 18+
- PostgreSQL 14+
- Nginx
- PM2

**Steps:**

1. **Set up Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2
```

2. **Set up Database**
```bash
sudo -u postgres psql
CREATE DATABASE eventhorizon;
CREATE USER eventhorizon_user WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE eventhorizon TO eventhorizon_user;
\q
```

3. **Deploy Application**
```bash
# Clone repository
git clone https://github.com/your-username/eventhorizon.git
cd eventhorizon

# Install dependencies
npm install

# Build application
npm run build

# Start with PM2
pm2 start npm --name "eventhorizon" -- start
pm2 save
pm2 startup
```

4. **Configure Nginx**

Create `/etc/nginx/sites-available/eventhorizon`:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/eventhorizon /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **Set up SSL with Let's Encrypt**
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔐 Environment Variables Setup

### **Production Environment Variables**

```env
# Application
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production

# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# Authentication
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email
RESEND_API_KEY=re_live_...

# Storage
CLOUDINARY_CLOUD_NAME=your-cloud
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret
```

---

## 📊 Monitoring & Analytics

### **1. Set up Sentry (Error Tracking)**

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

### **2. Set up Google Analytics**

Add to `src/app/layout.tsx`:
```typescript
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

### **3. Set up Uptime Monitoring**

Use services like:
- UptimeRobot
- Pingdom
- StatusCake

---

## 🔄 CI/CD Pipeline

### **GitHub Actions Example**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🧪 Post-Deployment Testing

### **Checklist:**
- [ ] Homepage loads correctly
- [ ] All routes accessible
- [ ] Authentication works
- [ ] Payment flow functional
- [ ] Email sending works
- [ ] File uploads work
- [ ] Database connections stable
- [ ] API endpoints responding
- [ ] Mobile responsive
- [ ] SSL certificate valid
- [ ] Performance acceptable (< 3s load time)
- [ ] No console errors

### **Performance Testing:**
```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun --collect.url=https://yourdomain.com
```

---

## 🔧 Troubleshooting

### **Common Issues:**

**1. Build Fails**
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

**2. Environment Variables Not Loading**
- Check variable names (must start with `NEXT_PUBLIC_` for client-side)
- Restart development server
- Redeploy on Vercel

**3. Database Connection Issues**
- Check DATABASE_URL format
- Verify database is accessible
- Check firewall rules

**4. 500 Internal Server Error**
- Check server logs
- Verify all environment variables are set
- Check API route implementations

---

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [AWS Deployment Guide](https://aws.amazon.com/getting-started/)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)

---

**🎉 Congratulations! Your EventHorizon platform is now live!**
