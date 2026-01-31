'use client';

import { Calendar, Clock, DollarSign, Users, TrendingUp, Video, MessageCircle, Star, ChevronRight, Settings } from 'lucide-react';
import Link from 'next/link';

// Mock data
const upcomingLessons = [
  {
    id: 1,
    studentName: 'James Mitchell',
    studentPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: 'Today',
    time: '3:00 PM',
    duration: '60 min',
    type: 'Regular'
  },
  {
    id: 2,
    studentName: 'Sophie Lee',
    studentPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: 'Today',
    time: '5:00 PM',
    duration: '60 min',
    type: 'Trial'
  },
  {
    id: 3,
    studentName: 'Michael Chen',
    studentPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    language: 'Catalan',
    date: 'Tomorrow',
    time: '10:00 AM',
    duration: '45 min',
    type: 'Regular'
  },
];

const recentEarnings = [
  { week: 'This week', lessons: 12, earnings: 264 },
  { week: 'Last week', lessons: 14, earnings: 308 },
  { week: '2 weeks ago', lessons: 11, earnings: 242 },
];

const recentMessages = [
  {
    id: 1,
    studentName: 'James Mitchell',
    studentPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    message: 'Thanks for the lesson! Can we focus on...',
    time: '2h ago',
    unread: true
  },
  {
    id: 2,
    studentName: 'Sophie Lee',
    studentPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    message: 'Looking forward to our trial lesson!',
    time: '5h ago',
    unread: false
  },
];

const recentReviews = [
  {
    id: 1,
    studentName: 'David Kim',
    rating: 5,
    text: 'María is an incredible teacher! She makes learning Spanish fun.',
    date: '2 days ago'
  },
  {
    id: 2,
    studentName: 'Emma Wilson',
    rating: 5,
    text: 'Very patient and knowledgeable. Highly recommend!',
    date: '5 days ago'
  },
];

