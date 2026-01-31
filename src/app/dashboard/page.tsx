'use client';

import { Calendar, Clock, Video, MessageCircle, BookOpen, Star, ChevronRight, Bell } from 'lucide-react';
import Link from 'next/link';

// Mock data
const upcomingLessons = [
  {
    id: 1,
    tutorName: 'María García',
    tutorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: 'Today',
    time: '3:00 PM',
    duration: '60 min',
    status: 'upcoming'
  },
  {
    id: 2,
    tutorName: 'Yuki Tanaka',
    tutorPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    language: 'Japanese',
    date: 'Tomorrow',
    time: '10:00 AM',
    duration: '60 min',
    status: 'upcoming'
  },
  {
    id: 3,
    tutorName: 'Pierre Dubois',
    tutorPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    language: 'French',
    date: 'Feb 3',
    time: '2:00 PM',
    duration: '45 min',
    status: 'upcoming'
  },
];

const pastLessons = [
  {
    id: 101,
    tutorName: 'María García',
    tutorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: 'Jan 28',
    duration: '60 min',
    reviewed: true,
    rating: 5
  },
  {
    id: 102,
    tutorName: 'María García',
    tutorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: 'Jan 25',
    duration: '60 min',
    reviewed: true,
    rating: 5
  },
  {
    id: 103,
    tutorName: 'Yuki Tanaka',
    tutorPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    language: 'Japanese',
    date: 'Jan 22',
    duration: '60 min',
    reviewed: false,
    rating: null
  },
];

const savedTutors = [
  {
    id: 1,
    name: 'Anna Müller',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    language: 'German',
    rating: 4.9,
    hourlyRate: 24
  },
  {
    id: 2,
    name: 'Wei Chen',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    language: 'Mandarin',
    rating: 4.9,
    hourlyRate: 21
  },
];

export default function StudentDashboard() {
  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.5rem' }}>
            Welcome back, Alex! 👋
          </h1>
          <p style={{ color: '#64748B' }}>
            You have 3 upcoming lessons this week
          </p>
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
                    src={upcomingLessons[0].tutorPhoto} 
                    alt={upcomingLessons[0].tutorName}
                    style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.3)' }}
                  />
                  <div>
                    <p style={{ fontWeight: 600 }}>{upcomingLessons[0].tutorName}</p>
                    <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{upcomingLessons[0].language}</p>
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
                  Join Lesson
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '0.25rem' }}>Lessons completed</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>24</p>
            </div>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '0.25rem' }}>Hours learned</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>22.5</p>
            </div>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '0.25rem' }}>Languages</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>2</p>
            </div>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '0.25rem' }}>Current streak</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>🔥 5</p>
            </div>
          </div>

          {/* Upcoming Lessons */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Upcoming Lessons</h2>
              <Link href="/dashboard/schedule" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                View all <ChevronRight style={{ width: '1rem', height: '1rem' }} />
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
                    src={lesson.tutorPhoto} 
                    alt={lesson.tutorName}
                    style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, color: '#1E293B' }}>{lesson.tutorName}</p>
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
            
            {/* Past Lessons */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Past Lessons</h2>
                <Link href="/dashboard/history" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  View all <ChevronRight style={{ width: '1rem', height: '1rem' }} />
                </Link>
              </div>
              <div>
                {pastLessons.map((lesson, index) => (
                  <div 
                    key={lesson.id} 
                    style={{ 
                      padding: '1rem 1.5rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '1rem',
                      borderBottom: index < pastLessons.length - 1 ? '1px solid #F1F5F9' : 'none'
                    }}
                  >
                    <img 
                      src={lesson.tutorPhoto} 
                      alt={lesson.tutorName}
                      style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.625rem', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 500, color: '#1E293B', fontSize: '0.9375rem' }}>{lesson.tutorName}</p>
                      <p style={{ fontSize: '0.8125rem', color: '#64748B' }}>{lesson.date}</p>
                    </div>
                    {lesson.reviewed ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Star style={{ width: '1rem', height: '1rem', color: '#F59E0B', fill: '#F59E0B' }} />
                        <span style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.875rem' }}>{lesson.rating}</span>
                      </div>
                    ) : (
                      <button style={{ 
                        padding: '0.375rem 0.75rem',
                        background: '#F0FDFA',
                        color: '#0F766E',
                        fontSize: '0.8125rem',
                        fontWeight: 500,
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer'
                      }}>
                        Review
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Saved Tutors */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Saved Tutors</h2>
                <Link href="/find-tutors" style={{ color: '#14B8A6', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  Find more <ChevronRight style={{ width: '1rem', height: '1rem' }} />
                </Link>
              </div>
              <div>
                {savedTutors.map((tutor, index) => (
                  <div 
                    key={tutor.id} 
                    style={{ 
                      padding: '1rem 1.5rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '1rem',
                      borderBottom: index < savedTutors.length - 1 ? '1px solid #F1F5F9' : 'none'
                    }}
                  >
                    <img 
                      src={tutor.photo} 
                      alt={tutor.name}
                      style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.625rem', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 500, color: '#1E293B', fontSize: '0.9375rem' }}>{tutor.name}</p>
                      <p style={{ fontSize: '0.8125rem', color: '#64748B' }}>{tutor.language} · ${tutor.hourlyRate}/hr</p>
                    </div>
                    <button style={{ 
                      padding: '0.375rem 0.75rem',
                      background: '#14B8A6',
                      color: 'white',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      borderRadius: '0.5rem',
                      border: 'none',
                      cursor: 'pointer'
                    }}>
                      Book
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
