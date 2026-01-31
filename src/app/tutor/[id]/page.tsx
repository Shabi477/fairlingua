'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Star, CheckCircle, Clock, Calendar, Video, MessageCircle, Award, Globe, Heart, Loader2 } from 'lucide-react';
import { createBrowserClient } from '@supabase/ssr';

// Country code to flag emoji mapping
const countryFlags: Record<string, string> = {
  'Spain': '🇪🇸',
  'Japan': '🇯🇵',
  'France': '🇫🇷',
  'Germany': '🇩🇪',
  'Brazil': '🇧🇷',
  'Italy': '🇮🇹',
  'South Korea': '🇰🇷',
  'Morocco': '🇲🇦',
  'China': '🇨🇳',
  'United Kingdom': '🇬🇧',
  'United States': '🇺🇸',
};

// Day of week mapping
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface TutorData {
  id: string;
  name: string;
  photo: string | null;
  country: string;
  countryFlag: string;
  nativeLanguage: string;
  teachesLanguages: string[];
  alsoSpeaks: string[];
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  trialRate: number | null;
  totalLessons: number;
  bio: string;
  headline: string;
  isVerified: boolean;
  timezone: string;
  availability: { day: string; startTime: string; endTime: string }[];
}

export default function TutorProfile() {
  const params = useParams();
  const tutorId = params.id as string;
  
  const [tutor, setTutor] = useState<TutorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
    setLoading(true);
    setError(null);
    
    try {
      // Fetch tutor profile with user profile
      const { data: tutorData, error: tutorError } = await supabase
        .from('tutor_profiles')
        .select(`
          id,
          headline,
          bio,
          hourly_rate,
          trial_rate,
          languages_taught,
          languages_spoken,
          country,
          is_verified,
          rating,
          review_count,
          total_lessons,
          total_hours,
          profile:profiles!tutor_profiles_user_id_fkey (
            full_name,
            avatar_url,
            timezone
          )
        `)
        .eq('id', tutorId)
        .eq('is_active', true)
        .single();

      if (tutorError) {
        console.error('Error fetching tutor:', tutorError);
        setError('Tutor not found');
        setLoading(false);
        return;
      }

      // Fetch availability
      const { data: availabilityData } = await supabase
        .from('tutor_availability')
        .select('day_of_week, start_time, end_time')
        .eq('tutor_id', tutorId)
        .eq('is_available', true)
        .order('day_of_week');

      const availability = (availabilityData || []).map((slot: any) => ({
        day: dayNames[slot.day_of_week],
        startTime: slot.start_time?.slice(0, 5) || '',
        endTime: slot.end_time?.slice(0, 5) || '',
      }));

      // Profile can come back as array or object depending on join
      const profile = Array.isArray(tutorData.profile) ? tutorData.profile[0] : tutorData.profile;

      // Transform data
      const transformed: TutorData = {
        id: tutorData.id,
        name: profile?.full_name || 'Unknown Tutor',
        photo: profile?.avatar_url || null,
        country: tutorData.country || 'Unknown',
        countryFlag: countryFlags[tutorData.country] || '🌍',
        nativeLanguage: tutorData.languages_spoken?.[0] || 'Unknown',
        teachesLanguages: tutorData.languages_taught || [],
        alsoSpeaks: (tutorData.languages_spoken || []).slice(1),
        rating: parseFloat(tutorData.rating) || 0,
        reviewCount: tutorData.review_count || 0,
        hourlyRate: parseFloat(tutorData.hourly_rate) || 0,
        trialRate: tutorData.trial_rate ? parseFloat(tutorData.trial_rate) : null,
        totalLessons: tutorData.total_lessons || 0,
        bio: tutorData.bio || '',
        headline: tutorData.headline || '',
        isVerified: tutorData.is_verified || false,
        timezone: profile?.timezone || 'UTC',
        availability,
      };

      setTutor(transformed);
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load tutor');
    }
    
    setLoading(false);
  }

  if (loading) {
    return (
      <main style={{ background: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <Loader2 style={{ width: '3rem', height: '3rem', color: '#14B8A6', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }} />
          <p style={{ color: '#475569' }}>Loading tutor profile...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
        </div>
      </main>
    );
  }

  if (error || !tutor) {
    return (
      <main style={{ background: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#EF4444', fontSize: '1.25rem', marginBottom: '1rem' }}>{error || 'Tutor not found'}</p>
          <a 
            href="/find-tutors"
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: '#14B8A6', 
              color: 'white', 
              fontWeight: 600, 
              borderRadius: '0.75rem',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            Browse Tutors
          </a>
        </div>
      </main>
    );
  }

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          
          {/* Main Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Profile Header Card */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                  {/* Photo */}
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    {tutor.photo ? (
                      <img 
                        src={tutor.photo} 
                        alt={tutor.name}
                        style={{ width: '8rem', height: '8rem', borderRadius: '1rem', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{ 
                        width: '8rem', 
                        height: '8rem', 
                        borderRadius: '1rem', 
                        background: '#E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.5rem',
                        fontWeight: 600,
                        color: '#64748B'
                      }}>
                        {tutor.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    {tutor.isVerified && (
                      <span style={{ 
                        position: 'absolute', 
                        bottom: '-4px', 
                        right: '-4px', 
                        width: '1.5rem', 
                        height: '1.5rem', 
                        background: '#14B8A6', 
                        border: '3px solid white', 
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <CheckCircle style={{ width: '0.875rem', height: '0.875rem', color: 'white' }} />
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>{tutor.name}</h1>
                      <span style={{ 
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.375rem 0.75rem',
                        background: '#DCFCE7',
                        color: '#15803D',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        borderRadius: '1rem'
                      }}>
                        <CheckCircle style={{ width: '0.875rem', height: '0.875rem' }} />
                        Fair Pay Tutor
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '1.25rem' }}>{tutor.countryFlag}</span>
                      <span>{tutor.country}</span>
                      <span style={{ color: '#CBD5E1' }}>•</span>
                      <span>Native {tutor.nativeLanguage} speaker</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                        <Star style={{ width: '1.125rem', height: '1.125rem', color: '#F59E0B', fill: '#F59E0B' }} />
                        <span style={{ fontWeight: 700, color: '#1E293B', fontSize: '1.125rem' }}>{tutor.rating}</span>
                        <span style={{ color: '#64748B' }}>({tutor.reviewCount} reviews)</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: '#475569' }}>
                        <Award style={{ width: '1rem', height: '1rem' }} />
                        <span>{tutor.totalLessons} lessons</span>
                      </div>
                    </div>

                    {/* Languages */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {tutor.teachesLanguages.map(lang => (
                        <span key={lang} style={{ 
                          padding: '0.375rem 0.75rem',
                          background: '#F0FDFA',
                          color: '#0F766E',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          borderRadius: '0.5rem'
                        }}>
                          Teaches {lang}
                        </span>
                      ))}
                      {tutor.alsoSpeaks.map(lang => (
                        <span key={lang} style={{ 
                          padding: '0.375rem 0.75rem',
                          background: '#F1F5F9',
                          color: '#475569',
                          fontSize: '0.875rem',
                          borderRadius: '0.5rem'
                        }}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Booking Card */}
                  <div style={{ 
                    flexShrink: 0,
                    width: '100%',
                    maxWidth: '280px',
                    background: '#F8FAFC', 
                    borderRadius: '0.75rem', 
                    padding: '1.5rem',
                    border: '1px solid #E2E8F0'
                  }}>
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B' }}>${tutor.hourlyRate}</span>
                        <span style={{ color: '#64748B' }}>/ hour</span>
                      </div>
                      {tutor.trialRate && (
                        <p style={{ fontSize: '0.875rem', color: '#475569' }}>
                          Trial lesson: ${tutor.trialRate}
                        </p>
                      )}
                    </div>

                    <button style={{ 
                      width: '100%',
                      padding: '0.875rem', 
                      background: '#14B8A6', 
                      color: 'white', 
                      fontWeight: 600, 
                      borderRadius: '0.75rem',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      marginBottom: '0.75rem'
                    }}>
                      Book Trial Lesson
                    </button>

                    <button style={{ 
                      width: '100%',
                      padding: '0.875rem', 
                      background: 'white', 
                      color: '#0F766E', 
                      fontWeight: 600, 
                      borderRadius: '0.75rem',
                      border: '2px solid #14B8A6',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}>
                      <MessageCircle style={{ width: '1.125rem', height: '1.125rem' }} />
                      Send Message
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem' }}>About Me</h2>
              <p style={{ fontSize: '1rem', color: '#0F766E', fontStyle: 'italic', marginBottom: '1rem' }}>{tutor.headline}</p>
              <div style={{ color: '#475569', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                {tutor.bio}
              </div>
            </div>

            {/* Video Introduction */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem' }}>Video Introduction</h2>
              <div style={{ 
                background: '#1E293B', 
                borderRadius: '0.75rem', 
                aspectRatio: '16/9', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                maxWidth: '640px'
              }}>
                <button style={{ 
                  padding: '1rem 2rem',
                  background: 'rgba(255,255,255,0.1)',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderRadius: '0.75rem',
                  color: 'white',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Video style={{ width: '1.25rem', height: '1.25rem' }} />
                  Watch Introduction
                </button>
              </div>
            </div>

            {/* Availability */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>Availability</h2>
                <span style={{ fontSize: '0.875rem', color: '#64748B' }}>
                  <Globe style={{ width: '1rem', height: '1rem', display: 'inline', marginRight: '0.375rem' }} />
                  {tutor.timezone}
                </span>
              </div>

              {tutor.availability.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                  {tutor.availability.map((slot, index) => (
                    <div key={index} style={{ padding: '0.75rem', background: '#F0FDFA', borderRadius: '0.5rem' }}>
                      <p style={{ fontWeight: 600, color: '#1E293B', marginBottom: '0.5rem', fontSize: '0.875rem' }}>{slot.day}</p>
                      <p style={{ color: '#0F766E', fontSize: '0.875rem' }}>{slot.startTime} - {slot.endTime}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#64748B' }}>No availability set</p>
              )}
            </div>

            {/* Reviews */}
            <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>
                  Reviews ({tutor.reviewCount})
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <Star style={{ width: '1.25rem', height: '1.25rem', color: '#F59E0B', fill: '#F59E0B' }} />
                  <span style={{ fontWeight: 700, color: '#1E293B', fontSize: '1.25rem' }}>{tutor.rating}</span>
                </div>
              </div>

              {tutor.reviewCount > 0 ? (
                <p style={{ color: '#475569' }}>Reviews will be displayed here once the reviews system is connected.</p>
              ) : (
                <p style={{ color: '#64748B' }}>No reviews yet. Be the first to book a lesson!</p>
              )}

              <a 
                href={`/book/${tutor.id}`}
                style={{ 
                  display: 'block',
                  textAlign: 'center',
                  width: '100%',
                  marginTop: '1rem',
                  padding: '0.75rem', 
                  background: '#14B8A6', 
                  color: 'white', 
                  fontWeight: 600, 
                  borderRadius: '0.75rem',
                  textDecoration: 'none'
                }}
              >
                Book a Lesson
              </a>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
