# FairLingua - Development TODO

## 📍 Current Phase: MVP (Phase 1)

Based on PRD Section 7: "Phase 1: MVP Features"

---

## ✅ Completed

### Frontend Pages (16 pages)
- [x] Landing page (`/`)
- [x] Find Tutors (`/find-tutors`)
- [x] Tutor Profile (`/tutor/[id]`)
- [x] Login (`/login`)
- [x] Signup (`/signup`)
- [x] Become a Tutor (`/become-tutor`)
- [x] How It Works (`/how-it-works`)
- [x] About (`/about`)
- [x] Student Dashboard (`/dashboard`)
- [x] Tutor Dashboard (`/tutor/dashboard`)
- [x] Tutor Schedule (`/tutor/schedule`)
- [x] Tutor Earnings (`/tutor/earnings`)
- [x] Messages (`/messages`)
- [x] Settings (`/settings`)
- [x] Booking Flow (`/book/[tutorId]`)
- [x] Booking Confirmed (`/booking-confirmed`)
- [x] Lesson Room (`/lesson/[id]`)

### Backend Setup
- [x] Supabase project created
- [x] Database schema created (profiles, tutor_profiles, lessons, reviews, messages, etc.)
- [x] Row Level Security policies configured
- [x] Supabase client/server setup
- [x] Auth middleware for protected routes
- [x] Login page connected to Supabase Auth
- [x] Signup page connected to Supabase Auth
- [x] Auth callback route (`/auth/callback`)
- [x] Redirect URL configured in Supabase (`http://localhost:3002/auth/callback`)
- [x] Seed data SQL file created (`supabase/seed.sql`)
- [x] Find Tutors page connected to Supabase (`/find-tutors`)
- [x] Tutor Profile page connected to Supabase (`/tutor/[id]`)
- [x] Booking page connected to Supabase (`/book/[tutorId]`)
- [x] GitHub repository created and code pushed

### Stripe Payments (IN PROGRESS)
- [x] Stripe packages installed
- [x] Stripe config with sliding platform fee calculation (5-15%)
- [x] Stripe client utility
- [x] Checkout API route (`/api/checkout`)
- [x] Stripe webhook handler (`/api/webhooks/stripe`)
- [x] Booking page integrated with Stripe Checkout
- [ ] Get Stripe API keys (test mode)
- [ ] Set up webhook endpoint in Stripe dashboard
- [ ] Test end-to-end payment flow
- [ ] Implement payout system for tutors

---

## 🔴 HIGH PRIORITY (MVP Required)

### 1. Payments (PRD 1.4) - Stripe Integration
- [ ] Set up Stripe Connect account
- [ ] Student pays at booking (Stripe Checkout)
- [ ] Show service fee separately ("Lesson £10 + £0.50 fee")
- [ ] Escrow: hold funds until lesson completes
- [ ] Tutor payout system (weekly via Stripe/Wise)
- [ ] Implement sliding platform fee (5-15% based on rate)
- [ ] Payout dashboard for tutors
- [ ] Transaction history

### 2. Video Calling (PRD 1.5) - Daily.co Integration
- [ ] Set up Daily.co account
- [ ] HD video call (2-way video/audio)
- [ ] Screen sharing (both tutor and student)
- [ ] Text chat in lesson
- [ ] Lesson timer (countdown)
- [ ] Mute / camera toggle
- [ ] Leave lesson button
- [ ] Connection quality indicator
- [ ] Auto-reconnect if disconnected

### 3. Language Tools (PRD 1.6)
- [ ] Collaborative whiteboard (tldraw)
- [ ] Shared notes (real-time, both can edit)
- [ ] Vocabulary list (add words during lesson)
- [ ] Text chat with history (saved after lesson)