export default function TutorDashboard() {
  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.5rem' }}>
              Welcome back, María! 👋
            </h1>
            <p style={{ color: '#64748B' }}>
              You have 3 lessons scheduled today
            </p>
          </div>
          <Link 
            href="/tutor/settings"
            style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              background: 'white',
              color: '#475569',
              fontWeight: 500,
              borderRadius: '0.75rem',
              border: '1px solid #E2E8F0',
              textDecoration: 'none',
              fontSize: '0.875rem'
            }}
          >
            <Settings style={{ width: '1rem', height: '1rem' }} />
            Settings
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>

          {/* Next Lesson Card */}
          {upcomingLessons[0] && (
            <div style={{ 
              background: 'linear-gradient(135deg, #14B8A6, #0F766E)', 
              borderRadius: '1rem', 
              padding: '1.5rem',
              color: 'white'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.25rem' }}>Next lesson</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>{upcomingLessons[0].date} at {upcomingLessons[0].time}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img 
                    src={upcomingLessons[0].studentPhoto} 
                    alt={upcomingLessons[0].studentName}
                    style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.3)' }}
                  />
                  <div>
                    <p style={{ fontWeight: 600 }}>{upcomingLessons[0].studentName}</p>
                    <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{upcomingLessons[0].language} · {upcomingLessons[0].type}</p>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  background: 'white',
                  color: '#0F766E',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  <Video style={{ width: '1.125rem', height: '1.125rem' }} />
                  Start Lesson
                </button>
                <button style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  background: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  border: '1px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer'
                }}>
                  <MessageCircle style={{ width: '1.125rem', height: '1.125rem' }} />
                  Message
                </button>
              </div>
            </div>
          )}

          {/* Stats Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', background: '#DCFCE7', borderRadius: '0.625rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DollarSign style={{ width: '1.25rem', height: '1.25rem', color: '#16A34A' }} />
                </div>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>This month</p>
              </div>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>$1,122</p>
              <p style={{ fontSize: '0.8125rem', color: '#16A34A', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <TrendingUp style={{ width: '0.875rem', height: '0.875rem' }} />
                +12% from last month
              </p>
            </div>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', background: '#F0FDFA', borderRadius: '0.625rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Calendar style={{ width: '1.25rem', height: '1.25rem', color: '#0F766E' }} />
                </div>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Lessons this month</p>
              </div>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>48</p>
            </div>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', background: '#FEF9C3', borderRadius: '0.625rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Star style={{ width: '1.25rem', height: '1.25rem', color: '#CA8A04' }} />
                </div>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Rating</p>
              </div>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>4.9</p>
              <p style={{ fontSize: '0.8125rem', color: '#64748B' }}>127 reviews</p>
            </div>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', background: '#E0E7FF', borderRadius: '0.625rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Users style={{ width: '1.25rem', height: '1.25rem', color: '#4F46E5' }} />
                </div>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Active students</p>
              </div>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>18</p>
            </div>
          </div>

          {/* Upcoming Lessons */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Upcoming Lessons</h2>
              <Link href="/tutor/schedule" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                View schedule <ChevronRight style={{ width: '1rem', height: '1rem' }} />
              </Link>
            </div>
            <div>
              {upcomingLessons.map((lesson, index) => (
                <div 
                  key={lesson.id} 
                  style={{ 
                    padding: '1rem 1.5rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem',
                    borderBottom: index < upcomingLessons.length - 1 ? '1px solid #F1F5F9' : 'none'
                  }}
                >
                  <img 
                    src={lesson.studentPhoto} 
                    alt={lesson.studentName}
                    style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <p style={{ fontWeight: 600, color: '#1E293B' }}>{lesson.studentName}</p>
                      {lesson.type === 'Trial' && (
                        <span style={{ padding: '0.125rem 0.5rem', background: '#FEF9C3', color: '#A16207', fontSize: '0.75rem', fontWeight: 500, borderRadius: '0.25rem' }}>
                          Trial
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{lesson.language} · {lesson.duration}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 600, color: '#1E293B' }}>{lesson.date}</p>
                    <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{lesson.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Two Column Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            
            {/* Recent Earnings */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Earnings</h2>
                <Link href="/tutor/earnings" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  View all <ChevronRight style={{ width: '1rem', height: '1rem' }} />
                </Link>
              </div>
              <div>
                {recentEarnings.map((week, index) => (
                  <div 
                    key={week.week} 
                    style={{ 
                      padding: '1rem 1.5rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      borderBottom: index < recentEarnings.length - 1 ? '1px solid #F1F5F9' : 'none'
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 500, color: '#1E293B', fontSize: '0.9375rem' }}>{week.week}</p>
                      <p style={{ fontSize: '0.8125rem', color: '#64748B' }}>{week.lessons} lessons</p>
                    </div>
                    <p style={{ fontSize: '1.25rem', fontWeight: 700, color: '#16A34A' }}>${week.earnings}</p>
                  </div>
                ))}
              </div>
              <div style={{ padding: '1rem 1.5rem', background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
                <p style={{ fontSize: '0.875rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#16A34A' }}>✓ 85%</span>
                  of earnings go directly to you
                </p>
              </div>
            </div>

            {/* Messages */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Messages</h2>
                <Link href="/tutor/messages" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  View all <ChevronRight style={{ width: '1rem', height: '1rem' }} />
                </Link>
              </div>
              <div>
                {recentMessages.map((msg, index) => (
                  <div 
                    key={msg.id} 
                    style={{ 
                      padding: '1rem 1.5rem', 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: '0.75rem',
                      borderBottom: index < recentMessages.length - 1 ? '1px solid #F1F5F9' : 'none',
                      background: msg.unread ? '#F0FDFA' : 'transparent'
                    }}
                  >
                    <img 
                      src={msg.studentPhoto} 
                      alt={msg.studentName}
                      style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.625rem', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <p style={{ fontWeight: msg.unread ? 600 : 500, color: '#1E293B', fontSize: '0.9375rem' }}>{msg.studentName}</p>
                        <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{msg.time}</p>
                      </div>
                      <p style={{ 
                        fontSize: '0.875rem', 
                        color: '#64748B',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {msg.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Reviews */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Recent Reviews</h2>
              <Link href="/tutor/reviews" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                View all <ChevronRight style={{ width: '1rem', height: '1rem' }} />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1px', background: '#F1F5F9' }}>
              {recentReviews.map((review) => (
                <div key={review.id} style={{ padding: '1.25rem 1.5rem', background: 'white' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <p style={{ fontWeight: 600, color: '#1E293B' }}>{review.studentName}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} style={{ width: '1rem', height: '1rem', color: '#F59E0B', fill: '#F59E0B' }} />
                      ))}
                    </div>
                  </div>
                  <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.5, marginBottom: '0.5rem' }}>{review.text}</p>
                  <p style={{ fontSize: '0.8125rem', color: '#94A3B8' }}>{review.date}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
