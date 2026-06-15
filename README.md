# EBlind Store Chicago - Premium Window Treatments Landing Page & CRM

A modern, conversion-focused Next.js application for EBlind Store Chicago.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env.local

# Set up database
npm run db:push
npm run db:seed

# Run development server
npm run dev
```

Visit:
- Landing page: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

## 📋 Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- PostgreSQL + Prisma
- Tailwind CSS
- React Hook Form + Zod
- JWT Authentication

## 🏗️ Key Features

- **Premium Landing Page** - Conversion-focused design with appointment form
- **Admin Dashboard** - Manage consultation requests, track stats
- **Secure Authentication** - JWT + bcrypt password hashing
- **Form Validation** - Zod schemas with React Hook Form
- **Rate Limiting** - Prevent form spam
- **Responsive Design** - Mobile-first approach
- **SEO Ready** - Metadata and OpenGraph configured

## 📝 Configuration

Business details in `lib/config.ts`:
- Phone, email, address
- Service areas
- Product categories
- Navigation links

Content in `data/` folder:
- Services, FAQs, gallery
- Testimonials, service areas

## 🔐 Admin

Default credentials from `.env.local`:
- Email: admin@eblindstore.com (or ADMIN_SEED_EMAIL)
- Password: (from ADMIN_SEED_PASSWORD)

Features:
- View/filter consultation requests
- Update status and internal notes
- Quick call/email actions
- Real-time dashboard statistics

## 🚢 Deployment

Deploy to Vercel:
1. Push to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Auto-deploy on push

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com)

---

Proprietary - EBlind Store Chicago
