# Backend Integration Guide

## 🎯 Overview

This guide will help you integrate a backend into your EventHorizon platform. Choose the approach that best fits your needs.

---

## 🚀 Quick Start Options

### Option 1: Supabase (Fastest - Recommended for MVP)

**Pros:**
- ✅ Quick setup (< 30 minutes)
- ✅ Built-in authentication
- ✅ PostgreSQL database
- ✅ Real-time subscriptions
- ✅ File storage included
- ✅ Free tier available

**Setup:**

```bash
# Install Supabase client
npm install @supabase/supabase-js

# Install auth helpers for Next.js
npm install @supabase/auth-helpers-nextjs
```

**Configuration:**

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Add to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

4. Create `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

**Database Schema:**

```sql
-- Events table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  date TIMESTAMP NOT NULL,
  location TEXT NOT NULL,
  category TEXT,
  price DECIMAL(10,2),
  image_url TEXT,
  organizer_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tickets table
CREATE TABLE tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID REFERENCES events(id),
  user_id UUID REFERENCES auth.users(id),
  ticket_type TEXT NOT NULL,
  price DECIMAL(10,2),
  qr_code TEXT,
  status TEXT DEFAULT 'active',
  purchased_at TIMESTAMP DEFAULT NOW()
);

-- Attendees table
CREATE TABLE attendees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  event_id UUID REFERENCES events(id),
  checked_in BOOLEAN DEFAULT FALSE,
  checked_in_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

### Option 2: Prisma + PostgreSQL (Full Control)

**Pros:**
- ✅ Full control over database
- ✅ Type-safe queries
- ✅ Excellent TypeScript support
- ✅ Migration system
- ✅ Works with any PostgreSQL host

**Setup:**

```bash
# Install Prisma
npm install prisma @prisma/client
npm install -D prisma

# Initialize Prisma
npx prisma init
```

**Schema (`prisma/schema.prisma`):**

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String?
  role      String   @default("attendee")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  events    Event[]
  tickets   Ticket[]
  attendances Attendance[]
}

model Event {
  id          String   @id @default(uuid())
  title       String
  description String?
  date        DateTime
  location    String
  category    String?
  price       Decimal  @db.Decimal(10, 2)
  imageUrl    String?
  organizerId String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  organizer   User   @relation(fields: [organizerId], references: [id])
  tickets     Ticket[]
  attendances Attendance[]
  speakers    Speaker[]
  sponsors    Sponsor[]
}

model Ticket {
  id           String   @id @default(uuid())
  eventId      String
  userId       String
  ticketType   String
  price        Decimal  @db.Decimal(10, 2)
  qrCode       String?
  status       String   @default("active")
  purchasedAt  DateTime @default(now())
  
  event Event @relation(fields: [eventId], references: [id])
  user  User  @relation(fields: [userId], references: [id])
}

model Attendance {
  id          String    @id @default(uuid())
  userId      String
  eventId     String
  checkedIn   Boolean   @default(false)
  checkedInAt DateTime?
  createdAt   DateTime  @default(now())
  
  user  User  @relation(fields: [userId], references: [id])
  event Event @relation(fields: [eventId], references: [id])
  
  @@unique([userId, eventId])
}

model Speaker {
  id       String @id @default(uuid())
  name     String
  role     String
  bio      String?
  imageUrl String?
  eventId  String
  
  event Event @relation(fields: [eventId], references: [id])
}

model Sponsor {
  id           String @id @default(uuid())
  name         String
  tier         String
  contribution Decimal @db.Decimal(10, 2)
  logoUrl      String?
  eventId      String
  
  event Event @relation(fields: [eventId], references: [id])
}
```

**Run migrations:**

```bash
npx prisma migrate dev --name init
npx prisma generate
```

**Create Prisma client (`src/lib/prisma.ts`):**

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

---

## 🔐 Authentication

### Option 1: NextAuth.js

```bash
npm install next-auth @auth/prisma-adapter
```

**Create `src/app/api/auth/[...nextauth]/route.ts`:**

```typescript
import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // TODO: Implement your own logic
        return null
      }
    })
  ],
  pages: {
    signIn: '/login',
    signOut: '/logout',
    error: '/error',
  },
  session: {
    strategy: "jwt",
  },
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
```

### Option 2: Clerk

```bash
npm install @clerk/nextjs
```

**Wrap app in `src/app/layout.tsx`:**

```typescript
import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
```

---

## 💳 Payment Integration (Stripe)

```bash
npm install stripe @stripe/stripe-js
```

**Create Stripe client (`src/lib/stripe.ts`):**

```typescript
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})
```

**Create checkout session API (`src/app/api/checkout/route.ts`):**

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const { eventId, ticketType, price } = await request.json()

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${ticketType} Ticket`,
            },
            unit_amount: price * 100, // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/events/${eventId}`,
      metadata: {
        eventId,
        ticketType,
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    return NextResponse.json({ error: 'Error creating checkout session' }, { status: 500 })
  }
}
```

---

## 📧 Email Integration

### Option 1: Resend

```bash
npm install resend
```

**Create email client (`src/lib/email.ts`):**

```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendTicketEmail(to: string, ticketData: any) {
  await resend.emails.send({
    from: 'EventHorizon <noreply@eventhorizon.com>',
    to,
    subject: 'Your Event Ticket',
    html: `
      <h1>Your ticket for ${ticketData.eventTitle}</h1>
      <p>QR Code: ${ticketData.qrCode}</p>
    `,
  })
}
```

---

## 🔄 Real-time Features

### Socket.io

```bash
npm install socket.io socket.io-client
```

**Server setup (`src/lib/socket.ts`):**

```typescript
import { Server } from 'socket.io'

export function initSocket(server: any) {
  const io = new Server(server)

  io.on('connection', (socket) => {
    console.log('Client connected')

    socket.on('join-event', (eventId) => {
      socket.join(`event-${eventId}`)
    })

    socket.on('send-message', (data) => {
      io.to(`event-${data.eventId}`).emit('new-message', data)
    })
  })

  return io
}
```

---

## 📊 Example API Routes

### Get Events

```typescript
// src/app/api/events/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const events = await prisma.event.findMany({
    include: {
      organizer: true,
      _count: {
        select: { attendances: true }
      }
    }
  })
  
  return NextResponse.json(events)
}
```

### Create Event

```typescript
export async function POST(request: Request) {
  const body = await request.json()
  
  const event = await prisma.event.create({
    data: {
      ...body,
      organizerId: 'user-id', // Get from session
    }
  })
  
  return NextResponse.json(event)
}
```

---

## 🧪 Testing

```bash
npm install -D jest @testing-library/react @testing-library/jest-dom
```

**Example test:**

```typescript
import { render, screen } from '@testing-library/react'
import EventCard from '@/components/EventCard'

describe('EventCard', () => {
  it('renders event details', () => {
    render(<EventCard event={mockEvent} />)
    expect(screen.getByText('Global Tech Summit')).toBeInTheDocument()
  })
})
```

---

## 🚀 Deployment Checklist

- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Set up Stripe webhooks
- [ ] Configure email service
- [ ] Set up file storage
- [ ] Enable CORS if needed
- [ ] Set up monitoring (Sentry)
- [ ] Configure analytics
- [ ] Set up CI/CD pipeline
- [ ] Test payment flow
- [ ] Test email delivery
- [ ] Performance testing
- [ ] Security audit

---

## 📚 Additional Resources

- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)

---

**Need help? Check the [Quick Start Guide](./QUICK_START.md) or open an issue!**
