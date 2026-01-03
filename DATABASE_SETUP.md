# 🗄️ Database Setup Guide - EventHorizon

This guide will help you set up a **PostgreSQL database** for your EventHorizon platform using **Prisma ORM**.

---

## 🎯 Quick Start (Choose One Option)

### Option 1: Neon (Recommended - Free & Fast) ⚡

**Why Neon?**
- ✅ Free tier with 0.5GB storage
- ✅ Serverless PostgreSQL
- ✅ Auto-scaling
- ✅ No credit card required
- ✅ Perfect for development & production

**Setup Steps:**

1. **Create Account**
   - Go to [neon.tech](https://neon.tech)
   - Sign up with GitHub/Google

2. **Create Project**
   - Click "Create Project"
   - Name: `event-horizon-db`
   - Region: Choose closest to you
   - PostgreSQL version: 16 (latest)

3. **Get Connection String**
   - After creation, you'll see a connection string like:
   ```
   postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
   ```
   - Copy this entire string

4. **Add to .env**
   ```env
   DATABASE_URL="postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
   ```

---

### Option 2: Supabase (Great Alternative) 🚀

**Why Supabase?**
- ✅ Free tier with 500MB storage
- ✅ Built-in auth & storage
- ✅ Real-time capabilities
- ✅ Dashboard for data management

**Setup Steps:**

1. **Create Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up with GitHub

2. **Create Project**
   - Click "New Project"
   - Name: `event-horizon`
   - Database Password: (create a strong password)
   - Region: Choose closest to you

3. **Get Connection String**
   - Go to Project Settings → Database
   - Under "Connection string" → "URI"
   - Copy the connection string
   - Replace `[YOUR-PASSWORD]` with your actual password

4. **Add to .env**
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres"
   ```

---

### Option 3: Railway (Simple & Reliable) 🚂

**Why Railway?**
- ✅ $5 free credit monthly
- ✅ Very simple setup
- ✅ Great for small projects

**Setup Steps:**

1. **Create Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create Database**
   - Click "New Project"
   - Select "Provision PostgreSQL"

3. **Get Connection String**
   - Click on the PostgreSQL service
   - Go to "Connect" tab
   - Copy "Postgres Connection URL"

4. **Add to .env**
   ```env
   DATABASE_URL="postgresql://postgres:password@containers-us-west-xxx.railway.app:7432/railway"
   ```

---

### Option 4: Local PostgreSQL (Full Control) 💻

**Why Local?**
- ✅ Complete control
- ✅ No internet required
- ✅ Free forever
- ⚠️ Requires installation

**Setup Steps:**

#### Windows:
```powershell
# Install PostgreSQL using Chocolatey
choco install postgresql

# Or download installer from:
# https://www.postgresql.org/download/windows/
```

#### macOS:
```bash
# Install using Homebrew
brew install postgresql@16
brew services start postgresql@16
```

#### Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# Start service
sudo systemctl start postgresql
```

**Create Database:**
```bash
# Access PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE event_horizon;

# Create user (optional)
CREATE USER event_admin WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE event_horizon TO event_admin;

# Exit
\q
```

**Add to .env:**
```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/event_horizon"
```

---

## 🔧 After Setting Up Database

### Step 1: Update .env File

Add your DATABASE_URL to `.env`:

```env
# Database
DATABASE_URL="your_connection_string_here"

# Keep existing variables
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="56d3987ede4d13260a38b9179924a89fe7f0728edca7c3cc9540fd78e9429b2bc"

# Firebase (optional - can remove if switching fully to Prisma)
FIREBASE_PROJECT_ID="event-horizon-dev"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-fbsvc@event-horizon-dev.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="..."

# OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_ID=""
GITHUB_SECRET=""
```

### Step 2: Generate Prisma Client

```bash
npx prisma generate
```

### Step 3: Run Database Migrations

This will create all tables in your database:

```bash
npx prisma migrate dev --name init
```

You should see output like:
```
✔ Generated Prisma Client
✔ The following migration(s) have been created and applied:
  migrations/
    └─ 20240102_init/
       └─ migration.sql
```

### Step 4: (Optional) Seed Database with Sample Data

```bash
npx prisma db seed
```

### Step 5: View Your Database

Open Prisma Studio to see your data:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can:
- View all tables
- Add/edit/delete records
- Test relationships

---

## 📊 Database Schema Overview

Your database will have these tables:

### Core Tables:
- **User** - User accounts (organizers & attendees)
- **Event** - Event details
- **Ticket** - Purchased tickets
- **Attendance** - Check-in records
- **Speaker** - Event speakers
- **Sponsor** - Event sponsors

### Relationships:
```
User (1) ──→ (N) Event (organizer)
User (1) ──→ (N) Ticket (buyer)
User (1) ──→ (N) Attendance (attendee)
Event (1) ──→ (N) Ticket
Event (1) ──→ (N) Attendance
Event (1) ──→ (N) Speaker
Event (1) ──→ (N) Sponsor
```

---

## 🧪 Test Database Connection

Create a test file to verify connection:

```typescript
// test-db.ts
import { prisma } from './src/lib/prisma'

async function testConnection() {
  try {
    await prisma.$connect()
    console.log('✅ Database connected successfully!')
    
    const userCount = await prisma.user.count()
    console.log(`📊 Users in database: ${userCount}`)
    
    await prisma.$disconnect()
  } catch (error) {
    console.error('❌ Database connection failed:', error)
  }
}

testConnection()
```

Run it:
```bash
npx tsx test-db.ts
```

---

## 🔒 Security Best Practices

1. **Never commit .env file**
   - Already in .gitignore ✅

2. **Use strong passwords**
   - Minimum 16 characters
   - Mix of letters, numbers, symbols

3. **Enable SSL in production**
   - Most providers enable this by default
   - Check connection string has `?sslmode=require`

4. **Rotate credentials regularly**
   - Change database passwords every 90 days

5. **Use environment-specific databases**
   - Development: Local or free tier
   - Staging: Separate database
   - Production: Dedicated database

---

## 🚨 Troubleshooting

### Error: "Can't reach database server"
- ✅ Check internet connection
- ✅ Verify DATABASE_URL is correct
- ✅ Check if database service is running
- ✅ Verify firewall isn't blocking connection

### Error: "Authentication failed"
- ✅ Check username/password in connection string
- ✅ Ensure password special characters are URL-encoded
- ✅ Verify user has correct permissions

### Error: "Database does not exist"
- ✅ Create database first
- ✅ Check database name in connection string

### Error: "SSL connection required"
- ✅ Add `?sslmode=require` to connection string

### Migration Errors
```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name fix_schema
```

---

## 📚 Next Steps

After database setup:

1. ✅ Run migrations
2. ✅ Generate Prisma Client
3. ✅ Test connection
4. 🔄 Update API routes to use Prisma
5. 🔄 Create CRUD endpoints
6. 🔄 Add authentication middleware
7. 🔄 Implement data validation

---

## 🎓 Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [Neon Documentation](https://neon.tech/docs)
- [Supabase Documentation](https://supabase.com/docs)

---

**Ready to continue?** Once you've set up your database, we'll create comprehensive CRUD API routes! 🚀
