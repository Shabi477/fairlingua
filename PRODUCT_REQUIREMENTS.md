# FairLingua — Product Requirements Document

> **The ethical language learning marketplace where tutors thrive.**

---

## Table of Contents

1. [Vision & Mission](#vision--mission)
2. [Core Principles](#core-principles)
3. [Platform Overview](#platform-overview)
4. [Target Users](#target-users)
5. [Competitive Positioning](#competitive-positioning)
6. [Business Model](#business-model)
7. [Phase 1: MVP Features](#phase-1-mvp-features)
8. [Phase 2: Enhanced Features](#phase-2-enhanced-features-months-3-6)
9. [Phase 3: Excellent Features](#phase-3-excellent-features-months-6-12)
10. [Phase 4: Future Vision](#phase-4-future-vision-year-2)
11. [Safety & Trust](#safety--trust)
12. [Tech Stack](#tech-stack)
13. [Cost Estimates](#cost-estimates)
14. [Timeline](#timeline)
15. [Success Metrics](#success-metrics)

---

## Vision & Mission

### Vision
A world where language tutors are fairly compensated and empowered to do their best work, while students access quality education at reasonable prices.

### Mission
Build the most tutor-friendly language learning marketplace with excellent teaching tools and a supportive community — sustainable, ethical, and profitable.

### Tagline Options
- *"Where tutors thrive"*
- *"Fair pay. Real learning."*
- *"The ethical way to learn languages"*
- *"95% goes to tutors"*

---

## Core Principles

| Principle | Implementation |
|-----------|----------------|
| **Tutors are partners, not commodities** | 95% take-home pay, sliding fees, tutor community |
| **Transparency** | Students see exactly where money goes |
| **Sustainability** | Revenue always exceeds costs — no loss-making growth |
| **Accessibility** | Low-cost tutors can thrive, global students can afford |
| **Community over extraction** | Tutor hub, training, shared resources |
| **No dark patterns** | No aggressive upselling, no hidden fees |
| **Long-term thinking** | Sustainable growth over hyper-scaling |
| **Adults first** | 18+ only at launch, minors in later phases |

---

## Platform Overview

### What It Is
A language learning marketplace connecting adult students (18+) with language tutors worldwide, featuring:
- Integrated HD video lessons with screen sharing
- Purpose-built language learning tools (whiteboard, shared notes, vocabulary)
- Fair tutor compensation (95% take-home)
- Tutor community hub for sharing and training
- Direct tipping (100% to tutors)

### What It Is NOT
- An AI-only learning tool (humans are core)
- A race-to-the-bottom gig platform
- A VC-backed growth-at-all-costs company
- A platform that exploits tutors for investor returns

---

## Target Users

### Tutors
| Persona | Description |
|---------|-------------|
| **Global Tutor** | Teaches from low-income country, charges £3-10/hr, needs fair pay |
| **Professional Tutor** | Experienced teacher, charges £20-50/hr, wants good tools |
| **Native Speaker** | No formal training, offers conversation practice, casual |
| **Career Switcher** | Transitioning to tutoring, needs community support |

### Students
| Persona | Description |
|---------|-------------|
| **Budget Learner** | Wants affordable lessons, open to non-native tutors |
| **Serious Learner** | Preparing for exams, travel, or career, wants progress tracking |
| **Casual Learner** | Hobby learning, flexible schedule, conversation-focused |
| **Business Professional** | Needs language for work, willing to pay premium |

---

## Competitive Positioning

### Market Comparison

| Feature | Preply | Italki | Superprof | **FairLingua** |
|---------|--------|--------|-----------|----------------|
| Tutor take-home | 67-82% | 85% | 100%* | **95%** |
| Sliding fee scale | ❌ | ❌ | ❌ | **✅** |
| Lesson tools | Basic | ❌ None | ❌ None | **✅ Excellent** |
| Screen sharing | ✅ | ❌ | ❌ | **✅** |
| Whiteboard | Basic | ❌ | ❌ | **✅ Advanced** |
| Shared notes | ❌ | ❌ | ❌ | **✅** |
| Tutor community | ❌ | ❌ | ❌ | **✅** |
| Platform training | Basic | ❌ | ❌ | **✅** |
| Direct tipping | ❌ | ❌ | ❌ | **✅** |
| Transparent pricing | ⚠️ | ✅ | ✅ | **✅** |
| Integrated payments | ✅ | ✅ | ❌ | **✅** |
| Booking system | ✅ | ✅ | ❌ | **✅** |

*Superprof: Tutors keep 100% but platform provides no tools, payments, or booking — it's just a classifieds board.

### Our Unique Position
> **"The only language learning marketplace with fair tutor pay AND excellent built-in teaching tools."**

### Competitive Advantages
1. **95% tutor take-home** — No one else offers this
2. **Sliding fee scale** — Protects low-income tutors
3. **Excellent lesson room** — Better than "just use Zoom"
4. **Tutor community** — Reduces isolation, improves retention
5. **Training & support** — Tutors grow with us
6. **Direct tipping** — Builds tutor loyalty
7. **Ethical brand** — Marketing story tells itself

---

## Business Model

### Revenue Model

#### Sliding Platform Fee (Deducted from Tutor Earnings)

| Tutor Hourly Rate | Platform Fee | Tutor Keeps |
|-------------------|--------------|-------------|
| Under £5/hour | 5% | 95% |
| £5-15/hour | 8% | 92% |
| £15-30/hour | 12% | 88% |
| £30+/hour | 15% | 85% |

#### Payment Processing Fee
- Paid by **student** as transparent "service fee"
- Shown clearly at checkout: "Lesson: £10 + £0.50 service fee = £10.50"
- Covers Stripe fees (2.9% + 30p)

### Revenue Example: £10 Lesson (£5-15/hr Tier)

| Line Item | Amount |
|-----------|--------|
| Student pays | £10.50 |
| Service fee (Stripe) | -£0.50 |
| Net to platform | £10.00 |
| Platform fee (8%) | £0.80 |
| **Tutor receives** | **£9.20** |
| **Tutor take-home** | **92%** |

### Payout Optimization (Low-Income Tutors)
- **Batch weekly payouts** — Reduces fixed transaction fees
- **Wise for international** — Lower fees than bank transfers
- **Minimum £10 payout threshold** — Tutor can choose

### Additional Revenue Streams (Phase 2+)

| Revenue Stream | Description | Margin |
|----------------|-------------|--------|
| Premium tutor features | Analytics, priority listing | 90%+ |
| Featured listings | Promoted tutor profiles | 100% |
| Tutor training courses | Video courses, certifications | 85%+ |
| Resource marketplace | Tutors sell materials (10% cut) | 100% |
| Group lesson premium | +2% fee for group lessons | High |

### Break-Even Analysis

| Phase | Monthly Costs | Revenue Needed | Lessons at £0.80 avg fee |
|-------|---------------|----------------|---------------------------|
| MVP | ~£75-150 | £150 | ~190 lessons |
| Growth | ~£500 | £500 | ~625 lessons |
| Scale | ~£2,500 | £2,500 | ~3,125 lessons |

### Profitability Path

| Phase | Timeline | Lessons/Month | Monthly Profit |
|-------|----------|---------------|----------------|
| Building | Months 1-3 | 0 | -£150 (investment) |
| Beta | Months 4-6 | 50-200 | -£50 to break-even |
| Launch | Months 6-9 | 200-500 | +£100-300 |
| Growth | Months 9-18 | 500-2,000 | +£500-2,000 |
| Scale | Year 2+ | 2,000-10,000 | +£2,000-10,000 |

---

## Phase 1: MVP Features

**Goal:** Enough to validate with real users. ~8-12 weeks to build.

**Age Requirement:** Adults only (18+)

### 1.1 User Accounts & Profiles

| Feature | Tutor | Student | Priority |
|---------|-------|---------|----------|
| Sign up / Login | ✅ | ✅ | Must have |
| Email verification | ✅ | ✅ | Must have |
| Age confirmation (18+) | ✅ | ✅ | Must have |
| Profile photo | ✅ | ✅ | Must have |
| Bio / About me | ✅ | ✅ | Must have |
| Languages taught (with levels) | ✅ | — | Must have |
| Languages learning (with current level) | — | ✅ | Must have |
| Native language | ✅ | ✅ | Must have |
| Intro video upload (1-2 min) | ✅ | — | Must have |
| Timezone | ✅ | ✅ | Must have |
| Country | ✅ | ✅ | Must have |
| Hourly rate (in their currency) | ✅ | — | Must have |

### 1.2 Tutor Discovery

| Feature | Description | Priority |
|---------|-------------|----------|
| Search by language | "I want to learn Spanish" | Must have |
| Filter by price | Min-max range | Must have |
| Filter by availability | Rough time slots | Should have |
| Filter by native speaker | Yes/No | Should have |
| Tutor cards | Photo, name, rate, rating, intro | Must have |
| Tutor profile page | Full details + video | Must have |
| Watch intro video | Play without leaving page | Must have |

### 1.3 Booking & Scheduling

| Feature | Description | Priority |
|---------|-------------|----------|
| Tutor availability calendar | Tutor sets available slots | Must have |
| Book a lesson | Student picks slot, pays | Must have |
| Lesson lengths | 30, 45, 60 min options | Must have |
| Booking confirmation | Email to both | Must have |
| Calendar sync | Add to Google/Outlook/Apple | Should have |
| Reschedule (24h+ notice) | Self-service | Should have |
| Cancel (with policy) | Refund rules clear | Must have |
| Timezone handling | Show in user's local time | Must have |

### 1.4 Payments

| Feature | Description | Priority |
|---------|-------------|----------|
| Student pays at booking | Stripe checkout | Must have |
| Service fee shown separately | "Lesson £10 + £0.50 fee" | Must have |
| Funds held in escrow | Released after lesson | Must have |
| Tutor payout (weekly) | Via Wise or Stripe | Must have |
| Sliding platform fee | 5-15% based on rate | Must have |
| Payout dashboard | Tutor sees earnings | Must have |
| Transaction history | Both users | Should have |

### 1.5 Lesson Room (Core)

| Feature | Description | Priority |
|---------|-------------|----------|
| HD video call | 2-way video/audio | Must have |
| Screen sharing | Both tutor and student | Must have |
| Text chat | In-lesson messaging | Must have |
| Lesson timer | Visible countdown | Must have |
| Mute / camera toggle | Standard controls | Must have |
| Leave lesson button | End session / exit immediately | Must have |
| Connection quality indicator | Show if issues | Should have |
| Rejoin if disconnected | Auto-reconnect | Must have |

### 1.6 Language Tools (MVP)

| Feature | Description | Priority |
|---------|-------------|----------|
| Collaborative whiteboard | Draw, write, import images | Must have |
| Shared notes | Both can type, auto-saved | Must have |
| Vocabulary list | Add words during lesson | Should have |
| Text chat with history | Saved after lesson | Must have |

### 1.7 After the Lesson

| Feature | Description | Priority |
|---------|-------------|----------|
| Lesson summary saved | Notes, vocab accessible | Must have |
| Rate & review | Both directions | Must have |
| Book another lesson | Easy rebooking | Must have |
| Payment released to tutor | After lesson ends | Must have |

### 1.8 Tutor Dashboard

| Feature | Description | Priority |
|---------|-------------|----------|
| Upcoming lessons | Calendar view | Must have |
| Past lessons | History | Must have |
| Earnings overview | This week/month/total | Must have |
| Student list | Who they've taught | Should have |
| Profile settings | Edit availability, bio, rate | Must have |
| Payout settings | Bank/Wise details | Must have |

### 1.9 Student Dashboard

| Feature | Description | Priority |
|---------|-------------|----------|
| Upcoming lessons | Calendar view | Must have |
| Past lessons | With notes access | Must have |
| My tutors | Quick rebook | Must have |
| Progress overview | Hours learned | Should have |
| Payment history | Receipts | Must have |

### 1.10 Trust & Safety (MVP)

| Feature | Description | Priority |
|---------|-------------|----------|
| Age confirmation (18+) checkbox | At signup | Must have |
| Terms of service acceptance | Required | Must have |
| Email verification | Before using platform | Must have |
| Report user | Flag issues | Must have |
| Block user | Prevent all contact | Must have |
| In-app messaging only | No forced external contact | Must have |
| Escrow payments | Protection for both | Must have |
| Two-way ratings | After each lesson | Must have |
| Profile review (manual) | Before tutor goes live | Must have |
| Leave lesson button | Immediate exit | Must have |
| No-show policy | Clear rules | Must have |
| Cancellation policy | Clear rules | Must have |
| Privacy policy | Legal requirement | Must have |
| Refund policy | Clear rules | Must have |

---

## Phase 2: Enhanced Features (Months 3-6)

**Goal:** Improve lesson quality, add community, enhance language tools.

### 2.1 Enhanced Lesson Room

| Feature | Description |
|---------|-------------|
| Advanced whiteboard | Alphabet practice templates, lined paper |
| Sentence correction tool | Tutor marks errors with explanations |
| Audio recording | Record student speaking, playback |
| File sharing | PDFs, images during lesson |
| Screen annotation | Draw on shared screen |

### 2.2 Language-Specific Tools

| Feature | Description |
|---------|-------------|
| Vocabulary builder | Words auto-saved with translations |
| Flashcard mode | Quick vocab review in-lesson |
| Integrated dictionary | Click word → definition |
| Phrase bank | Save useful sentences |
| Language levels | Track A1→C2 progress |

### 2.3 Tutor Community Hub

| Feature | Description |
|---------|-------------|
| Discussion forum | Share ideas, ask questions |
| Resource sharing | Upload lesson materials for others |
| Teaching tips | Best practices, how-tos |
| Introduce yourself | New tutor intros |
| Language-specific groups | Spanish tutors, English tutors, etc. |

### 2.4 Between-Lesson Learning

| Feature | Description |
|---------|-------------|
| Flashcard review | Spaced repetition (from lesson vocab) |
| Homework assignments | Tutor assigns, student submits |
| Lesson notes access | Review past sessions |
| Progress streak | Encourage consistency |

### 2.5 Improved Discovery

| Feature | Description |
|---------|-------------|
| Trial lessons | Discounted first lesson |
| Availability matching | "Available when I'm free" |
| Specialties | Conversation, exam prep, business |
| Verified tutors | ID/qualification checks |

### 2.6 Tipping

| Feature | Description |
|---------|-------------|
| Tip after lesson | Optional, 100% to tutor |
| Tip any amount | Student chooses |
| Thank you message | With the tip |

### 2.7 Enhanced Safety

| Feature | Description |
|---------|-------------|
| ID verification (optional) | "Verified" badge |
| Qualification verification | Teaching certs, degrees |
| Pattern detection | Multiple reports = review |
| Warning system | Strike 1, Strike 2, Ban |
| Account suspension | Pending investigation |

---

## Phase 3: Excellent Features (Months 6-12)

**Goal:** Best-in-class lesson experience, add group lessons.

### 3.1 Advanced Lesson Features

| Feature | Description |
|---------|-------------|
| Session persistence | Resume where you left off |
| Lesson templates | Pre-built lesson structures |
| Media playback | Play audio/video clips together |
| Pronunciation comparison | Side-by-side waveforms |
| Real-time translation | Assist when stuck |

### 3.2 Platform Training

| Feature | Description |
|---------|-------------|
| Tutor onboarding course | How to teach online |
| Teaching methodologies | Video training |
| Certification badges | Complete training → badge on profile |
| Webinars | Live sessions with experts |

### 3.3 Student Features

| Feature | Description |
|---------|-------------|
| Learning goals | Set and track targets |
| Progress reports | Shareable summaries |
| Vocab mastery tracking | Words learned over time |
| Recommended tutors | Based on goals/history |

### 3.4 Group Lessons

| Feature | Description |
|---------|-------------|
| Small group lessons | 2-4 students |
| Lower price per student | More accessible |
| Higher tutor earnings | £5 x 3 students = £15/hour |
| Conversation practice | Peer speaking opportunities |

### 3.5 Mobile App

| Feature | Description |
|---------|-------------|
| iOS + Android | Full lesson experience |
| Push notifications | Reminders, messages |
| Offline flashcards | Review without internet |

### 3.6 Minor Support (If Adding Under-18s)

| Feature | Description |
|---------|-------------|
| Age verification with ID | For students under 18 |
| Parental consent flow | Parent approves account |
| Parent account linking | Parent can view lessons/messages |
| Background checks | Required for tutors teaching minors |
| Safeguarding training | Required course for tutors |
| Modified messaging rules | Parent visibility |
| Parent dashboard | Oversight of lessons and progress |

---

## Phase 4: Future Vision (Year 2+)

| Feature | Description |
|---------|-------------|
| AI lesson summaries | Auto-generated after lesson |
| AI vocabulary extraction | Auto-detect new words taught |
| Speaking practice bot | AI conversation between lessons |
| Parent/manager dashboard | Track student progress |
| Corporate accounts | Company language training |
| Resource marketplace | Tutors sell materials |
| White-label for schools | B2B offering |
| API for integrations | Partner ecosystems |

---

## Safety & Trust

### Adults Only at MVP (18+)

| Simplified By Adults-Only | Impact |
|---------------------------|--------|
| No parental consent flows | Simpler onboarding |
| No parent dashboards | Less development |
| No mandatory background checks | Lower cost |
| No safeguarding training required | Faster tutor onboarding |
| Simpler legal requirements | COPPA/child protection laws don't apply |
| Less liability | Adults responsible for themselves |

### MVP Safety Implementation

| Feature | Implementation |
|---------|----------------|
| Age confirmation | Checkbox: "I confirm I am 18 years or older" |
| Terms of service | Required acceptance at signup |
| Email verification | Before account activation |
| Profile review | Manual check before tutor goes live |
| Report user | Button on all profiles and in lesson |
| Block user | Immediate prevention of contact |
| Escrow payments | Funds held until lesson completes |
| In-app messaging | No forced external contact sharing |
| Lesson logging | System records who joined, duration |
| Leave lesson | One-click exit from any lesson |

### Cancellation & No-Show Policies

#### Student No-Show
| Scenario | Outcome |
|----------|---------|
| Doesn't join within 10 min | Lesson marked as completed |
| | Tutor receives full payment |
| | Student can dispute once (then flagged) |

#### Tutor No-Show
| Scenario | Outcome |
|----------|---------|
| Doesn't join within 10 min | Lesson auto-cancelled |
| | Student gets full refund |
| | Tutor gets warning |
| | 3 no-shows = suspension |

#### Cancellation Policy
| Who | When | Outcome |
|-----|------|---------|
| Student | 24h+ before | Full refund |
| Student | 12-24h before | 50% refund |
| Student | <12h before | No refund |
| Tutor | 24h+ before | No penalty |
| Tutor | <24h before | Warning + student notified |
| Tutor | Repeated late cancels | Demotion in search |

### Dispute Resolution Process

```
1. Issue reported by user
      ↓
2. Both parties notified
      ↓
3. Platform reviews evidence (lesson logs, messages)
      ↓
4. Decision within 48-72 hours
      ↓
5. Outcome:
   - Refund issued, OR
   - Payment released, OR
   - Warning given, OR
   - Account suspended
      ↓
6. Appeal option (one time)
```

### Required Policies (Documentation)

| Policy | Purpose |
|--------|---------|
| Terms of Service | Legal agreement, user responsibilities |
| Community Guidelines | Expected behavior, what's not allowed |
| Privacy Policy | Data handling, GDPR compliance |
| Refund Policy | When students get money back |
| Cancellation Policy | Rules for canceling lessons |
| Tutor Standards | Requirements to be a tutor |
| Dispute Resolution | How conflicts are handled |
| Banned Content | What's explicitly prohibited |

### Future: Minor Safety (Phase 3+)

When/if adding under-18 students:

| Requirement | Implementation |
|-------------|----------------|
| Age verification | Date of birth + ID for minors |
| Parental consent | Parent email + approval required |
| Parent account link | Parent can view lessons/messages |
| Background checks | Required for tutors teaching minors |
| Safeguarding training | Mandatory course for tutors |
| No private messaging | All comms visible to parent |
| Recording available | Parent can request lesson recordings |
| Clear reporting path | For safeguarding concerns |

---

## Tech Stack

### Recommended Technologies

| Layer | Technology | Why |
|-------|------------|-----|
| **Frontend** | Next.js 14 + React | Fast, SEO-friendly, unified stack |
| **Styling** | Tailwind CSS | Rapid development |
| **Backend** | Next.js API Routes | Same stack, serverless |
| **Database** | Supabase (PostgreSQL) | Auth + DB + Storage + Realtime |
| **Auth** | Supabase Auth | Email, OAuth, secure |
| **Video Calls** | Daily.co | Reliable, screen share included |
| **Whiteboard** | tldraw (open source) | Beautiful, collaborative |
| **Shared Notes** | Yjs + TipTap | Real-time collaboration |
| **Payments** | Stripe Connect | Handles marketplace payouts |
| **International Payouts** | Wise Business API | Low fees globally |
| **File Storage** | Cloudflare R2 | Cheap, free bandwidth |
| **Video Storage** | Cloudflare R2 | Tutor intro videos |
| **Email** | Resend | Transactional emails |
| **Hosting** | Vercel | Easy deploys, good free tier |

### Why This Stack

| Benefit | Explanation |
|---------|-------------|
| **Mostly free at start** | Free tiers until real usage |
| **Scales with usage** | Pay-as-you-go pricing |
| **Modern & maintainable** | Industry standard tools |
| **Open source where possible** | No lock-in for core features |
| **JavaScript throughout** | One language, faster development |

---

## Cost Estimates

### Video Costs (Live Lessons)

| Provider | Model | Cost per 1-Hour Lesson (2 people) |
|----------|-------|-----------------------------------|
| Daily.co | Per participant-minute | ~£0.48 |
| 100ms | Per participant-minute | ~£0.36 |
| Self-hosted Jitsi | Server costs | ~£0.10-0.15 |

### Storage Costs (Tutor Intro Videos)

| Content | Size (1,000 tutors) | Cloudflare R2 Cost |
|---------|---------------------|-------------------|
| 1-min intro videos (720p) | ~15 GB | £0.23/month |
| Training videos (50 hours) | ~150 GB | £2.25/month |
| Resources (PDFs, docs) | ~10 GB | £0.15/month |
| **Total** | ~175 GB | **~£2.65/month** |

Streaming: **Free** with Cloudflare R2

### Monthly Cost Estimates

#### MVP Phase (0-500 Users)

| Service | Cost |
|---------|------|
| Vercel (hosting) | £0-20 |
| Supabase (DB + Auth) | £0-25 |
| Daily.co (video) | £50-150 |
| Cloudflare R2 (storage) | £1-5 |
| Resend (email) | £0-20 |
| Stripe | 2.9% + 30p/tx |
| Wise | ~0.5-1% on payouts |
| Domain | ~£1 |
| **Total** | **£75-225/month** |

#### Growth Phase (500-2,000 Users)

| Service | Cost |
|---------|------|
| Vercel | £20 |
| Supabase | £25-50 |
| Daily.co | £200-400 |
| Cloudflare R2 | £5-15 |
| Resend | £20-50 |
| **Total** | **£300-550/month** |

#### Scale Phase (2,000-10,000 Users)

| Service | Cost |
|---------|------|
| Vercel | £20-100 |
| Supabase | £50-200 |
| Daily.co | £500-2,000 |
| Cloudflare R2 | £25-100 |
| Resend | £50-100 |
| **Total** | **£800-2,500/month** |

### Key Insight: Video is the Main Cost

At 1,000 lessons/month × 45 min avg:
- Daily.co: ~£180-360/month
- This scales directly with lesson volume
- Revenue also scales with lesson volume ✓

---

## Timeline

### MVP Build Timeline (8-12 Weeks)

| Week | Milestone | Deliverable |
|------|-----------|-------------|
| 1-2 | Setup + Auth | Users can sign up, verify email |
| 3-4 | Profiles | Tutors and students complete profiles |
| 5-6 | Discovery + Booking | Students find and book tutors |
| 7-8 | Payments | Stripe integration, escrow |
| 9-10 | Lesson Room | Video + whiteboard + notes |
| 11-12 | Polish + Launch | Bug fixes, soft launch |

### Full Roadmap

| Phase | Timeline | Focus |
|-------|----------|-------|
| Phase 1: MVP | Months 1-3 | Core platform, launch |
| Phase 2: Enhanced | Months 3-6 | Community, better tools |
| Phase 3: Excellent | Months 6-12 | Groups, mobile, training |
| Phase 4: Future | Year 2+ | AI, marketplace, B2B |

---

## Success Metrics

### MVP Phase (First 3 Months)

| Metric | Month 1 Target | Month 3 Target |
|--------|----------------|----------------|
| Tutors signed up | 20 | 100 |
| Students signed up | 50 | 300 |
| Lessons completed | 50 | 500 |
| Revenue | £40 | £400 |
| Tutor retention | 80% | 80% |
| Student rebooking rate | 40% | 50% |

### Growth Phase (Year 1)

| Metric | Month 6 | Month 12 |
|--------|---------|----------|
| Active tutors | 250 | 750 |
| Active students | 1,000 | 4,000 |
| Lessons/month | 2,000 | 8,000 |
| Monthly revenue | £1,600 | £6,400 |
| Monthly profit | £1,000 | £4,000 |

### Key Performance Indicators

| KPI | Why It Matters | Target |
|-----|----------------|--------|
| **Tutor take-home %** | Core promise | 95%+ |
| **Tutor retention** | Community health | >80% |
| **Student rebooking** | Product-market fit | >50% |
| **Lesson completion rate** | Quality indicator | >95% |
| **Time to first booking** | Onboarding efficiency | <7 days |
| **Net Promoter Score** | Overall satisfaction | >50 |

---

## Appendix: Feature Exclusions (Not in MVP)

| Feature | Reason | When to Add |
|---------|--------|-------------|
| Mobile app | Web works on mobile | Phase 3 |
| Group lessons | Adds complexity | Phase 3 |
| AI features | Not core to validation | Phase 4 |
| Resource marketplace | Distraction from core | Phase 3 |
| Tutor training videos | Need tutors first | Phase 2 |
| Advanced flashcard system | Nice-to-have | Phase 2 |
| Minor support (under 18) | Safety complexity | Phase 3 |
| Background checks | Cost, not required for adults | Phase 3 |

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | January 31, 2026 | Initial PRD created |

---

*FairLingua — Where tutors thrive.*
