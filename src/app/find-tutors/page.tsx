'use client';

import { useState, useEffect } from 'react';
import { Star, CheckCircle, Filter, ChevronDown, Loader2 } from 'lucide-react';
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
  'Mexico': '🇲🇽',
  'Argentina': '🇦🇷',
  'Portugal': '🇵🇹',
  'Russia': '🇷🇺',
};

interface Tutor {
  id: string;
  name: string;
  photo: string | null;
  country: string;
  countryFlag: string;
  nativeLanguage: string;
  teachesLanguages: string[];
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  trialRate: number | null;
  bio: string;
  isVerified: boolean;
}

export default function FindTutors() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [priceRange, setPriceRange] = useState('Any');
  const [showFilters, setShowFilters] = useState(false);
  const [availableLanguages, setAvailableLanguages] = useState<string[]>([]);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchTutors();
  }, []);

  async function fetchTutors() {
    setLoading(true);
    
    try {
      const { data, error } = await supabase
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
          profile:profiles!tutor_profiles_user_id_fkey (
            full_name,
            avatar_url
          )
        `)
        .eq('is_active', true)
        .order('rating', { ascending: false });

      if (error) {
        console.error('Error fetching tutors:', error);
        setTutors([]);
        setLoading(false);
        return;
      }

      if (data && data.length > 0) {
        // Transform data to our Tutor interface
        const transformedTutors: Tutor[] = data.map((t: any) => ({
          id: t.id,
          name: t.profile?.full_name || 'Anonymous Tutor',
          photo: t.profile?.avatar_url || null,
          country: t.country || 'Unknown',
          countryFlag: countryFlags[t.country] || '🌍',
          nativeLanguage: t.languages_spoken?.[0] || 'Unknown',
          teachesLanguages: t.languages_taught || [],
          rating: parseFloat(t.rating) || 0,
          reviewCount: t.review_count || 0,
          hourlyRate: parseFloat(t.hourly_rate) || 0,
          trialRate: t.trial_rate ? parseFloat(t.trial_rate) : null,
          bio: t.bio || t.headline || '',
          isVerified: t.is_verified || false,
        }));

        setTutors(transformedTutors);

        // Extract unique languages for filter
        const langs = new Set<string>();
        transformedTutors.forEach(t => t.teachesLanguages.forEach(l => langs.add(l)));
        setAvailableLanguages(['All', ...Array.from(langs).sort()]);
      } else {
        setTutors([]);
        setAvailableLanguages(['All']);
      }
    } catch (err) {
      console.error('Error:', err);
      setTutors([]);
    }
    
    setLoading(false);
  }

  const filteredTutors = tutors.filter(tutor => {
    if (selectedLanguage !== 'All' && !tutor.teachesLanguages.includes(selectedLanguage)) {
      return false;
    }
    if (priceRange === '$5-$15' && (tutor.hourlyRate < 5 || tutor.hourlyRate > 15)) return false;
    if (priceRange === '$15-$25' && (tutor.hourlyRate < 15 || tutor.hourlyRate > 25)) return false;
    if (priceRange === '$25+' && tutor.hourlyRate < 25) return false;
    return true;
  });

  const defaultLanguages = ['All', 'Spanish', 'French', 'German', 'Japanese', 'Mandarin', 'Italian', 'Portuguese', 'Korean', 'Arabic'];
  const languages = availableLanguages.length > 1 ? availableLanguages : defaultLanguages;

  return (
    <main>
      {/* Page Header */}
      <section style={{ background: '#F8FAFC', paddingTop: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container-custom">
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.5rem' }}>
            Find Your Perfect Tutor
          </h1>
          <p style={{ color: '#475569', fontSize: '1.125rem' }}>
            {filteredTutors.length} tutors available
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section style={{ background: 'white', paddingTop: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E2E8F0', position: 'sticky', top: '64px', zIndex: 40 }}>
        <div className="container-custom">
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center'
          }}>
            {/* Language Select */}
            <div style={{ flex: '1', minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                I want to learn
              </label>
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                style={{ 
                  width: '100%',
                  padding: '0.75rem 1rem', 
                  border: '1px solid #CBD5E1', 
                  borderRadius: '0.75rem', 
                  background: 'white',
                  color: '#1E293B',
                  fontSize: '1rem'
                }}
              >
                {languages.map(lang => (
                  <option key={lang} value={lang}>{lang === 'All' ? 'All Languages' : lang}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div style={{ flex: '1', minWidth: '180px' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                Price per hour
              </label>
              <select 
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                style={{ 
                  width: '100%',
                  padding: '0.75rem 1rem', 
                  border: '1px solid #CBD5E1', 
                  borderRadius: '0.75rem', 
                  background: 'white',
                  color: '#1E293B',
                  fontSize: '1rem'
                }}
              >
                <option value="Any">Any price</option>
                <option value="$5-$15">$5 - $15</option>
                <option value="$15-$25">$15 - $25</option>
                <option value="$25+">$25+</option>
              </select>
            </div>

            {/* Search Button */}
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button 
                style={{ 
                  marginTop: '1.5rem',
                  padding: '0.75rem 1.5rem', 
                  background: '#14B8A6', 
                  color: 'white', 
                  fontWeight: 600, 
                  borderRadius: '0.75rem',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                Search
              </button>
            </div>

            {/* More Filters Toggle */}
            <button 
              onClick={() => setShowFilters(!showFilters)}
              style={{ 
                marginTop: '1.5rem',
                padding: '0.75rem 1rem', 
                background: 'transparent', 
                color: '#14B8A6', 
                fontWeight: 500, 
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem'
              }}
            >
              <Filter style={{ width: '1rem', height: '1rem' }} />
              More filters
              <ChevronDown style={{ width: '1rem', height: '1rem', transform: showFilters ? 'rotate(180deg)' : 'none' }} />
            </button>
          </div>
        </div>
      </section>

      {/* Tutor Grid */}
      <section style={{ paddingTop: '2.5rem', paddingBottom: '4rem', background: '#F8FAFC' }}>
        <div className="container-custom">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <Loader2 style={{ width: '3rem', height: '3rem', color: '#14B8A6', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }} />
              <p style={{ color: '#475569', fontSize: '1.125rem' }}>Loading tutors...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
            </div>
          ) : (
            <>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', 
                gap: '1.5rem' 
              }}>
                {filteredTutors.map(tutor => (
                  <TutorCard key={tutor.id} tutor={tutor} />
                ))}
              </div>

              {filteredTutors.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                  <p style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '1rem' }}>
                    {tutors.length === 0 
                      ? 'No tutors available yet. Check back soon!'
                      : 'No tutors found matching your criteria'}
                  </p>
                  {tutors.length > 0 && (
                    <button 
                      onClick={() => { setSelectedLanguage('All'); setPriceRange('Any'); }}
                      style={{ 
                        padding: '0.75rem 1.5rem', 
                        background: '#14B8A6', 
                        color: 'white', 
                        fontWeight: 600, 
                        borderRadius: '0.75rem',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

function TutorCard({ tutor }: { tutor: Tutor }) {
  return (
    <a 
      href={`/tutor/${tutor.id}`}
      style={{ 
        display: 'block',
        background: 'white', 
        border: '1px solid #E2E8F0', 
        borderRadius: '1rem', 
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'box-shadow 0.2s, border-color 0.2s'
      }}
    >
      {/* Top Section - Photo + Quick Info */}
      <div style={{ padding: '1.25rem', display: 'flex', gap: '1rem' }}>
        {/* Tutor Photo */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          {tutor.photo ? (
            <img 
              src={tutor.photo} 
              alt={tutor.name}
              style={{ width: '5rem', height: '5rem', borderRadius: '1rem', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ 
              width: '5rem', 
              height: '5rem', 
              borderRadius: '1rem', 
              background: '#E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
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
              width: '1.25rem', 
              height: '1.25rem', 
              background: '#14B8A6', 
              border: '3px solid white', 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <CheckCircle style={{ width: '0.75rem', height: '0.75rem', color: 'white' }} />
            </span>
          )}
        </div>

        {/* Basic Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <h3 style={{ fontWeight: 600, color: '#1E293B', fontSize: '1.125rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {tutor.name}
            </h3>
            {/* Fair Pay Badge */}
            <span style={{ 
              flexShrink: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.25rem 0.5rem',
              background: '#DCFCE7',
              color: '#15803D',
              fontSize: '0.75rem',
              fontWeight: 500,
              borderRadius: '1rem'
            }}>
              <CheckCircle style={{ width: '0.75rem', height: '0.75rem' }} />
              Fair Pay
            </span>
          </div>

          {/* Country + Native Language */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '1.125rem' }}>{tutor.countryFlag}</span>
            <span>{tutor.country}</span>
            <span style={{ color: '#CBD5E1' }}>•</span>
            <span>Native {tutor.nativeLanguage}</span>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <Star style={{ width: '1rem', height: '1rem', color: '#F59E0B', fill: '#F59E0B' }} />
            <span style={{ fontWeight: 600, color: '#1E293B' }}>{tutor.rating}</span>
            <span style={{ color: '#64748B', fontSize: '0.875rem' }}>({tutor.reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      {/* Languages Taught */}
      <div style={{ padding: '0 1.25rem', marginBottom: '0.75rem' }}>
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
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Bio Preview */}
      <div style={{ padding: '0 1.25rem', marginBottom: '1rem' }}>
        <p style={{ 
          color: '#475569', 
          fontSize: '0.875rem', 
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {tutor.bio}
        </p>
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid #F1F5F9' }} />

      {/* Bottom Section - Price + CTA */}
      <div style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F8FAFC' }}>
        <div>
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1E293B' }}>${tutor.hourlyRate}</span>
          <span style={{ color: '#64748B', fontSize: '0.875rem' }}> / hour</span>
          {tutor.trialRate !== null && tutor.trialRate < tutor.hourlyRate && (
            <div style={{ fontSize: '0.75rem', color: '#22C55E', marginTop: '0.25rem' }}>
              ${tutor.trialRate} trial lesson
            </div>
          )}
        </div>
        <button 
          style={{ 
            padding: '0.625rem 1.25rem', 
            background: '#14B8A6', 
            color: 'white', 
            fontWeight: 600, 
            borderRadius: '0.75rem',
            border: 'none',
            cursor: 'pointer',
            fontSize: '0.875rem'
          }}
        >
          {tutor.trialRate !== null ? 'Book Trial' : 'View Profile'}
        </button>
      </div>
    </a>
  );
}
