'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, CreditCard, CheckCircle, Shield } from 'lucide-react';
import Link from 'next/link';

const tutor = {
  id: 1,
  name: 'María García',
  photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  language: 'Spanish',
  hourlyRate: 22,
  trialRate: 11,
  rating: 4.9,
  reviews: 127
};

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM'
];

const availableSlots: Record<string, string[]> = {
  '2026-02-01': ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'],
  '2026-02-02': ['10:00 AM', '11:00 AM', '3:00 PM', '4:00 PM'],
  '2026-02-03': ['9:00 AM', '9:30 AM', '10:00 AM', '2:00 PM', '5:00 PM'],
  '2026-02-04': ['11:00 AM', '2:00 PM', '3:00 PM', '4:30 PM', '5:00 PM'],
  '2026-02-05': ['9:00 AM', '10:30 AM', '11:00 AM', '4:00 PM', '5:30 PM'],
  '2026-02-06': ['10:00 AM', '11:30 AM', '3:00 PM', '4:00 PM'],
  '2026-02-07': ['9:00 AM', '10:00 AM', '2:30 PM', '3:00 PM', '5:00 PM'],
};

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [lessonType, setLessonType] = useState<'trial' | 'regular'>('trial');
  const [duration, setDuration] = useState(60);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date('2026-02-01'));

  const getDaysOfWeek = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart);
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const formatDateKey = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const formatDisplayDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getAvailableSlotsForDate = (date: Date) => {
    const key = formatDateKey(date);
    return availableSlots[key] || [];
  };

  const price = lessonType === 'trial' ? tutor.trialRate : tutor.hourlyRate * (duration / 60);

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
                  Payment
                </h2>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                    Card number
                  </label>
                  <input 
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                      Expiry date
                    </label>
                    <input 
                      type="text"
                      placeholder="MM/YY"
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        borderRadius: '0.75rem',
                        border: '1px solid #E2E8F0',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                      CVC
                    </label>
                    <input 
                      type="text"
                      placeholder="123"
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        borderRadius: '0.75rem',
                        border: '1px solid #E2E8F0',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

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
                    Your payment is secure and protected
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => setStep(2)}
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
                  <Link
                    href="/booking-confirmed"
                    style={{
                      flex: 1,
                      padding: '1rem',
                      background: '#14B8A6',
                      color: 'white',
                      fontWeight: 600,
                      borderRadius: '0.75rem',
                      textDecoration: 'none',
                      textAlign: 'center',
                      display: 'block'
                    }}
                  >
                    Confirm & Pay ${price.toFixed(2)}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E2E8F0' }}>
              <img 
                src={tutor.photo}
                alt={tutor.name}
                style={{ width: '4rem', height: '4rem', borderRadius: '0.75rem', objectFit: 'cover' }}
              />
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, color: '#1E293B' }}>Total</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#14B8A6' }}>${price.toFixed(2)}</span>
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
                85% goes to {tutor.name.split(' ')[0]}
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
