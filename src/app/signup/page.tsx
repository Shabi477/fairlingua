'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Globe, Mail, Lock, Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { createBrowserClient } from '@supabase/ssr';

export default function Signup() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    accountType: 'student'
  });

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate password
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: `${formData.firstName} ${formData.lastName}`.trim(),
            role: formData.accountType,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      // Check if email confirmation is required
      if (data.user && !data.session) {
        // Email confirmation required
        setSuccess(true);
      } else if (data.session) {
        // Auto-confirmed (dev mode or email confirmation disabled)
        // Update the profile role
        await supabase
          .from('profiles')
          .update({ role: formData.accountType })
          .eq('id', data.user?.id);

        const redirectTo = formData.accountType === 'tutor' ? '/tutor/dashboard' : '/dashboard';
        router.push(redirectTo);
        router.refresh();
      }
    } catch (err) {
      setError('An unexpected error occurred');
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setLoading(true);
    setError('');

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Success message after signup
  if (success) {
    return (
      <main style={{ background: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
        <div style={{ width: '100%', maxWidth: '480px', textAlign: 'center' }}>
          <div style={{ 
            width: '4rem', 
            height: '4rem', 
            background: '#DCFCE7', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 1.5rem'
          }}>
            <CheckCircle style={{ width: '2rem', height: '2rem', color: '#16A34A' }} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem' }}>
            Check your email
          </h1>
          <p style={{ color: '#64748B', marginBottom: '2rem', lineHeight: 1.6 }}>
            We&apos;ve sent a confirmation link to <strong style={{ color: '#1E293B' }}>{formData.email}</strong>. 
            Click the link to activate your account.
          </p>
          <Link 
            href="/login"
            style={{ 
              display: 'inline-block',
              padding: '0.875rem 2rem',
              background: '#14B8A6',
              color: 'white',
              fontWeight: 600,
              borderRadius: '0.75rem',
              textDecoration: 'none'
            }}
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', background: '#14B8A6', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Globe style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
            </div>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1E293B' }}>
              Fair<span style={{ color: '#14B8A6' }}>Lingua</span>
            </span>
          </Link>
        </div>

        {/* Signup Card */}
        <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.5rem', textAlign: 'center' }}>
            Create your account
          </h1>
          <p style={{ color: '#64748B', textAlign: 'center', marginBottom: '2rem' }}>
            Join the ethical language learning community
          </p>

          {/* Error Message */}
          {error && (
            <div style={{ 
              background: '#FEF2F2', 
              border: '1px solid #FECACA', 
              borderRadius: '0.75rem', 
              padding: '1rem', 
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <AlertCircle style={{ width: '1.25rem', height: '1.25rem', color: '#DC2626', flexShrink: 0 }} />
              <p style={{ color: '#DC2626', fontSize: '0.875rem' }}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Account Type Toggle */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                I want to
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => updateField('accountType', 'student')}
                  disabled={loading}
                  style={{ 
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    border: formData.accountType === 'student' ? '2px solid #14B8A6' : '1px solid #CBD5E1',
                    background: formData.accountType === 'student' ? '#F0FDFA' : 'white',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    textAlign: 'left',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  <p style={{ fontWeight: 600, color: '#1E293B', marginBottom: '0.25rem' }}>Learn a language</p>
                  <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Find tutors & book lessons</p>
                </button>
                <button
                  type="button"
                  onClick={() => updateField('accountType', 'tutor')}
                  disabled={loading}
                  style={{ 
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    border: formData.accountType === 'tutor' ? '2px solid #14B8A6' : '1px solid #CBD5E1',
                    background: formData.accountType === 'tutor' ? '#F0FDFA' : 'white',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    textAlign: 'left',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  <p style={{ fontWeight: 600, color: '#1E293B', marginBottom: '0.25rem' }}>Teach languages</p>
                  <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Earn fair pay for lessons</p>
                </button>
              </div>
            </div>

            {/* Name Fields */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                  First name
                </label>
                <input 
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  placeholder="John"
                  disabled={loading}
                  required
                  style={{ 
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: '1px solid #CBD5E1',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    color: '#1E293B',
                    outline: 'none',
                    opacity: loading ? 0.7 : 1
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                  Last name
                </label>
                <input 
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  placeholder="Smith"
                  disabled={loading}
                  required
                  style={{ 
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: '1px solid #CBD5E1',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    color: '#1E293B',
                    outline: 'none',
                    opacity: loading ? 0.7 : 1
                  }}
                />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', height: '1.25rem', color: '#94A3B8' }} />
                <input 
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  disabled={loading}
                  required
                  style={{ 
                    width: '100%',
                    padding: '0.875rem 1rem 0.875rem 3rem',
                    border: '1px solid #CBD5E1',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    color: '#1E293B',
                    outline: 'none',
                    opacity: loading ? 0.7 : 1
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '0.5rem' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', height: '1.25rem', color: '#94A3B8' }} />
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Create a password"
                  disabled={loading}
                  required
                  minLength={8}
                  style={{ 
                    width: '100%',
                    padding: '0.875rem 3rem 0.875rem 3rem',
                    border: '1px solid #CBD5E1',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    color: '#1E293B',
                    outline: 'none',
                    opacity: loading ? 0.7 : 1
                  }}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  style={{ 
                    position: 'absolute', 
                    right: '1rem', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  {showPassword ? (
                    <EyeOff style={{ width: '1.25rem', height: '1.25rem', color: '#94A3B8' }} />
                  ) : (
                    <Eye style={{ width: '1.25rem', height: '1.25rem', color: '#94A3B8' }} />
                  )}
                </button>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.5rem' }}>
                Must be at least 8 characters
              </p>
            </div>

            {/* Fair Pay Banner for Tutors */}
            {formData.accountType === 'tutor' && (
              <div style={{ 
                background: 'linear-gradient(to right, #F0FDF4, #F0FDFA)',
                border: '1px solid #BBF7D0',
                borderRadius: '0.75rem',
                padding: '1rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem'
              }}>
                <CheckCircle style={{ width: '1.25rem', height: '1.25rem', color: '#16A34A', flexShrink: 0, marginTop: '0.125rem' }} />
                <div>
                  <p style={{ fontWeight: 600, color: '#15803D', marginBottom: '0.25rem' }}>Fair Pay Guarantee</p>
                  <p style={{ fontSize: '0.875rem', color: '#166534' }}>
                    Keep 85% of your earnings. Set your own rates.
                  </p>
                </div>
              </div>
            )}

            {/* Submit */}
            <button 
              type="submit"
              disabled={loading}
              style={{ 
                width: '100%',
                padding: '0.875rem',
                background: loading ? '#5EEAD4' : '#14B8A6',
                color: 'white',
                fontWeight: 600,
                fontSize: '1rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              {loading && <Loader2 style={{ width: '1.25rem', height: '1.25rem', animation: 'spin 1s linear infinite' }} />}
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            {/* Terms */}
            <p style={{ fontSize: '0.75rem', color: '#64748B', textAlign: 'center', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              By signing up, you agree to our{' '}
              <Link href="/terms" style={{ color: '#14B8A6', textDecoration: 'none' }}>Terms of Service</Link>
              {' '}and{' '}
              <Link href="/privacy" style={{ color: '#14B8A6', textDecoration: 'none' }}>Privacy Policy</Link>
            </p>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
              <span style={{ color: '#94A3B8', fontSize: '0.875rem' }}>or</span>
              <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
            </div>

            {/* Google Signup */}
            <button 
              type="button"
              onClick={handleGoogleSignUp}
              disabled={loading}
              style={{ 
                width: '100%',
                padding: '0.875rem',
                background: 'white',
                color: '#334155',
                fontWeight: 500,
                fontSize: '1rem',
                borderRadius: '0.75rem',
                border: '1px solid #CBD5E1',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                opacity: loading ? 0.7 : 1
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </form>
        </div>

        {/* Login link */}
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748B' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#14B8A6', fontWeight: 600, textDecoration: 'none' }}>
            Log in
          </Link>
        </p>
      </div>

      {/* CSS for spinner animation */}
      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}
