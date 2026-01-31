import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/config';
import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';

// Use service role for webhook (bypasses RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutComplete(session);
        break;
      }

      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('Payment succeeded:', paymentIntent.id);
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('Payment failed:', paymentIntent.id);
        // Could notify user of failed payment
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });

  } catch (error: any) {
    console.error('Webhook handler error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const metadata = session.metadata;
  
  if (!metadata) {
    console.error('No metadata in checkout session');
    return;
  }

  const {
    tutorId,
    studentId,
    lessonDate,
    lessonTime,
    lessonDuration,
    lessonPrice,
    platformFee,
    tutorPayout,
    isTrialLesson,
  } = metadata;

  // Create the lesson record in the database
  const { data: lesson, error: lessonError } = await supabaseAdmin
    .from('lessons')
    .insert({
      tutor_id: tutorId,
      student_id: studentId,
      scheduled_at: new Date(`${lessonDate}T${lessonTime}`).toISOString(),
      duration_minutes: parseInt(lessonDuration),
      status: 'scheduled',
      price: parseFloat(lessonPrice),
      platform_fee: parseFloat(platformFee),
      tutor_payout: parseFloat(tutorPayout),
      is_trial: isTrialLesson === 'true',
      payment_status: 'paid',
      stripe_payment_intent_id: session.payment_intent as string,
      stripe_session_id: session.id,
    })
    .select()
    .single();

  if (lessonError) {
    console.error('Error creating lesson:', lessonError);
    throw lessonError;
  }

  console.log('Lesson created:', lesson.id);

  // Create a pending payout record for the tutor (paid after lesson completes)
  const { error: payoutError } = await supabaseAdmin
    .from('payouts')
    .insert({
      tutor_id: tutorId,
      lesson_id: lesson.id,
      amount: parseFloat(tutorPayout),
      status: 'pending', // Will be 'completed' after lesson finishes
      stripe_payment_intent_id: session.payment_intent as string,
    });

  if (payoutError) {
    console.error('Error creating payout record:', payoutError);
  }

  // TODO: Send confirmation emails to student and tutor
  // TODO: Create calendar event
}