### 4. Trust & Safety (PRD 1.10)
- [ ] Age confirmation (18+) checkbox at signup
- [ ] Email verification before using platform
- [ ] Report user button
- [ ] Block user functionality
- [ ] Lesson logging (who joined, duration)
- [ ] No-show policy implementation
- [ ] Cancellation policy implementation

### 5. Admin Dashboard (for platform operations)
- [ ] Admin login (`/admin`)
- [ ] Review pending tutor profiles before going live
- [ ] View all users (tutors & students)
- [ ] Handle disputes and refunds
- [ ] View platform revenue & metrics
- [ ] Manage payouts
- [ ] Suspend/ban accounts
- [ ] View reports from users

---

## 🟡 MEDIUM PRIORITY (MVP Should-Have)

### Connect Pages to Real Data
- [ ] Find Tutors page - fetch tutors from `tutor_profiles` table
- [ ] Tutor Profile page - fetch tutor details, reviews, availability
- [ ] Student Dashboard - fetch user's upcoming lessons, saved tutors
- [ ] Tutor Dashboard - fetch tutor's lessons, earnings, messages
- [ ] Messages page - real-time messaging with Supabase Realtime
- [ ] Booking flow - create lessons in database
- [ ] Settings page - update user profile

### Authentication Improvements
- [ ] **Enable Google OAuth in Supabase**
  - Go to Supabase Dashboard → Authentication → Providers → Google
  - Create OAuth credentials in Google Cloud Console
  - Add Client ID and Client Secret to Supabase
  - Test Google sign-in flow
- [ ] Create Forgot Password page (`/forgot-password`)
- [ ] Create Reset Password page (`/reset-password`)

### Calendar & Scheduling
- [ ] Tutor availability calendar (set available slots)
- [ ] Timezone handling (show in user's local time)
- [ ] Calendar sync (Google/Outlook/Apple) - PRD says "should have"
- [ ] Reschedule lesson (24h+ notice)

---

## 🟢 LOWER PRIORITY (Post-MVP)

### Tutor Features
- [ ] Tutor onboarding flow (after signup)
- [ ] Intro video upload (1-2 min)
- [ ] Tutor profile editing
- [ ] Trial lessons (discounted first lesson)

### After Lesson Features
- [ ] Lesson summary saved
- [ ] Rate & review (both directions)
- [ ] Book another lesson (easy rebooking)

### Phase 2 Features (Months 3-6)
- [ ] Tipping (100% to tutor)
- [ ] Tutor Community Hub
- [ ] Flashcard review
- [ ] Homework assignments
- [ ] ID verification (optional)

### Deployment
- [ ] Set up production environment variables
- [ ] Deploy to Vercel
- [ ] Configure production Supabase URLs
- [ ] Set up custom domain
- [ ] SSL certificate

---

## 📋 Required Policies (Need to Create)

- [ ] Terms of Service
- [ ] Privacy Policy
- [ ] Refund Policy
- [ ] Cancellation Policy
- [ ] Community Guidelines
- [ ] Tutor Standards
- [ ] Dispute Resolution Policy

---

## 📝 Notes

### Supabase Project Details
- **URL**: `https://bqevhtmqikdqkmjvblqd.supabase.co`
- **Dev Server**: `http://localhost:3002`

### Design System
- **Primary Color**: Teal (#14B8A6)
- **Font**: Lato (Google Fonts)
- **Fair Pay**: Tutors keep 85-95% of earnings (sliding scale)

### Key Tech Decisions (from PRD)
- **Video**: Daily.co
- **Whiteboard**: tldraw (open source)
- **Shared Notes**: Yjs + TipTap
- **Payments**: Stripe Connect
- **International Payouts**: Wise Business API

### Estimated Timeline (from PRD)
| Week | Focus |
|------|-------|
| 1-2 | Setup + Auth ✅ |
| 3-4 | Profiles ✅ |
| 5-6 | Discovery + Booking |
| 7-8 | Payments |
| 9-10 | Lesson Room |
| 11-12 | Polish + Launch |
