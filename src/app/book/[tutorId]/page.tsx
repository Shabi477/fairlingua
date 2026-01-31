'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Clock, CreditCard, CheckCircle, Shield, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';
import { getStripe } from '@/lib/stripe/client';

// Country code to flag emoji mapping
const countryFlags: Record<string, string> = {
  'Spain': '🇪🇸',
  'Japan': '🇯🇵',
  'France': '🇫🇷',
  'Germany': '🇩🇪',
  'Brazil': '🇧🇷',
  'Italy': '🇮🇹',
};

interface TutorData {
  id: string;
  name: string;
  photo: string | null;
  language: string;
  hourlyRate: number;
  trialRate: number | null;
  rating: number;
  reviews: number;
}

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const tutorId = params.tutorId as string;
  
  const [tutor, setTutor] = useState<TutorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [step, setStep] = useState(1);
  const [lessonType, setLessonType] = useState<'trial' | 'regular'>('trial');
  const [duration, setDuration] = useState(60);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    if (tutorId) {
      fetchTutor();
    }
  }, [tutorId]);

  async function fetchTutor() {
    try {
      const { data, error } = await supabase
        .from('tutor_profiles')
        .select(`
          id,
          hourly_rate,
          trial_rate,
          languages_taught,
          rating,
          review_count,
          profile:profiles!tutor_profiles_user_id_fkey (
            full_name,
            avatar_url
          )
        `)
        .eq('id', tutorId)
        .single();

      if (error || !data) {
        setError('Tutor not found');
        setLoading(false);
        return;
      }

      const profile = Array.isArray(data.profile) ? data.profile[0] : data.profile;

      setTutor({
        id: data.id,
        name: profile?.full_name || 'Unknown Tutor',
        photo: profile?.avatar_url || null,
        language: data.languages_taught?.[0] || 'Language',
        hourlyRate: parseFloat(data.hourly_rate) || 0,
        trialRate: data.trial_rate ? parseFloat(data.trial_rate) : null,
        rating: parseFloat(data.rating) || 0,
        reviews: data.review_count || 0,
      });
    } catch (err) {
      setError('Failed to load tutor');
    }
    setLoading(false);
  }

  // Generate available slots (in production, fetch from tutor_availability)
  const generateAvailableSlots = () => {
    const slots: Record<string, string[]> = {};
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const key = date.toISOString().split('T')[0];
      // Random available slots for demo
      const times = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
      slots[key] = times.filter(() => Math.random() > 0.4);
    }
    return slots;
  };

  const [availableSlots] = useState(generateAvailableSlots);

  const getDaysOfWeek = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart);
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const formatDateKey = (date: Date) => date.toISOString().split('T')[0];
  const getAvailableSlotsForDate = (date: Date) => availableSlots[formatDateKey(date)] || [];

  const actualDuration = lessonType === 'trial' ? 30 : duration;
  const price = lessonType === 'trial' && tutor?.trialRate 
    ? tutor.trialRate 
    : (tutor?.hourlyRate || 0) * (actualDuration / 60);
  const serviceFee = 0.50;
  const totalPrice = price + serviceFee;
  
  // Calculate tutor payout (sliding scale)
  const getTutorPayoutPercent = (rate: number) => {
    if (rate >= 40) return 95;
    if (rate >= 30) return 92;
    if (rate >= 20) return 90;
    if (rate >= 15) return 88;
    return 85;
  };

  async function handlePayment() {
    if (!tutor || !selectedDate || !selectedTime) return;
    
    setProcessing(true);
    setError(null);

    try {
      // Create checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tutorId: tutor.id,
          tutorName: tutor.name,
          lessonDate: selectedDate,
          lessonTime: selectedTime,
          lessonDuration: actualDuration,
          lessonPrice: tutor.hourlyRate,
          isTrialLesson: lessonType === 'trial',
          trialPrice: tutor.trialRate,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error);
        setProcessing(false);
        return;
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        const stripe = await getStripe();
        if (stripe) {
          await stripe.redirectToCheckout({ sessionId: data.sessionId });
        }
      }
    } catch (err: any) {
      setError(err.message || 'Payment failed');
      setProcessing(false);
    }
  }

  if (loading) {
    return (
      <main style={{ background: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 style={{ width: '3rem', height: '3rem', color: '#14B8A6', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
      </main>
    );
  }

  if (error && !tutor) {
    return (
      <main style={{ background: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#EF4444', marginBottom: '1rem' }}>{error}</p>
          <Link href="/find-tutors" style={{ color: '#14B8A6' }}>Browse Tutors</Link>
        </div>
      </main>
    );
  }

  if (!tutor) return null;

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <Link 
            href={`/tutor/${tutor.id}`}
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              color: '#64748B', 
              textDecoration: 'none',
              marginBottom: '1rem'
            }}
          >
            <ChevronLeft style={{ width: '1.25rem', height: '1.25rem' }} />
            Back to profile
          </Link>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>
            Book a lesson with {tutor.name}
          </h1>
        </div>

        {/* Progress Steps */}
        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          marginBottom: '2rem',
          maxWidth: '32rem'
        }}>
          {[1, 2, 3].map((s) => (
            <div 
              key={s}
              style={{ 
                flex: 1, 
                height: '4px', 
                borderRadius: '2px',
                background: s <= step ? '#14B8A6' : '#E2E8F0'
              }} 
            />
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}>
          
          {/* Main Content */}
          <div>
            {step === 1 && (
              <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Choose lesson type
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                  <label 
                    style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      padding: '1.25rem',
                      border: lessonType === 'trial' ? '2px solid #14B8A6' : '1px solid #E2E8F0',
                      borderRadius: '0.75rem',
                      cursor: 'pointer',
                      background: lessonType === 'trial' ? '#F0FDFA' : 'white'
                    }}
                  >
                    <input 
                      type="radio" 
                      name="lessonType" 
                      checked={lessonType === 'trial'}
                      onChange={() => setLessonType('trial')}
                      style={{ accentColor: '#14B8A6' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <p style={{ fontWeight: 600, color: '#1E293B' }}>Trial lesson</p>
                        <p style={{ fontWeight: 700, color: '#14B8A6' }}>${tutor.trialRate}</p>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
                        30 minutes · 50% off first lesson
                      </p>
                    </div>
                  </label>

                  <label 
                    style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      padding: '1.25rem',
                      border: lessonType === 'regular' ? '2px solid #14B8A6' : '1px solid #E2E8F0',
                      borderRadius: '0.75rem',
                      cursor: 'pointer',
                      background: lessonType === 'regular' ? '#F0FDFA' : 'white'
                    }}
                  >
                    <input 
                      type="radio" 
                      name="lessonType" 
                      checked={lessonType === 'regular'}
                      onChange={() => setLessonType('regular')}
                      style={{ accentColor: '#14B8A6' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <p style={{ fontWeight: 600, color: '#1E293B' }}>Regular lesson</p>
                        <p style={{ fontWeight: 700, color: '#1E293B' }}>${tutor.hourlyRate}/hr</p>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
                        Choose 30, 45, or 60 minute lessons
                      </p>
                    </div>
                  </label>
                </div>

                {lessonType === 'regular' && (
                  <div style={{ marginBottom: '2rem' }}>
                    <p style={{ fontWeight: 500, color: '#1E293B', marginBottom: '0.75rem' }}>Lesson duration</p>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      {[30, 45, 60].map((d) => (
                        <button
                          key={d}
                          onClick={() => setDuration(d)}
                          style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: '0.5rem',
                            border: duration === d ? '2px solid #14B8A6' : '1px solid #E2E8F0',
                            background: duration === d ? '#F0FDFA' : 'white',
                            color: duration === d ? '#0F766E' : '#475569',
                            fontWeight: 500,
                            cursor: 'pointer'
                          }}
                        >
                          {d} min
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setStep(2)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: '#14B8A6',
                    color: 'white',
                    fontWeight: 600,
                    borderRadius: '0.75rem',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  Continue
                </button>
              </div>
            )}

            {step === 2 && (
              <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Select date & time
                </h2>

                {/* Week Navigation */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <button
                    onClick={() => {
                      const newDate = new Date(currentWeekStart);
                      newDate.setDate(newDate.getDate() - 7);
                      setCurrentWeekStart(newDate);
                    }}
                    style={{
                      padding: '0.5rem',
                      background: 'transparent',
                      border: '1px solid #E2E8F0',
                      borderRadius: '0.5rem',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronLeft style={{ width: '1.25rem', height: '1.25rem', color: '#64748B' }} />
                  </button>
                  <p style={{ fontWeight: 600, color: '#1E293B' }}>
                    {currentWeekStart.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                  <button
                    onClick={() => {
                      const newDate = new Date(currentWeekStart);
                      newDate.setDate(newDate.getDate() + 7);
                      setCurrentWeekStart(newDate);
                    }}
                    style={{
                      padding: '0.5rem',
                      background: 'transparent',
                      border: '1px solid #E2E8F0',
                      borderRadius: '0.5rem',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronRight style={{ width: '1.25rem', height: '1.25rem', color: '#64748B' }} />
                  </button>
                </div>

                {/* Days */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {getDaysOfWeek().map((date) => {
                    const dateKey = formatDateKey(date);
                    const slots = getAvailableSlotsForDate(date);
                    const isSelected = selectedDate === dateKey;
                    const hasSlots = slots.length > 0;
                    
                    return (
                      <button
                        key={dateKey}
                        onClick={() => hasSlots && setSelectedDate(dateKey)}
                        disabled={!hasSlots}
                        style={{
                          padding: '0.75rem 0.5rem',
                          borderRadius: '0.75rem',
                          border: isSelected ? '2px solid #14B8A6' : '1px solid #E2E8F0',
                          background: isSelected ? '#F0FDFA' : hasSlots ? 'white' : '#F8FAFC',
                          cursor: hasSlots ? 'pointer' : 'not-allowed',
                          opacity: hasSlots ? 1 : 0.5,
                          textAlign: 'center'
                        }}
                      >
                        <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: '0.25rem' }}>
                          {date.toLocaleDateString('en-US', { weekday: 'short' })}
                        </p>
                        <p style={{ fontWeight: 600, color: isSelected ? '#0F766E' : '#1E293B' }}>
                          {date.getDate()}
                        </p>
                        {hasSlots && (
                          <p style={{ fontSize: '0.75rem', color: '#14B8A6', marginTop: '0.25rem' }}>
                            {slots.length} slots
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <div>
                    <p style={{ fontWeight: 500, color: '#1E293B', marginBottom: '0.75rem' }}>
                      Available times
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.5rem' }}>
                      {getAvailableSlotsForDate(new Date(selectedDate)).map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: selectedTime === time ? '2px solid #14B8A6' : '1px solid #E2E8F0',
                            background: selectedTime === time ? '#F0FDFA' : 'white',
                            color: selectedTime === time ? '#0F766E' : '#475569',
                            fontWeight: 500,
                            cursor: 'pointer',
                            fontSize: '0.875rem'
                          }}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button
                    onClick={() => setStep(1)}
                    style={{
                      padding: '1rem 2rem',
                      background: 'white',
                      color: '#475569',
                      fontWeight: 500,
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      cursor: 'pointer'
                    }}
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!selectedDate || !selectedTime}
                    style={{
                      flex: 1,
                      padding: '1rem',
                      background: selectedDate && selectedTime ? '#14B8A6' : '#CBD5E1',
                      color: 'white',
                      fontWeight: 600,
                      borderRadius: '0.75rem',
                      border: 'none',
                      cursor: selectedDate && selectedTime ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Review & Pay
                </h2>

                {/* Booking Summary */}
                <div style={{ 
                  padding: '1.25rem',
                  background: '#F8FAFC',
                  borderRadius: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <h3 style={{ fontWeight: 600, color: '#1E293B', marginBottom: '1rem' }}>Booking Details</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Tutor</span>
                      <span style={{ fontWeight: 500, color: '#1E293B' }}>{tutor.name}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Lesson Type</span>
                      <span style={{ fontWeight: 500, color: '#1E293B' }}>
                        {lessonType === 'trial' ? 'Trial Lesson' : 'Regular Lesson'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Duration</span>
                      <span style={{ fontWeight: 500, color: '#1E293B' }}>{actualDuration} minutes</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Date & Time</span>
                      <span style={{ fontWeight: 500, color: '#1E293B' }}>
                        {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {selectedTime}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div style={{ 
                  padding: '1.25rem',
                  border: '1px solid #E2E8F0',
                  borderRadius: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#475569' }}>Lesson fee</span>
                    <span style={{ fontWeight: 500, color: '#1E293B' }}>£{price.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#475569' }}>Service fee</span>
                    <span style={{ fontWeight: 500, color: '#1E293B' }}>£{serviceFee.toFixed(2)}</span>
                  </div>
                  <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600, color: '#1E293B' }}>Total</span>
                    <span style={{ fontWeight: 700, color: '#14B8A6', fontSize: '1.25rem' }}>£{totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Security Notice */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  padding: '1rem',
                  background: '#F0FDFA',
                  borderRadius: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <Shield style={{ width: '1.25rem', height: '1.25rem', color: '#0F766E' }} />
                  <p style={{ fontSize: '0.875rem', color: '#0F766E' }}>
                    Secure payment powered by Stripe. Your card details are never stored on our servers.
                  </p>
                </div>

                {error && (
                  <div style={{ 
                    padding: '1rem',
                    background: '#FEF2F2',
                    borderRadius: '0.75rem',
                    marginBottom: '1rem',
                    color: '#DC2626'
                  }}>
                    {error}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => setStep(2)}
                    disabled={processing}
                    style={{
                      padding: '1rem 2rem',
                      background: 'white',
                      color: '#475569',
                      fontWeight: 500,
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      cursor: processing ? 'not-allowed' : 'pointer',
                      opacity: processing ? 0.5 : 1
                    }}
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePayment}
                    disabled={processing}
                    style={{
                      flex: 1,
                      padding: '1rem',
                      background: processing ? '#94A3B8' : '#14B8A6',
                      color: 'white',
                      fontWeight: 600,
                      borderRadius: '0.75rem',
                      border: 'none',
                      cursor: processing ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    {processing ? (
                      <>
                        <Loader2 style={{ width: '1.25rem', height: '1.25rem', animation: 'spin 1s linear infinite' }} />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard style={{ width: '1.25rem', height: '1.25rem' }} />
                        Pay £{totalPrice.toFixed(2)}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E2E8F0' }}>
              {tutor.photo ? (
                <img 
                  src={tutor.photo}
                  alt={tutor.name}
                  style={{ width: '4rem', height: '4rem', borderRadius: '0.75rem', objectFit: 'cover' }}
                />
              ) : (
                <div style={{ 
                  width: '4rem', 
                  height: '4rem', 
                  borderRadius: '0.75rem', 
                  background: '#E2E8F0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#64748B'
                }}>
                  {tutor.name.charAt(0)}
                </div>
              )}
              <div>
                <p style={{ fontWeight: 600, color: '#1E293B', marginBottom: '0.25rem' }}>{tutor.name}</p>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{tutor.language} tutor</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                  <span style={{ color: '#F59E0B' }}>★</span>
                  <span style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.875rem' }}>{tutor.rating}</span>
                  <span style={{ color: '#94A3B8', fontSize: '0.875rem' }}>({tutor.reviews})</span>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: '#64748B' }}>Lesson type</span>
                <span style={{ fontWeight: 500, color: '#1E293B' }}>
                  {lessonType === 'trial' ? 'Trial (30 min)' : `Regular (${duration} min)`}
                </span>
              </div>
              {selectedDate && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ color: '#64748B' }}>Date</span>
                  <span style={{ fontWeight: 500, color: '#1E293B' }}>
                    {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              )}
              {selectedTime && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ color: '#64748B' }}>Time</span>
                  <span style={{ fontWeight: 500, color: '#1E293B' }}>{selectedTime}</span>
                </div>
              )}
            </div>

            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#64748B' }}>Lesson</span>
                <span style={{ color: '#1E293B' }}>£{price.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: '#64748B' }}>Service fee</span>
                <span style={{ color: '#1E293B' }}>£{serviceFee.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E2E8F0', paddingTop: '0.75rem' }}>
                <span style={{ fontWeight: 600, color: '#1E293B' }}>Total</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#14B8A6' }}>£{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ 
              marginTop: '1.5rem', 
              padding: '1rem',
              background: '#F0FDF4',
              borderRadius: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <CheckCircle style={{ width: '1rem', height: '1rem', color: '#16A34A', flexShrink: 0 }} />
              <p style={{ fontSize: '0.8125rem', color: '#166534' }}>
                {getTutorPayoutPercent(tutor.hourlyRate)}% goes to {tutor.name.split(' ')[0]}
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
