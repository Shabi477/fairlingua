# FairLingua Design Reference

FairLingua Design System
The current FairLingua UI needs a complete redesign. Please restyle the entire app using this design system.

## About FairLingua
FairLingua is a language tutoring marketplace that pays tutors fairly — especially those in developing countries who are exploited by other platforms. Students find language tutors, book lessons, and learn via video sessions.

## Brand Personality
The design should feel:
- **Trustworthy** — both tutors and students need to trust this platform
- **Warm & Human** — real people connecting across cultures
- **Global** — celebrating diversity, not defaulting to Western aesthetics
- **Professional** — this is education, not entertainment
- **Transparent** — nothing hidden, fair and honest

## Fonts

Use Google Fonts: **Lato** (clean, friendly, reads well globally)
```jsx
// In layout.tsx
import { Lato } from 'next/font/google'

const lato = Lato({ 
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '700', '900'],
})
```
```css
/* Typography Scale */
h1 { font-size: 2.25rem; font-weight: 700; line-height: 1.2; color: var(--gray-900); }
h2 { font-size: 1.75rem; font-weight: 700; line-height: 1.3; color: var(--gray-900); }
h3 { font-size: 1.25rem; font-weight: 600; line-height: 1.4; color: var(--gray-900); }
.body-lg { font-size: 1.125rem; line-height: 1.6; color: var(--gray-700); }
.body { font-size: 1rem; line-height: 1.6; color: var(--gray-700); }
.body-sm { font-size: 0.875rem; line-height: 1.5; color: var(--gray-600); }
.caption { font-size: 0.75rem; line-height: 1.4; color: var(--gray-500); }
```

## Color Palette
```css
:root {
  /* Primary - Warm Teal (trustworthy but not cold) */
  --primary-700: #0F766E;        /* Hover/active states */
  --primary-600: #14B8A6;        /* Main buttons, links, accents */
  --primary-500: #2DD4BF;        /* Lighter accents */
  --primary-100: #CCFBF1;        /* Light backgrounds */
  --primary-50: #F0FDFA;         /* Very subtle backgrounds */

  /* Secondary - Warm Orange (energy, warmth, human) */
  --secondary-600: #EA580C;      /* Accent highlights, CTAs that need attention */
  --secondary-500: #F97316;      /* Badges, notifications */
  --secondary-100: #FFEDD5;      /* Light accent backgrounds */

  /* Neutrals */
  --gray-900: #1E293B;           /* Headings */
  --gray-700: #334155;           /* Body text */
  --gray-600: #475569;           /* Secondary text */
  --gray-500: #64748B;           /* Muted text */
  --gray-400: #94A3B8;           /* Placeholder, disabled */
  --gray-300: #CBD5E1;           /* Borders */
  --gray-200: #E2E8F0;           /* Dividers, light borders */
  --gray-100: #F1F5F9;           /* Card backgrounds */
  --gray-50: #F8FAFC;            /* Page backgrounds */
  --white: #FFFFFF;

  /* Status */
  --success: #16A34A;
  --success-light: #DCFCE7;
  --warning: #CA8A04;
  --warning-light: #FEF9C3;
  --error: #DC2626;
  --error-light: #FEE2E2;

  /* Special - Fair Wage Badge */
  --fair-wage: #16A34A;          /* Green - ethical highlight */
  --fair-wage-light: #DCFCE7;
}
```

## Tailwind Config
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          500: '#2DD4BF',
          600: '#14B8A6',
          700: '#0F766E',
        },
        secondary: {
          100: '#FFEDD5',
          500: '#F97316',
          600: '#EA580C',
        },
      },
      fontFamily: {
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
        'button': '0 1px 2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
}
```

---

## Core Components

### Buttons
```jsx
// Primary Button
<button className="
  px-6 py-3 
  bg-primary-600 hover:bg-primary-700 
  text-white font-semibold 
  rounded-xl 
  shadow-button hover:shadow-card
  transition-all duration-200
">
  Book Lesson
</button>

// Secondary Button
<button className="
  px-6 py-3 
  bg-white hover:bg-gray-50
  text-primary-700 font-semibold 
  border-2 border-primary-600
  rounded-xl 
  transition-all duration-200
">
  View Profile
</button>

// Accent Button (for high-visibility CTAs)
<button className="
  px-6 py-3 
  bg-secondary-600 hover:bg-secondary-700 
  text-white font-semibold 
  rounded-xl 
  shadow-button hover:shadow-card
  transition-all duration-200
">
  Start Free Trial
</button>

// Ghost Button
<button className="
  px-4 py-2 
  text-gray-600 hover:text-gray-900
  hover:bg-gray-100
  font-medium 
  rounded-lg 
  transition-all duration-200
