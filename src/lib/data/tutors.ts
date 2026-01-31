import { createClient } from '@/lib/supabase/server';
import { createBrowserClient } from '@supabase/ssr';

// Types
export interface TutorProfile {
  id: string;
  user_id: string;
  headline: string | null;
  bio: string | null;
  video_url: string | null;
  hourly_rate: number;
  trial_rate: number | null;
  languages_taught: string[];
  languages_spoken: string[];
  country: string | null;
  is_verified: boolean;
  is_active: boolean;
  total_lessons: number;
  total_hours: number;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
  // Joined profile data
  profile?: {
    full_name: string | null;
    avatar_url: string | null;
    email: string;
    timezone: string | null;
  };
}

export interface TutorWithProfile extends TutorProfile {
  full_name: string;
  avatar_url: string | null;
  email: string;
  timezone: string | null;
}

export interface TutorFilters {
  language?: string;
  minPrice?: number;
  maxPrice?: number;
  country?: string;
  isVerified?: boolean;
  minRating?: number;
  sortBy?: 'rating' | 'price_low' | 'price_high' | 'reviews' | 'lessons';
}

// Server-side: Get all active tutors
export async function getTutors(filters?: TutorFilters): Promise<TutorWithProfile[]> {
  const supabase = await createClient();

  let query = supabase
    .from('tutor_profiles')
    .select(`
      *,
      profile:profiles!tutor_profiles_user_id_fkey (
        full_name,
        avatar_url,
        email,
        timezone
      )
    `)
    .eq('is_active', true);

  // Apply filters
  if (filters?.language) {
    query = query.contains('languages_taught', [filters.language]);
  }

  if (filters?.minPrice !== undefined) {
    query = query.gte('hourly_rate', filters.minPrice);
  }

  if (filters?.maxPrice !== undefined) {
    query = query.lte('hourly_rate', filters.maxPrice);
  }

  if (filters?.country) {
    query = query.eq('country', filters.country);
  }

  if (filters?.isVerified) {
    query = query.eq('is_verified', true);
  }

  if (filters?.minRating !== undefined) {
    query = query.gte('rating', filters.minRating);
  }

  // Apply sorting
  switch (filters?.sortBy) {
    case 'rating':
      query = query.order('rating', { ascending: false });
      break;
    case 'price_low':
      query = query.order('hourly_rate', { ascending: true });
      break;
    case 'price_high':
      query = query.order('hourly_rate', { ascending: false });
      break;
    case 'reviews':
      query = query.order('review_count', { ascending: false });
      break;
    case 'lessons':
      query = query.order('total_lessons', { ascending: false });
      break;
    default:
      query = query.order('rating', { ascending: false });
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching tutors:', error);
    return [];
  }

  // Transform the data
  return (data || []).map((tutor) => ({
    ...tutor,
    full_name: tutor.profile?.full_name || 'Anonymous Tutor',
    avatar_url: tutor.profile?.avatar_url,
    email: tutor.profile?.email || '',
    timezone: tutor.profile?.timezone,
  }));
}

// Server-side: Get single tutor by ID
export async function getTutorById(tutorId: string): Promise<TutorWithProfile | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('tutor_profiles')
    .select(`
      *,
      profile:profiles!tutor_profiles_user_id_fkey (
        full_name,
        avatar_url,
        email,
        timezone
      )
    `)
    .eq('id', tutorId)
    .single();

  if (error || !data) {
    console.error('Error fetching tutor:', error);
    return null;
  }

  return {
    ...data,
    full_name: data.profile?.full_name || 'Anonymous Tutor',
    avatar_url: data.profile?.avatar_url,
    email: data.profile?.email || '',
    timezone: data.profile?.timezone,
  };
}

// Server-side: Get tutor availability
export async function getTutorAvailability(tutorId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('tutor_availability')
    .select('*')
    .eq('tutor_id', tutorId)
    .eq('is_available', true)
    .order('day_of_week', { ascending: true });

  if (error) {
    console.error('Error fetching availability:', error);
    return [];
  }

  return data || [];
}

// Server-side: Get tutor reviews
export async function getTutorReviews(tutorId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('reviews')
    .select(`
      *,
      student:profiles!reviews_student_id_fkey (
        full_name,
        avatar_url
      )
    `)
    .eq('tutor_id', tutorId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }

  return data || [];
}

// Get unique languages from all tutors (for filter dropdown)
export async function getAvailableLanguages(): Promise<string[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('tutor_profiles')
    .select('languages_taught')
    .eq('is_active', true);

  if (error || !data) {
    return [];
  }

  // Flatten and deduplicate languages
  const allLanguages = data.flatMap((t) => t.languages_taught || []);
  return [...new Set(allLanguages)].sort();
}

// Get unique countries from all tutors (for filter dropdown)
export async function getAvailableCountries(): Promise<string[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('tutor_profiles')
    .select('country')
    .eq('is_active', true)
    .not('country', 'is', null);

  if (error || !data) {
    return [];
  }

  const countries = data.map((t) => t.country).filter(Boolean) as string[];
  return [...new Set(countries)].sort();
}

// Client-side helper to create supabase client
export function getClientSupabase() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
