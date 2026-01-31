import { CheckCircle, DollarSign, Calendar, Users, Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function BecomeTutor() {
  return (
    <main>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(to bottom, #F0FDFA, #FFFFFF)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center', maxWidth: '64rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <div style={{ textAlign: 'center' }}>
              <span style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                background: '#DCFCE7',
                color: '#15803D',
                fontSize: '0.875rem',
                fontWeight: 500,
                borderRadius: '2rem',
                marginBottom: '1.5rem'
              }}>
                <CheckCircle style={{ width: '1rem', height: '1rem' }} />
                Keep 85% of your earnings
              </span>

              <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                Teach languages. Get paid fairly.
              </h1>
              <p style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '2rem', lineHeight: 1.6, maxWidth: '36rem', marginLeft: 'auto', marginRight: 'auto' }}>
                Join FairLingua and keep more of what you earn. Set your own rates, 
                teach on your schedule, and connect with students from around the world.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                <Link
                  href="/signup"
                  style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '1rem 2rem',
                    background: '#14B8A6',
                    color: 'white',
                    fontWeight: 600,
                    borderRadius: '0.75rem',
                    textDecoration: 'none'
                  }}
                >
                  Start Teaching
                  <ArrowRight style={{ width: '1.25rem', height: '1.25rem' }} />
                </Link>
                <Link
                  href="/how-it-works"
                  style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '1rem 2rem',
                    background: 'white',
                    color: '#0F766E',
                    fontWeight: 600,
                    borderRadius: '0.75rem',
                    border: '2px solid #14B8A6',
                    textDecoration: 'none'
                  }}
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              See the difference
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#475569' }}>
              Compare what tutors earn on different platforms
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '1.5rem', 
            maxWidth: '56rem', 
            marginLeft: 'auto', 
            marginRight: 'auto' 
          }}>
            {/* Other Platforms */}
            <div style={{ 
              background: '#F8FAFC', 
              borderRadius: '1rem', 
              padding: '2rem',
              border: '1px solid #E2E8F0'
            }}>
              <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '0.5rem' }}>Other platforms</p>
              <p style={{ fontSize: '2.5rem', fontWeight: 700, color: '#EF4444', marginBottom: '1rem' }}>60-75%</p>
              <p style={{ color: '#475569', marginBottom: '1.5rem' }}>Typical tutor take-home</p>
              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1.5rem' }}>
                <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '0.75rem' }}>On a $30/hour lesson:</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1E293B' }}>$18-22 <span style={{ fontSize: '1rem', fontWeight: 400, color: '#64748B' }}>to tutor</span></p>
              </div>
            </div>

            {/* FairLingua */}
            <div style={{ 
              background: 'linear-gradient(to bottom right, #F0FDFA, #DCFCE7)', 
              borderRadius: '1rem', 
              padding: '2rem',
              border: '2px solid #14B8A6',
              position: 'relative'
            }}>
              <span style={{ 
                position: 'absolute',
                top: '-0.75rem',
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '0.25rem 1rem',
                background: '#14B8A6',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: '1rem'
              }}>
                FAIRLINGUA
              </span>
              <p style={{ fontSize: '0.875rem', color: '#0F766E', marginBottom: '0.5rem' }}>Our tutors keep</p>
              <p style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0F766E', marginBottom: '1rem' }}>85%</p>
              <p style={{ color: '#166534', marginBottom: '1.5rem' }}>Industry-leading rates</p>
              <div style={{ borderTop: '1px solid #A7F3D0', paddingTop: '1.5rem' }}>
                <p style={{ fontSize: '0.875rem', color: '#0F766E', marginBottom: '0.75rem' }}>On a $30/hour lesson:</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0F766E' }}>$25.50 <span style={{ fontSize: '1rem', fontWeight: 400 }}>to tutor</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#F8FAFC' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              Why tutors choose FairLingua
            </h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem', 
            maxWidth: '64rem', 
            marginLeft: 'auto', 
            marginRight: 'auto' 
          }}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ 
                width: '3rem', 
                height: '3rem', 
                background: '#CCFBF1', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <DollarSign style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Set your own rates</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                You decide what your time is worth. No platform-imposed limits, no race to the bottom.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ 
                width: '3rem', 
                height: '3rem', 
                background: '#CCFBF1', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Calendar style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Flexible schedule</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Teach when it works for you. Set your availability and let students book around your life.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ 
                width: '3rem', 
                height: '3rem', 
                background: '#CCFBF1', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Users style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Global students</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Connect with motivated learners from around the world who are ready to invest in their education.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ 
                width: '3rem', 
                height: '3rem', 
                background: '#CCFBF1', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Award style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Teaching tools</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                HD video, shared whiteboard, file sharing, and vocabulary tracking - everything you need built in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Get Started */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              Start teaching in 3 steps
            </h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem', 
            maxWidth: '56rem', 
            marginLeft: 'auto', 
            marginRight: 'auto' 
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                border: '2px solid #14B8A6',
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#0F766E',
                marginLeft: 'auto',
                marginRight: 'auto',
                marginBottom: '1.25rem'
              }}>
                1
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Create your profile</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Tell students about yourself, your teaching style, and the languages you teach.
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                border: '2px solid #14B8A6',
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#0F766E',
                marginLeft: 'auto',
                marginRight: 'auto',
                marginBottom: '1.25rem'
              }}>
                2
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Set your availability</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Choose when you're available to teach. Update anytime as your schedule changes.
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#F0FDFA', 
                border: '2px solid #14B8A6',
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#0F766E',
                marginLeft: 'auto',
                marginRight: 'auto',
                marginBottom: '1.25rem'
              }}>
                3
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Start earning</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Once approved, students can find and book lessons with you. Get paid weekly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#14B8A6' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '40rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>
              Ready to join our community?
            </h2>
            <p style={{ color: '#CCFBF1', fontSize: '1.125rem', marginBottom: '2rem' }}>
              Apply today and start teaching within a week.
            </p>
            <Link
              href="/signup"
              style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                background: 'white',
                color: '#0F766E',
                fontWeight: 600,
                borderRadius: '0.75rem',
                textDecoration: 'none'
              }}
            >
              Apply Now
              <ArrowRight style={{ width: '1.25rem', height: '1.25rem' }} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