">
  Cancel
</button>
```

### Tutor Card (Most Important Component!)
```jsx
<div className="
  bg-white 
  border border-gray-200 
  rounded-2xl 
  overflow-hidden
  shadow-card hover:shadow-card-hover
  transition-all duration-200
  group
">
  {/* Top Section - Photo + Quick Info */}
  <div className="p-5 flex gap-4">
    {/* Tutor Photo */}
    <div className="relative flex-shrink-0">
      <img 
        src={tutor.photo} 
        alt={tutor.name}
        className="w-20 h-20 rounded-2xl object-cover"
      />
      {/* Online Indicator */}
      {tutor.isOnline && (
        <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
      )}
    </div>
    
    {/* Basic Info */}
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2 mb-1">
        <h3 className="font-semibold text-gray-900 text-lg truncate">{tutor.name}</h3>
        {/* Fair Wage Badge */}
        <span className="
          flex-shrink-0
          inline-flex items-center gap-1
          px-2 py-0.5 
          bg-green-100 
          text-green-700 
          text-xs font-medium 
          rounded-full
        ">
          <CheckCircleIcon className="w-3 h-3" />
          Fair Pay
        </span>
      </div>
      
      {/* Country + Native Language */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
        <span className="text-lg">{tutor.countryFlag}</span>
        <span>{tutor.country}</span>
        <span className="text-gray-300">•</span>
        <span>Native {tutor.nativeLanguage}</span>
      </div>
      
      {/* Rating */}
      <div className="flex items-center gap-1.5">
        <StarIcon className="w-4 h-4 text-amber-400 fill-amber-400" />
        <span className="font-semibold text-gray-900">{tutor.rating}</span>
        <span className="text-gray-500 text-sm">({tutor.reviewCount} reviews)</span>
      </div>
    </div>
  </div>
  
  {/* Languages Taught */}
  <div className="px-5 pb-4">
    <div className="flex flex-wrap gap-2">
      {tutor.teachesLanguages.map(lang => (
        <span key={lang} className="
          px-2.5 py-1 
          bg-primary-50 
          text-primary-700 
          text-sm font-medium 
          rounded-lg
        ">
          {lang}
        </span>
      ))}
    </div>
  </div>
  
  {/* Bio Preview */}
  <div className="px-5 pb-4">
    <p className="text-gray-600 text-sm line-clamp-2">{tutor.bio}</p>
  </div>
  
  {/* Divider */}
  <div className="border-t border-gray-100" />
  
  {/* Bottom Section - Price + CTA */}
  <div className="px-5 py-4 flex items-center justify-between bg-gray-50">
    <div>
      <span className="text-2xl font-bold text-gray-900">${tutor.hourlyRate}</span>
      <span className="text-gray-500 text-sm"> / hour</span>
    </div>
    <button className="
      px-5 py-2.5 
      bg-primary-600 hover:bg-primary-700 
      text-white font-semibold 
      rounded-xl 
      transition-all duration-200
    ">
      Book Trial
    </button>
  </div>
</div>
```

### Tutor Card - Compact Version (for search results grid)
```jsx
<div className="
  bg-white 
  border border-gray-200 hover:border-primary-300
  rounded-2xl 
  p-4
  shadow-card hover:shadow-card-hover
  transition-all duration-200
  cursor-pointer
">
  <div className="flex gap-3">
    {/* Photo */}
    <div className="relative flex-shrink-0">
      <img 
        src={tutor.photo} 
        alt={tutor.name}
        className="w-16 h-16 rounded-xl object-cover"
      />
      {tutor.isOnline && (
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
      )}
    </div>
    
    {/* Info */}
    <div className="flex-1 min-w-0">
      <h4 className="font-semibold text-gray-900 truncate">{tutor.name}</h4>
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
        <span>{tutor.countryFlag}</span>
        <span className="truncate">{tutor.country}</span>
      </div>
      <div className="flex items-center gap-1">
        <StarIcon className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        <span className="text-sm font-medium text-gray-900">{tutor.rating}</span>
        <span className="text-xs text-gray-400">({tutor.reviewCount})</span>
      </div>
    </div>
    
    {/* Price */}
    <div className="text-right flex-shrink-0">
      <div className="font-bold text-gray-900">${tutor.hourlyRate}</div>
      <div className="text-xs text-gray-400">/hour</div>
    </div>
  </div>
  
  {/* Languages */}
  <div className="mt-3 flex flex-wrap gap-1.5">
    {tutor.teachesLanguages.slice(0, 3).map(lang => (
      <span key={lang} className="
        px-2 py-0.5 
        bg-gray-100 
        text-gray-600 
        text-xs font-medium 
        rounded-md
      ">
        {lang}
      </span>
    ))}
  </div>
</div>
```

### Search/Filter Bar
```jsx
<div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-card">
  <div className="flex flex-col lg:flex-row gap-4">
    {/* Language Select */}
    <div className="flex-1">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        I want to learn
      </label>
      <select className="
        w-full px-4 py-3 
        bg-white border border-gray-300 
        rounded-xl 
        text-gray-900
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
      ">
        <option>Spanish</option>
        <option>French</option>
        <option>German</option>
        <option>Japanese</option>
        <option>Mandarin</option>
        {/* etc */}
      </select>
    </div>
    
    {/* Price Range */}
    <div className="flex-1">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        Price per hour
      </label>
      <select className="
        w-full px-4 py-3 
        bg-white border border-gray-300 
        rounded-xl 
        text-gray-900
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
      ">
        <option>Any price</option>
        <option>$5 - $15</option>
        <option>$15 - $30</option>
        <option>$30 - $50</option>
        <option>$50+</option>
      </select>
    </div>
    
    {/* Availability */}
    <div className="flex-1">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        Availability
      </label>
      <select className="
        w-full px-4 py-3 
        bg-white border border-gray-300 
        rounded-xl 
        text-gray-900
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
      ">
        <option>Any time</option>
        <option>Morning (6am-12pm)</option>
        <option>Afternoon (12pm-6pm)</option>
        <option>Evening (6pm-12am)</option>
      </select>
    </div>
    
    {/* Search Button */}
    <div className="flex items-end">
      <button className="
        w-full lg:w-auto
        px-8 py-3 
        bg-primary-600 hover:bg-primary-700 
        text-white font-semibold 
        rounded-xl 
        transition-all duration-200
      ">
        Search Tutors
      </button>
    </div>
  </div>
  
  {/* Additional Filters Toggle */}
  <div className="mt-4 pt-4 border-t border-gray-100">
    <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
      <AdjustmentsIcon className="w-4 h-4" />
      More filters
      <ChevronDownIcon className="w-4 h-4" />
    </button>
  </div>
</div>
```

### Fair Wage Explainer (Key Differentiator!)
```jsx
<div className="bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-2xl p-6">
  <div className="flex items-start gap-4">
    <div className="
      w-12 h-12 
      rounded-xl 
      bg-green-100 
      flex items-center justify-center
      flex-shrink-0
    ">
      <HeartIcon className="w-6 h-6 text-green-600" />
    </div>
    <div>
      <h3 className="font-semibold text-gray-900 mb-1">Fair Pay Guarantee</h3>
      <p className="text-gray-600 text-sm mb-3">
        Unlike other platforms, FairLingua tutors keep <strong>85% of their earnings</strong>. 
        We believe great teachers deserve fair compensation, regardless of where they live.
      </p>
      <a href="/about/fair-pay" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
        Learn how we're different →
      </a>
    </div>
  </div>
</div>
```

### Review Card
```jsx
<div className="bg-white border border-gray-200 rounded-xl p-5">
  {/* Header */}
  <div className="flex items-center gap-3 mb-3">
    <img 
      src={review.studentPhoto} 
      alt={review.studentName}
      className="w-10 h-10 rounded-full object-cover"
    />
    <div className="flex-1">
      <h4 className="font-medium text-gray-900">{review.studentName}</h4>
      <p className="text-sm text-gray-500">{review.lessonsCompleted} lessons completed</p>
    </div>
    <div className="flex items-center gap-1">
      <StarIcon className="w-4 h-4 text-amber-400 fill-amber-400" />
      <span className="font-semibold text-gray-900">{review.rating}</span>
    </div>
  </div>
  
  {/* Review Text */}
  <p className="text-gray-600 mb-3">{review.text}</p>
  
  {/* Date */}
  <p className="text-sm text-gray-400">{review.date}</p>
</div>
```

### Booking Calendar Slot
```jsx
{/* Available Slot */}
<button className="
  px-3 py-2 
  bg-primary-50 hover:bg-primary-100
  border border-primary-200 hover:border-primary-300
  text-primary-700 
  text-sm font-medium 
  rounded-lg 
  transition-all duration-200
">
  10:00 AM
</button>

{/* Selected Slot */}
<button className="
  px-3 py-2 
  bg-primary-600
  text-white 
  text-sm font-medium 
  rounded-lg 
">
  10:00 AM
</button>

{/* Unavailable Slot */}
<button disabled className="
  px-3 py-2 
  bg-gray-100
  text-gray-400 
  text-sm 
  rounded-lg 
  cursor-not-allowed
">
  10:00 AM
</button>
```

### Navigation Header
```jsx
<header className="bg-white border-b border-gray-200 sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      {/* Logo */}
      <a href="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
          <GlobeIcon className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-gray-900">Fair<span className="text-primary-600">Lingua</span></span>
      </a>
      
      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-8">
        <a href="/find-tutors" className="text-gray-600 hover:text-gray-900 font-medium">
          Find Tutors
        </a>
        <a href="/become-tutor" className="text-gray-600 hover:text-gray-900 font-medium">
          Become a Tutor
        </a>
        <a href="/how-it-works" className="text-gray-600 hover:text-gray-900 font-medium">
          How It Works
        </a>
      </nav>
      
      {/* Auth Buttons */}
      <div className="flex items-center gap-3">
        <a href="/login" className="text-gray-600 hover:text-gray-900 font-medium">
          Log In
        </a>
        <a href="/signup" className="
          px-4 py-2 
          bg-primary-600 hover:bg-primary-700 
          text-white font-semibold 
          rounded-lg 
          transition-all duration-200
        ">
          Sign Up
        </a>
      </div>
    </div>
  </div>
</header>
```

---

## Page Layouts

### Landing Page Hero
```jsx
<section className="bg-gradient-to-b from-primary-50 to-white py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center max-w-3xl mx-auto mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        Learn a language with tutors who are <span className="text-primary-600">paid fairly</span>
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Connect with expert language tutors from around the world. 
        Great lessons, ethical prices, fair pay for teachers.
      </p>
      
      {/* Quick Search */}
      <div className="bg-white rounded-2xl shadow-card-hover p-2 flex flex-col sm:flex-row gap-2">
        <select className="flex-1 px-4 py-3 border-0 rounded-xl bg-gray-50 text-gray-900">
          <option>I want to learn...</option>
          <option>Spanish</option>
          <option>French</option>
          <option>German</option>
        </select>
        <button className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all">
          Find Tutors
        </button>
      </div>
    </div>
    
    {/* Trust Indicators */}
    <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
      <div className="flex items-center gap-2">
        <CheckCircleIcon className="w-5 h-5 text-green-500" />
        <span>Tutors keep 85% of earnings</span>
      </div>
      <div className="flex items-center gap-2">
        <CheckCircleIcon className="w-5 h-5 text-green-500" />
        <span>1,000+ verified tutors</span>
      </div>
      <div className="flex items-center gap-2">
        <CheckCircleIcon className="w-5 h-5 text-green-500" />
        <span>50+ languages</span>
      </div>
    </div>
  </div>
</section>
```

### Search Results Page
```jsx
<div className="min-h-screen bg-gray-50">
  <Header />
  
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Search Bar */}
    <SearchFilterBar className="mb-8" />
    
    {/* Results Header */}
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-gray-900">
        Spanish Tutors <span className="text-gray-400 font-normal">(247 available)</span>
      </h1>
      <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
        <option>Sort by: Recommended</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
        <option>Rating</option>
      </select>
    </div>
    
    {/* Results Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tutors.map(tutor => (
        <TutorCard key={tutor.id} tutor={tutor} />
      ))}
    </div>
    
    {/* Pagination */}
    <div className="mt-12 flex justify-center">
      {/* Pagination component */}
    </div>
  </main>
