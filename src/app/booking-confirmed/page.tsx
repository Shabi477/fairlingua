import { CheckCircle, Calendar, Clock, Video, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function BookingConfirmedPage() {
  const booking = {
    tutor: {
      name: 'María García',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      language: 'Spanish'
    },
    date: 'Saturday, February 1, 2026',
    time: '3:00 PM',
    duration: '30 minutes',
    type: 'Trial lesson',
    price: 11
  };

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
          
          {/* Success Icon */}
          <div style={{ 
            width: '5rem', 
            height: '5rem', 
            background: '#DCFCE7',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 'auto',
            marginRight: 'auto',
            marginBottom: '1.5rem'
          }}>
            <CheckCircle style={{ width: '2.5rem', height: '2.5rem', color: '#16A34A' }} />
          </div>

          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
            Lesson booked!
          </h1>
          <p style={{ color: '#64748B', marginBottom: '2rem' }}>
            You're all set for your {booking.type.toLowerCase()} with {booking.tutor.name}
          </p>

          {/* Booking Card */}
          <div style={{ 
            background: 'white', 
            borderRadius: '1rem', 
            border: '1px solid #E2E8F0',
            padding: '1.5rem',
            textAlign: 'left',
            marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E2E8F0' }}>
              <img 
                src={booking.tutor.photo}
                alt={booking.tutor.name}
                style={{ width: '4rem', height: '4rem', borderRadius: '0.75rem', objectFit: 'cover' }}
              />
              <div>
                <p style={{ fontWeight: 600, color: '#1E293B', marginBottom: '0.25rem' }}>{booking.tutor.name}</p>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{booking.tutor.language} · {booking.type}</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '2.5rem', 
                  height: '2.5rem', 
                  background: '#F0FDFA',
                  borderRadius: '0.625rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Calendar style={{ width: '1.125rem', height: '1.125rem', color: '#0F766E' }} />
                </div>
                <div>
                  <p style={{ fontWeight: 500, color: '#1E293B' }}>{booking.date}</p>
                  <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{booking.time}</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '2.5rem', 
                  height: '2.5rem', 
                  background: '#F0FDFA',
                  borderRadius: '0.625rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Clock style={{ width: '1.125rem', height: '1.125rem', color: '#0F766E' }} />
                </div>
                <div>
                  <p style={{ fontWeight: 500, color: '#1E293B' }}>{booking.duration}</p>
                  <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Duration</p>
                </div>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div style={{ 
            background: '#F0FDFA', 
            borderRadius: '1rem',
            padding: '1.5rem',
            textAlign: 'left',
            marginBottom: '2rem'
          }}>
            <h3 style={{ fontWeight: 600, color: '#0F766E', marginBottom: '1rem' }}>What's next?</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <CheckCircle style={{ width: '1rem', height: '1rem', color: '#14B8A6', marginTop: '0.25rem', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9375rem', color: '#0F766E' }}>
                  We've sent you a confirmation email with lesson details
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <CheckCircle style={{ width: '1rem', height: '1rem', color: '#14B8A6', marginTop: '0.25rem', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9375rem', color: '#0F766E' }}>
                  You can message {booking.tutor.name.split(' ')[0]} before the lesson
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <CheckCircle style={{ width: '1rem', height: '1rem', color: '#14B8A6', marginTop: '0.25rem', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9375rem', color: '#0F766E' }}>
                  Join the lesson from your dashboard when it's time
                </span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              href="/messages"
              style={{
                flex: 1,
                minWidth: '140px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '1rem',
                background: 'white',
                color: '#475569',
                fontWeight: 600,
                borderRadius: '0.75rem',
                border: '1px solid #E2E8F0',
                textDecoration: 'none'
              }}
            >
              <MessageCircle style={{ width: '1.125rem', height: '1.125rem' }} />
              Message tutor
            </Link>
            <Link
              href="/dashboard"
              style={{
                flex: 1,
                minWidth: '140px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '1rem',
                background: '#14B8A6',
                color: 'white',
                fontWeight: 600,
                borderRadius: '0.75rem',
                textDecoration: 'none'
              }}
            >
              Go to Dashboard
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}
