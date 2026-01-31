'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Video, Clock } from 'lucide-react';

const lessons = [
  {
    id: 1,
    studentName: 'James Mitchell',
    studentPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: '2026-02-01',
    time: '3:00 PM',
    duration: 60,
    type: 'Regular'
  },
  {
    id: 2,
    studentName: 'Sophie Lee',
    studentPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: '2026-02-01',
    time: '5:00 PM',
    duration: 30,
    type: 'Trial'
  },
  {
    id: 3,
    studentName: 'Michael Chen',
    studentPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    language: 'Catalan',
    date: '2026-02-02',
    time: '10:00 AM',
    duration: 45,
    type: 'Regular'
  },
  {
    id: 4,
    studentName: 'Emily Davis',
    studentPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: '2026-02-03',
    time: '2:00 PM',
    duration: 60,
    type: 'Regular'
  },
  {
    id: 5,
    studentName: 'James Mitchell',
    studentPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    language: 'Spanish',
    date: '2026-02-04',
    time: '3:00 PM',
    duration: 60,
    type: 'Regular'
  },
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
];

export default function TutorSchedulePage() {
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date('2026-02-01'));
  const [view, setView] = useState<'week' | 'list'>('week');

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

  const getLessonsForDate = (date: Date) => {
    const dateKey = formatDateKey(date);
    return lessons.filter(l => l.date === dateKey);
  };

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.25rem' }}>
              Schedule
            </h1>
            <p style={{ color: '#64748B' }}>Manage your lessons and availability</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <div style={{ 
              display: 'flex', 
              background: 'white', 
              borderRadius: '0.5rem', 
              border: '1px solid #E2E8F0',
              overflow: 'hidden'
            }}>
              <button
                onClick={() => setView('week')}
                style={{
                  padding: '0.625rem 1rem',
                  background: view === 'week' ? '#F0FDFA' : 'white',
                  color: view === 'week' ? '#0F766E' : '#64748B',
                  fontWeight: 500,
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Week
              </button>
              <button
                onClick={() => setView('list')}
                style={{
                  padding: '0.625rem 1rem',
                  background: view === 'list' ? '#F0FDFA' : 'white',
                  color: view === 'list' ? '#0F766E' : '#64748B',
                  fontWeight: 500,
                  border: 'none',
                  borderLeft: '1px solid #E2E8F0',
                  cursor: 'pointer'
                }}
              >
                List
              </button>
            </div>
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              background: '#14B8A6',
              color: 'white',
              fontWeight: 500,
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}>
              <Plus style={{ width: '1rem', height: '1rem' }} />
              Set Availability
            </button>
          </div>
        </div>

        {/* Week Navigation */}
        <div style={{ 
          background: 'white', 
          borderRadius: '1rem', 
          border: '1px solid #E2E8F0',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '1rem 1.5rem', 
            borderBottom: '1px solid #E2E8F0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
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
            <p style={{ fontWeight: 600, color: '#1E293B', fontSize: '1.125rem' }}>
              {currentWeekStart.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - {
                (() => {
                  const endDate = new Date(currentWeekStart);
                  endDate.setDate(endDate.getDate() + 6);
                  return endDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                })()
              }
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

          {view === 'week' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
              {getDaysOfWeek().map((date, index) => {
                const dayLessons = getLessonsForDate(date);
                const isToday = formatDateKey(date) === '2026-01-31';
                
                return (
                  <div 
                    key={index}
                    style={{ 
                      borderRight: index < 6 ? '1px solid #E2E8F0' : 'none',
                      minHeight: '400px'
                    }}
                  >
                    <div style={{ 
                      padding: '1rem',
                      textAlign: 'center',
                      borderBottom: '1px solid #E2E8F0',
                      background: isToday ? '#F0FDFA' : 'transparent'
                    }}>
                      <p style={{ fontSize: '0.8125rem', color: '#64748B', marginBottom: '0.25rem' }}>
                        {date.toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <p style={{ 
                        fontSize: '1.25rem', 
                        fontWeight: 600, 
                        color: isToday ? '#0F766E' : '#1E293B',
                        width: '2.5rem',
                        height: '2.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        borderRadius: '50%',
                        background: isToday ? '#CCFBF1' : 'transparent'
                      }}>
                        {date.getDate()}
                      </p>
                    </div>
                    <div style={{ padding: '0.5rem' }}>
                      {dayLessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          style={{
                            padding: '0.625rem',
                            background: lesson.type === 'Trial' ? '#FEF9C3' : '#F0FDFA',
                            borderRadius: '0.5rem',
                            marginBottom: '0.5rem',
                            borderLeft: `3px solid ${lesson.type === 'Trial' ? '#EAB308' : '#14B8A6'}`
                          }}
                        >
                          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.25rem' }}>
                            {lesson.time}
                          </p>
                          <p style={{ fontSize: '0.8125rem', color: '#475569', marginBottom: '0.25rem' }}>
                            {lesson.studentName}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Clock style={{ width: '0.75rem', height: '0.75rem', color: '#94A3B8' }} />
                            <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{lesson.duration} min</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ padding: '1.5rem' }}>
              {lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    background: '#F8FAFC',
                    borderRadius: '0.75rem',
                    marginBottom: index < lessons.length - 1 ? '0.75rem' : 0
                  }}
                >
                  <img 
                    src={lesson.studentPhoto}
                    alt={lesson.studentName}
                    style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <p style={{ fontWeight: 600, color: '#1E293B' }}>{lesson.studentName}</p>
                      {lesson.type === 'Trial' && (
                        <span style={{ 
                          padding: '0.125rem 0.5rem',
                          background: '#FEF9C3',
                          color: '#A16207',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          borderRadius: '0.25rem'
                        }}>
                          Trial
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{lesson.language} · {lesson.duration} min</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 600, color: '#1E293B' }}>
                      {new Date(lesson.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{lesson.time}</p>
                  </div>
                  <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.625rem 1rem',
                    background: '#14B8A6',
                    color: 'white',
                    fontWeight: 500,
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer'
                  }}>
                    <Video style={{ width: '1rem', height: '1rem' }} />
                    Join
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
