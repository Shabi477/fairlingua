import { CheckCircle, Heart, Globe, DollarSign, Users, Award } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(to bottom, #F0FDFA, #FFFFFF)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem', lineHeight: 1.2 }}>
              We believe in fair pay for tutors
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.6 }}>
              FairLingua is a language learning platform built on the principle that educators 
              deserve to earn a fair income from their expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <span style={{ 
                display: 'inline-block',
                padding: '0.5rem 1rem',
                background: '#F0FDFA',
                color: '#0F766E',
                fontSize: '0.875rem',
                fontWeight: 600,
                borderRadius: '2rem',
                marginBottom: '1rem'
              }}>
                Our Mission
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem' }}>
                Making language education fair and accessible
              </h2>
              <p style={{ color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                We started FairLingua because we noticed something wrong with online tutoring platforms. 
                Most of them take 25-40% of what tutors earn. For tutors in developing countries who 
                already charge lower rates, this cut makes it nearly impossible to earn a sustainable living.
              </p>
              <p style={{ color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                We believe that when tutors are paid fairly, everyone benefits. Tutors can focus on 
                teaching rather than worrying about income. They can invest in better equipment and 
                resources. And students get better, more engaged instruction.
              </p>
              <p style={{ color: '#475569', lineHeight: 1.7 }}>
                That's why <strong style={{ color: '#0F766E' }}>tutors on FairLingua keep 85% of their earnings</strong> — 
                significantly more than any other platform.
              </p>
            </div>
            <div style={{ 
              background: 'linear-gradient(135deg, #14B8A6, #0F766E)', 
              borderRadius: '1.5rem', 
              padding: '3rem',
              color: 'white'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>
                Why 85%?
              </h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.25rem' }}>85%</p>
                <p style={{ opacity: 0.9 }}>goes directly to tutors</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>15%</p>
                <p style={{ opacity: 0.9 }}>covers platform costs</p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <CheckCircle style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} />
                  <span>Payment processing</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <CheckCircle style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} />
                  <span>Video classroom infrastructure</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <CheckCircle style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} />
                  <span>Platform development</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} />
                  <span>Customer support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#F8FAFC' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              Our values
            </h2>
            <p style={{ color: '#64748B', fontSize: '1.125rem' }}>
              What guides everything we do
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E2E8F0' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <DollarSign style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Fair compensation
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6 }}>
                Tutors deserve to earn a living wage from their expertise. Our 85% payout is the highest in the industry.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E2E8F0' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Globe style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Global accessibility
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6 }}>
                Language learning should be accessible to everyone, regardless of location or background.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E2E8F0' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Award style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Quality education
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6 }}>
                We verify all tutors and provide tools that help them deliver effective, engaging lessons.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E2E8F0' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Heart style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Community first
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6 }}>
                We're building a supportive community where tutors and students can grow together.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E2E8F0' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Users style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Transparency
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6 }}>
                No hidden fees, no surprises. What you see is what you pay, and tutors know exactly what they'll earn.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E2E8F0' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <CheckCircle style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Simplicity
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6 }}>
                Finding a tutor and booking lessons should be easy. We keep things simple so you can focus on learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div>
              <p style={{ fontSize: '3rem', fontWeight: 700, color: '#14B8A6', marginBottom: '0.5rem' }}>1,000+</p>
              <p style={{ color: '#64748B', fontSize: '1.125rem' }}>Verified tutors</p>
            </div>
            <div>
              <p style={{ fontSize: '3rem', fontWeight: 700, color: '#14B8A6', marginBottom: '0.5rem' }}>50+</p>
              <p style={{ color: '#64748B', fontSize: '1.125rem' }}>Languages taught</p>
            </div>
            <div>
              <p style={{ fontSize: '3rem', fontWeight: 700, color: '#14B8A6', marginBottom: '0.5rem' }}>85%</p>
              <p style={{ color: '#64748B', fontSize: '1.125rem' }}>Tutor earnings</p>
            </div>
            <div>
              <p style={{ fontSize: '3rem', fontWeight: 700, color: '#14B8A6', marginBottom: '0.5rem' }}>50K+</p>
              <p style={{ color: '#64748B', fontSize: '1.125rem' }}>Lessons completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#14B8A6' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '40rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>
              Join our fair learning community
            </h2>
            <p style={{ color: '#CCFBF1', fontSize: '1.125rem', marginBottom: '2rem' }}>
              Whether you're looking to learn a new language or share your expertise as a tutor, 
              we'd love to have you.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href="/find-tutors"
                style={{
                  padding: '1rem 2rem',
                  background: 'white',
                  color: '#0F766E',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  textDecoration: 'none'
                }}
              >
                Start Learning
              </Link>
              <Link
                href="/become-tutor"
                style={{
                  padding: '1rem 2rem',
                  background: 'transparent',
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                Become a Tutor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
