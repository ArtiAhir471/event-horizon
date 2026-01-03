# 🎯 EventHorizon - Next-Generation Event Management Platform

<div align="center">

![EventHorizon](https://img.shields.io/badge/EventHorizon-v1.0.0-7c3aed?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**The only platform that combines enterprise-grade scalability with a designer's touch.**

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Documentation](#documentation) • [Contributing](#contributing)

</div>

---

## ✨ Features

### 🎟️ **For Attendees**
- **Smart Ticketing** - QR codes, digital wallets, instant downloads
- **AI-Powered Networking** - Intelligent matchmaking based on interests
- **Interactive Agenda** - Personalized schedules with live updates
- **Virtual Expo Halls** - Immersive 3D booth experiences
- **Gamification** - XP system, leaderboards, achievements
- **Community Feed** - Social networking with trending topics
- **Resource Center** - Access to slides, videos, and materials

### 🎯 **For Organisers**
- **Event Creation Wizard** - Multi-step guided setup
- **Real-time Analytics** - Live metrics and demographics
- **Attendee Management** - Check-in tracking and communication
- **Speaker Portal** - Profile management and session scheduling
- **Sponsor Hub** - Booth customization and lead tracking
- **Marketing Tools** - Email campaigns, promo codes, social media
- **Team Collaboration** - Role-based access control

### 👮 **For Staff**
- **QR Check-in System** - Fast attendee verification
- **Real-time Dashboard** - Live attendance tracking
- **Mobile-Optimized** - Works on tablets and phones

---

## 🎨 Design Philosophy

EventHorizon is built with a **premium-first** approach:

- 🌈 **Vibrant Gradient Theme** - Purple/blue aesthetic
- ✨ **Glass Morphism** - Frosted glass effects throughout
- 🎭 **Smooth Animations** - Delightful micro-interactions
- 📱 **Responsive Design** - Perfect on all devices
- 🌙 **Dark Mode** - Beautiful dark theme by default

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/event-horizon.git

# Navigate to project directory
cd event-horizon

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
event-horizon/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication pages
│   │   ├── (dashboard)/       # Dashboard layouts
│   │   │   ├── attendee/      # Attendee features
│   │   │   ├── organiser/     # Organiser features
│   │   │   └── staff/         # Staff features
│   │   ├── events/            # Public event pages
│   │   ├── pricing/           # Pricing page
│   │   └── page.tsx           # Landing page
│   ├── components/            # Reusable components
│   │   ├── ui/                # shadcn/ui components
│   │   └── navbar.tsx         # Navigation
│   └── lib/                   # Utilities
├── public/                    # Static assets
└── package.json
```

---

## 🛠️ Tech Stack

### Core
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Material-UI + shadcn/ui + Tailwind CSS
- **Icons:** Lucide React

### Planned Integrations
- **Database:** PostgreSQL + Prisma
- **Auth:** NextAuth.js / Clerk
- **Payments:** Stripe
- **Email:** Resend / SendGrid
- **Storage:** AWS S3 / Cloudinary
- **Real-time:** Socket.io / Pusher

---

## 📸 Screenshots

### Landing Page
![Landing Page](./screenshots/landing.png)

### Event Discovery
![Events](./screenshots/events.png)

### Attendee Dashboard
![Dashboard](./screenshots/dashboard.png)

### Analytics
![Analytics](./screenshots/analytics.png)

---

## 🗺️ Roadmap

### ✅ Phase 1: Frontend (Complete)
- [x] Landing page
- [x] Event discovery
- [x] Authentication pages
- [x] Attendee dashboard
- [x] Organiser dashboard
- [x] Staff features

### 🔄 Phase 2: Backend (In Progress)
- [ ] Database setup
- [ ] Authentication system
- [ ] API routes
- [ ] File storage

### 📋 Phase 3: Integration
- [ ] Payment processing
- [ ] Email notifications
- [ ] Real-time features
- [ ] Analytics tracking

### 🚀 Phase 4: Launch
- [ ] Testing
- [ ] Performance optimization
- [ ] SEO implementation
- [ ] Production deployment

---

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Database
DATABASE_URL="postgresql://..."

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email
RESEND_API_KEY="re_..."

# Storage
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

---

## 📚 Documentation

- [Quick Start Guide](./QUICK_START.md)
- [Feature Completion Report](./COMPLETION_REPORT.md)
- [API Documentation](./docs/API.md) *(Coming Soon)*
- [Deployment Guide](./docs/DEPLOYMENT.md) *(Coming Soon)*

---

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run linting
npm run lint

# Type checking
npm run type-check
```

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel
```

### Docker

```bash
docker build -t event-horizon .
docker run -p 3000:3000 event-horizon
```

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Material-UI](https://mui.com/) - React UI Library
- [shadcn/ui](https://ui.shadcn.com/) - Re-usable Components
- [Lucide](https://lucide.dev/) - Beautiful Icons
- [Vercel](https://vercel.com/) - Deployment Platform

---

## 📞 Support

- **Documentation:** [docs.eventhorizon.com](https://docs.eventhorizon.com)
- **Email:** support@eventhorizon.com
- **Discord:** [Join our community](https://discord.gg/eventhorizon)
- **Twitter:** [@EventHorizonHQ](https://twitter.com/EventHorizonHQ)

---

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/event-horizon&type=Date)](https://star-history.com/#yourusername/event-horizon&Date)

---

<div align="center">

**Built with ❤️ by the EventHorizon Team**

[Website](https://eventhorizon.com) • [Blog](https://blog.eventhorizon.com) • [Twitter](https://twitter.com/EventHorizonHQ)

</div>