</div>
```

---

## Design Do's and Don'ts

### DO:
- Use warm teal (#14B8A6) as primary — trustworthy but not cold
- Show tutor photos prominently — this is a human service
- Display the Fair Pay badge on tutor cards — it's your differentiator
- Use country flags and names — celebrate the global community
- Keep plenty of whitespace — feels premium, not cramped
- Round corners generously (12-16px) — feels friendly

### DON'T:
- Use cold corporate blue — you're not a bank
- Hide pricing — be transparent
- Use stock photo vibes — feel authentic
- Overcrowd the tutor cards — let them breathe
- Use aggressive sales language — you're ethical, act like it
- Forget mobile — many tutors and students are on phones

---

## Key Pages to Restyle

1. **Landing Page** — Hero, value props, featured tutors, trust signals
2. **Search/Browse Tutors** — Filters, tutor card grid, sorting
3. **Tutor Profile** — Full profile, reviews, availability calendar, booking
4. **Booking Flow** — Select time, confirm, payment
5. **Student Dashboard** — Upcoming lessons, past lessons, messages
6. **Tutor Dashboard** — Schedule, earnings (show the fair pay!), students

Please restyle all existing pages to match this design system. Focus on making tutor cards look great first — they're the heart of the product.<!-- Paste your design information below -->

