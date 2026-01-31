'use client';

import { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, Monitor, MessageCircle, Phone, Settings, Maximize, BookOpen } from 'lucide-react';

export default function LessonRoomPage() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [lessonTime, setLessonTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLessonTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ 
      height: '100vh', 
      background: '#0F172A',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      
      {/* Top Bar */}
      <div style={{ 
        padding: '0.75rem 1.5rem',
        background: 'rgba(0,0,0,0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'white', fontWeight: 600 }}>Spanish with María García</span>
          <span style={{ 
            padding: '0.25rem 0.75rem',
            background: '#DC2626',
            color: 'white',
            fontSize: '0.8125rem',
            fontWeight: 500,
            borderRadius: '0.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem'
          }}>
            <span style={{ width: '6px', height: '6px', background: 'white', borderRadius: '50%' }} />
            LIVE
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#94A3B8', fontFamily: 'monospace' }}>{formatTime(lessonTime)}</span>
          <button style={{
            padding: '0.5rem 1rem',
            background: 'rgba(255,255,255,0.1)',
            color: 'white',
            fontSize: '0.875rem',
            borderRadius: '0.5rem',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <BookOpen style={{ width: '1rem', height: '1rem' }} />
            Notes
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* Video Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1rem' }}>
          
          {/* Main Video */}
          <div style={{ 
            flex: 1,
            background: 'linear-gradient(135deg, #1E293B, #334155)',
            borderRadius: '1rem',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* Tutor video placeholder */}
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
              alt="Tutor"
              style={{ 
                width: '200px', 
                height: '200px', 
                borderRadius: '50%', 
                objectFit: 'cover',
                border: '4px solid rgba(255,255,255,0.2)'
              }}
            />
            <div style={{ 
              position: 'absolute',
              bottom: '1rem',
              left: '1rem',
              padding: '0.5rem 1rem',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}>
              María García
            </div>
            <button style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              padding: '0.5rem',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}>
              <Maximize style={{ width: '1.25rem', height: '1.25rem' }} />
            </button>
          </div>

          {/* Self View */}
          <div style={{ 
            position: 'absolute',
            bottom: '100px',
            right: '24px',
            width: '200px',
            height: '150px',
            background: isVideoOn ? 'linear-gradient(135deg, #1E293B, #334155)' : '#0F172A',
            borderRadius: '0.75rem',
            overflow: 'hidden',
            border: '2px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {isVideoOn ? (
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=150&fit=crop"
                alt="You"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <VideoOff style={{ width: '2rem', height: '2rem', color: '#64748B' }} />
            )}
            <div style={{ 
              position: 'absolute',
              bottom: '0.5rem',
              left: '0.5rem',
              padding: '0.25rem 0.5rem',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              borderRadius: '0.25rem',
              fontSize: '0.75rem'
            }}>
              You
            </div>
          </div>

        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div style={{ 
            width: '320px',
            background: '#1E293B',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <h3 style={{ color: 'white', fontWeight: 600 }}>Chat</h3>
            </div>
            <div style={{ flex: 1, padding: '1rem', overflow: 'auto' }}>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ 
                  background: '#334155',
                  padding: '0.75rem',
                  borderRadius: '0.75rem',
                  borderBottomLeftRadius: '0.25rem'
                }}>
                  <p style={{ color: 'white', fontSize: '0.9375rem' }}>¡Hola! ¿Cómo estás hoy?</p>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.25rem' }}>María · 2:01 PM</p>
              </div>
              <div style={{ marginBottom: '1rem', textAlign: 'right' }}>
                <div style={{ 
                  background: '#14B8A6',
                  padding: '0.75rem',
                  borderRadius: '0.75rem',
                  borderBottomRightRadius: '0.25rem',
                  display: 'inline-block'
                }}>
                  <p style={{ color: 'white', fontSize: '0.9375rem' }}>¡Muy bien, gracias!</p>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.25rem' }}>You · 2:02 PM</p>
              </div>
            </div>
            <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <input 
                type="text"
                placeholder="Type a message..."
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#334155',
                  border: 'none',
                  borderRadius: '0.5rem',
                  color: 'white',
                  fontSize: '0.9375rem'
                }}
              />
            </div>
          </div>
        )}

      </div>

      {/* Controls Bar */}
      <div style={{ 
        padding: '1rem 2rem',
        background: 'rgba(0,0,0,0.3)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          style={{
            width: '3.5rem',
            height: '3.5rem',
            background: isMuted ? '#DC2626' : 'rgba(255,255,255,0.1)',
            color: 'white',
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {isMuted ? <MicOff style={{ width: '1.5rem', height: '1.5rem' }} /> : <Mic style={{ width: '1.5rem', height: '1.5rem' }} />}
        </button>

        <button 
          onClick={() => setIsVideoOn(!isVideoOn)}
          style={{
            width: '3.5rem',
            height: '3.5rem',
            background: !isVideoOn ? '#DC2626' : 'rgba(255,255,255,0.1)',
            color: 'white',
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {isVideoOn ? <Video style={{ width: '1.5rem', height: '1.5rem' }} /> : <VideoOff style={{ width: '1.5rem', height: '1.5rem' }} />}
        </button>

        <button style={{
          width: '3.5rem',
          height: '3.5rem',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Monitor style={{ width: '1.5rem', height: '1.5rem' }} />
        </button>

        <button 
          onClick={() => setShowChat(!showChat)}
          style={{
            width: '3.5rem',
            height: '3.5rem',
            background: showChat ? '#14B8A6' : 'rgba(255,255,255,0.1)',
            color: 'white',
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <MessageCircle style={{ width: '1.5rem', height: '1.5rem' }} />
        </button>

        <button style={{
          width: '3.5rem',
          height: '3.5rem',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Settings style={{ width: '1.5rem', height: '1.5rem' }} />
        </button>

        <div style={{ width: '1px', height: '2rem', background: 'rgba(255,255,255,0.2)', margin: '0 1rem' }} />

        <button style={{
          padding: '0.875rem 2rem',
          background: '#DC2626',
          color: 'white',
          fontWeight: 600,
          borderRadius: '2rem',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Phone style={{ width: '1.25rem', height: '1.25rem' }} />
          End Lesson
        </button>
      </div>

    </div>
  );
}
