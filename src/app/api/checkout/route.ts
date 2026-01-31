import { NextRequest, NextResponse } from 'next/server';
import { stripe, calculatePlatformFee, toStripeAmount } from '@/lib/stripe/config';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      tutorId, 
      tutorName,
      lessonDate, 
      lessonTime, 
      lessonDuration = 60, // minutes
      lessonPrice, // hourly rate
      isTrialLesson = false,
      trialPrice,
    } = body;

    // Get the current user
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          },
        },
      }
    );

    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Calculate prices
    const actualPrice = isTrialLesson && trialPrice ? trialPrice : lessonPrice;
    const priceForDuration = (actualPrice / 60) * lessonDuration;
    const { platformFee, tutorPayout, studentServiceFee } = calculatePlatformFee(priceForDuration);
    const totalAmount = priceForDuration + studentServiceFee;

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: user.email,
      client_reference_id: user.id,
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: isTrialLesson ? `Trial Lesson with ${tutorName}` : `Lesson with ${tutorName}`,
              description: `${lessonDuration} minute ${isTrialLesson ? 'trial ' : ''}lesson on ${lessonDate} at ${lessonTime}`,
            },
            unit_amount: toStripeAmount(priceForDuration),
          },
          quantity: 1,
        },
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: 'Service Fee',
              description: 'Platform service fee',
            },
            unit_amount: toStripeAmount(studentServiceFee),
          },
          quantity: 1,
        },
      ],
      metadata: {
        tutorId,
        tutorName,
        studentId: user.id,
        lessonDate,
        lessonTime,
        lessonDuration: lessonDuration.toString(),
        lessonPrice: priceForDuration.toString(),
        platformFee: platformFee.toString(),
        tutorPayout: tutorPayout.toString(),
        isTrialLesson: isTrialLesson.toString(),
      },
      payment_intent_data: {
        // Capture payment immediately but hold in escrow (tutor gets paid after lesson)
        capture_method: 'automatic',
        metadata: {
          tutorId,
          studentId: user.id,
          lessonDate,
          lessonTime,
        },
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking-confirmed?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/book/${tutorId}?cancelled=true`,
    });

    return NextResponse.json({ 
      sessionId: session.id,
      url: session.url,
    });

  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
