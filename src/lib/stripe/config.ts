import Stripe from 'stripe';

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

// Platform fee calculation based on PRD sliding scale
// Higher-priced tutors pay lower platform fee (reward quality)
export function calculatePlatformFee(lessonPrice: number): {
  platformFeePercent: number;
  platformFee: number;
  tutorPayout: number;
  studentServiceFee: number;
} {
  let platformFeePercent: number;
  
  // Sliding scale: 5-15% based on lesson price
  // Lower rates = higher fee (15%), Higher rates = lower fee (5%)
  if (lessonPrice >= 40) {
    platformFeePercent = 5; // Premium tutors keep 95%
  } else if (lessonPrice >= 30) {
    platformFeePercent = 8;
  } else if (lessonPrice >= 20) {
    platformFeePercent = 10;
  } else if (lessonPrice >= 15) {
    platformFeePercent = 12;
  } else {
    platformFeePercent = 15; // Entry-level tutors
  }
  
  const platformFee = Math.round(lessonPrice * (platformFeePercent / 100) * 100) / 100;
  const tutorPayout = lessonPrice - platformFee;
  
  // Small fixed service fee for students (transparent)
  const studentServiceFee = 0.50; // £0.50 / $0.50 flat fee
  
  return {
    platformFeePercent,
    platformFee,
    tutorPayout,
    studentServiceFee,
  };
}

// Convert price to Stripe amount (cents/pence)
export function toStripeAmount(amount: number): number {
  return Math.round(amount * 100);
}

// Convert from Stripe amount to display price
export function fromStripeAmount(amount: number): number {
  return amount / 100;
}
