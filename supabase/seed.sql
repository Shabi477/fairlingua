-- FairLingua Seed Data
-- Run this in Supabase SQL Editor AFTER running schema.sql

-- ============================================
-- SEED DEMO DATA FUNCTION
-- Creates demo auth users and tutor profiles
-- ============================================

CREATE OR REPLACE FUNCTION seed_demo_data()
RETURNS void AS $$
DECLARE
  demo_user_id_1 UUID := 'a1111111-1111-1111-1111-111111111111';
  demo_user_id_2 UUID := 'a2222222-2222-2222-2222-222222222222';
  demo_user_id_3 UUID := 'a3333333-3333-3333-3333-333333333333';
  demo_user_id_4 UUID := 'a4444444-4444-4444-4444-444444444444';
  demo_user_id_5 UUID := 'a5555555-5555-5555-5555-555555555555';
  demo_user_id_6 UUID := 'a6666666-6666-6666-6666-666666666666';
  tutor_profile_id_1 UUID;
  tutor_profile_id_2 UUID;
  tutor_profile_id_3 UUID;
  tutor_profile_id_4 UUID;
  tutor_profile_id_5 UUID;
  tutor_profile_id_6 UUID;
BEGIN
  -- First, insert demo users into auth.users (required for FK constraint)
  INSERT INTO auth.users (
    id,
    instance_id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change
  )
  VALUES 
    (demo_user_id_1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'maria.garcia@demo.fairlingua.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW(), '', '', '', ''),
    (demo_user_id_2, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'yuki.tanaka@demo.fairlingua.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW(), '', '', '', ''),
    (demo_user_id_3, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'pierre.dubois@demo.fairlingua.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW(), '', '', '', ''),
    (demo_user_id_4, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'anna.mueller@demo.fairlingua.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW(), '', '', '', ''),
    (demo_user_id_5, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'lucas.silva@demo.fairlingua.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW(), '', '', '', ''),
    (demo_user_id_6, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sofia.romano@demo.fairlingua.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW(), '', '', '', '')
  ON CONFLICT (id) DO NOTHING;

  -- Insert identities for auth users (required by Supabase Auth)
  INSERT INTO auth.identities (
    id,
    user_id,
    provider_id,
    identity_data,
    provider,
    last_sign_in_at,
    created_at,
    updated_at
  )
  VALUES 
    (demo_user_id_1, demo_user_id_1, 'maria.garcia@demo.fairlingua.com', jsonb_build_object('sub', demo_user_id_1, 'email', 'maria.garcia@demo.fairlingua.com'), 'email', NOW(), NOW(), NOW()),
    (demo_user_id_2, demo_user_id_2, 'yuki.tanaka@demo.fairlingua.com', jsonb_build_object('sub', demo_user_id_2, 'email', 'yuki.tanaka@demo.fairlingua.com'), 'email', NOW(), NOW(), NOW()),
    (demo_user_id_3, demo_user_id_3, 'pierre.dubois@demo.fairlingua.com', jsonb_build_object('sub', demo_user_id_3, 'email', 'pierre.dubois@demo.fairlingua.com'), 'email', NOW(), NOW(), NOW()),
    (demo_user_id_4, demo_user_id_4, 'anna.mueller@demo.fairlingua.com', jsonb_build_object('sub', demo_user_id_4, 'email', 'anna.mueller@demo.fairlingua.com'), 'email', NOW(), NOW(), NOW()),
    (demo_user_id_5, demo_user_id_5, 'lucas.silva@demo.fairlingua.com', jsonb_build_object('sub', demo_user_id_5, 'email', 'lucas.silva@demo.fairlingua.com'), 'email', NOW(), NOW(), NOW()),
    (demo_user_id_6, demo_user_id_6, 'sofia.romano@demo.fairlingua.com', jsonb_build_object('sub', demo_user_id_6, 'email', 'sofia.romano@demo.fairlingua.com'), 'email', NOW(), NOW(), NOW())
  ON CONFLICT (id) DO NOTHING;

  -- Insert demo profiles
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role, timezone, created_at)
  VALUES 
    (demo_user_id_1, 'maria.garcia@demo.fairlingua.com', 'María García', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop', 'tutor', 'Europe/Madrid', NOW()),
    (demo_user_id_2, 'yuki.tanaka@demo.fairlingua.com', 'Yuki Tanaka', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop', 'tutor', 'Asia/Tokyo', NOW()),
    (demo_user_id_3, 'pierre.dubois@demo.fairlingua.com', 'Pierre Dubois', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', 'tutor', 'Europe/Paris', NOW()),
    (demo_user_id_4, 'anna.mueller@demo.fairlingua.com', 'Anna Müller', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop', 'tutor', 'Europe/Berlin', NOW()),
    (demo_user_id_5, 'lucas.silva@demo.fairlingua.com', 'Lucas Silva', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop', 'tutor', 'America/Sao_Paulo', NOW()),
    (demo_user_id_6, 'sofia.romano@demo.fairlingua.com', 'Sofia Romano', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop', 'tutor', 'Europe/Rome', NOW())
  ON CONFLICT (id) DO NOTHING;

  -- Insert tutor profiles
  INSERT INTO public.tutor_profiles (user_id, headline, bio, hourly_rate, trial_rate, languages_taught, languages_spoken, country, is_verified, is_active, rating, review_count, total_lessons, total_hours)
  VALUES 
    (demo_user_id_1, 'Certified Spanish teacher with 8 years of experience', 'I specialize in conversational Spanish and help students gain confidence quickly. My lessons are fun, interactive, and tailored to your goals. Whether you want to travel, work, or just enjoy Spanish media, I''ll help you get there!', 22.00, 10.00, ARRAY['Spanish', 'Catalan'], ARRAY['Spanish', 'English', 'French'], 'Spain', true, true, 4.9, 127, 450, 425.5),
    (demo_user_id_2, 'Native Japanese speaker from Tokyo', 'I make learning Japanese fun and accessible, focusing on real-world conversation skills. From hiragana to business Japanese, I adapt my teaching style to match your learning goals.', 28.00, 12.00, ARRAY['Japanese'], ARRAY['Japanese', 'English'], 'Japan', true, true, 5.0, 89, 312, 290.0),
    (demo_user_id_3, 'Parisian French teacher specializing in pronunciation', 'From beginners to advanced, I adapt to your level. My focus is on proper pronunciation and natural French expression. I also teach French culture and etiquette.', 25.00, 11.00, ARRAY['French'], ARRAY['French', 'English', 'Spanish'], 'France', true, true, 4.8, 203, 620, 580.5),
    (demo_user_id_4, 'German language coach for professionals', 'Helping professionals and students master German efficiently. Structured lessons with clear goals. I specialize in business German and exam preparation.', 24.00, 10.00, ARRAY['German', 'English'], ARRAY['German', 'English', 'Dutch'], 'Germany', true, true, 4.9, 156, 389, 365.0),
    (demo_user_id_5, 'Brazilian Portuguese teacher with passion', 'Discover the beauty of Brazilian Portuguese language and culture! I make lessons engaging with music, movies, and real conversation practice.', 18.00, 8.00, ARRAY['Portuguese', 'Spanish'], ARRAY['Portuguese', 'Spanish', 'English'], 'Brazil', true, true, 4.7, 94, 245, 230.5),
    (demo_user_id_6, 'Learn Italian like a local', 'Ciao! I bring Italian culture into every lesson. Learn to speak like a local with authentic expressions and pronunciation. Perfect for travel, food lovers, and culture enthusiasts!', 23.00, 10.00, ARRAY['Italian'], ARRAY['Italian', 'English', 'French'], 'Italy', true, true, 4.9, 178, 512, 485.0)
  ON CONFLICT (user_id) DO NOTHING;

  -- Get tutor profile IDs for availability
  SELECT id INTO tutor_profile_id_1 FROM public.tutor_profiles WHERE user_id = demo_user_id_1;
  SELECT id INTO tutor_profile_id_2 FROM public.tutor_profiles WHERE user_id = demo_user_id_2;
  SELECT id INTO tutor_profile_id_3 FROM public.tutor_profiles WHERE user_id = demo_user_id_3;
  SELECT id INTO tutor_profile_id_4 FROM public.tutor_profiles WHERE user_id = demo_user_id_4;
  SELECT id INTO tutor_profile_id_5 FROM public.tutor_profiles WHERE user_id = demo_user_id_5;
  SELECT id INTO tutor_profile_id_6 FROM public.tutor_profiles WHERE user_id = demo_user_id_6;

  -- Insert availability for tutors (weekday slots)
  INSERT INTO public.tutor_availability (tutor_id, day_of_week, start_time, end_time, is_available)
  VALUES 
    -- María (Mon-Fri 9am-5pm Madrid time)
    (tutor_profile_id_1, 1, '09:00', '17:00', true),
    (tutor_profile_id_1, 2, '09:00', '17:00', true),
    (tutor_profile_id_1, 3, '09:00', '17:00', true),
    (tutor_profile_id_1, 4, '09:00', '17:00', true),
    (tutor_profile_id_1, 5, '09:00', '17:00', true),
    -- Yuki (Mon-Sat evenings Tokyo time)
    (tutor_profile_id_2, 1, '18:00', '22:00', true),
    (tutor_profile_id_2, 2, '18:00', '22:00', true),
    (tutor_profile_id_2, 3, '18:00', '22:00', true),
    (tutor_profile_id_2, 4, '18:00', '22:00', true),
    (tutor_profile_id_2, 5, '18:00', '22:00', true),
    (tutor_profile_id_2, 6, '10:00', '18:00', true),
    -- Pierre (Tue-Sat)
    (tutor_profile_id_3, 2, '10:00', '18:00', true),
    (tutor_profile_id_3, 3, '10:00', '18:00', true),
    (tutor_profile_id_3, 4, '10:00', '18:00', true),
    (tutor_profile_id_3, 5, '10:00', '18:00', true),
    (tutor_profile_id_3, 6, '10:00', '14:00', true),
    -- Anna (Mon-Thu)
    (tutor_profile_id_4, 1, '08:00', '16:00', true),
    (tutor_profile_id_4, 2, '08:00', '16:00', true),
    (tutor_profile_id_4, 3, '08:00', '16:00', true),
    (tutor_profile_id_4, 4, '08:00', '16:00', true),
    -- Lucas (flexible)
    (tutor_profile_id_5, 1, '14:00', '22:00', true),
    (tutor_profile_id_5, 2, '14:00', '22:00', true),
    (tutor_profile_id_5, 3, '14:00', '22:00', true),
    (tutor_profile_id_5, 4, '14:00', '22:00', true),
    (tutor_profile_id_5, 5, '14:00', '22:00', true),
    (tutor_profile_id_5, 6, '10:00', '18:00', true),
    (tutor_profile_id_5, 0, '10:00', '18:00', true),
    -- Sofia (Mon-Fri mornings)
    (tutor_profile_id_6, 1, '08:00', '14:00', true),
    (tutor_profile_id_6, 2, '08:00', '14:00', true),
    (tutor_profile_id_6, 3, '08:00', '14:00', true),
    (tutor_profile_id_6, 4, '08:00', '14:00', true),
    (tutor_profile_id_6, 5, '08:00', '14:00', true)
  ON CONFLICT DO NOTHING;

  RAISE NOTICE 'Demo data seeded successfully!';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Run the seed function
SELECT seed_demo_data();

-- Clean up - drop the function after use (optional)
-- DROP FUNCTION IF EXISTS seed_demo_data();

-- ============================================
-- VERIFY DATA
-- ============================================
-- SELECT * FROM public.profiles WHERE role = 'tutor';
-- SELECT * FROM public.tutor_profiles;
-- SELECT * FROM public.tutor_availability;
