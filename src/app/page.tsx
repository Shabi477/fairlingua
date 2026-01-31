import { CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(to bottom, #F0FDFA, #FFFFFF)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '1.5rem', lineHeight: 1.2 }}>
              Learn a language with tutors who are{' '}
              <span style={{ color: '#14B8A6' }}>paid fairly</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '2rem', lineHeight: 1.6 }}>
              Connect with expert language tutors from around the world. 
              Great lessons, ethical prices, fair pay for teachers.
            </p>

            {/* Quick Search */}
            <div style={{ 
              background: 'white', 
              borderRadius: '1rem', 
              padding: '0.5rem',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              maxWidth: '32rem',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              <select style={{ 
                flex: 1, 
                padding: '0.875rem 1rem', 
                border: 'none', 
                borderRadius: '0.75rem', 
                background: '#F8FAFC', 
                color: '#1E293B',
                fontWeight: 500,
                fontSize: '1rem'
              }}>
                <option>I want to learn...</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Japanese</option>
                <option>Mandarin</option>
                <option>Italian</option>
                <option>Portuguese</option>
                <option>Korean</option>
                <option>Arabic</option>
              </select>
              <button style={{ 
                padding: '0.875rem 2rem', 
                background: '#14B8A6', 
                color: 'white', 
                fontWeight: 600, 
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem'
              }}>
                Find Tutors
              </button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', fontSize: '0.875rem', color: '#475569' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle style={{ width: '1.25rem', height: '1.25rem', color: '#22C55E' }} />
              <span>Tutors keep 85% of earnings</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle style={{ width: '1.25rem', height: '1.25rem', color: '#22C55E' }} />
              <span>1,000+ verified tutors</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle style={{ width: '1.25rem', height: '1.25rem', color: '#22C55E' }} />
              <span>50+ languages</span>
            </div>
          </div>
        </div>
      </section>

      {/* Fair Pay Explainer */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ 
            background: 'linear-gradient(to right, #F0FDF4, #F0FDFA)', 
            border: '1px solid #BBF7D0',
            borderRadius: '1rem', 
            padding: '3rem',
            maxWidth: '56rem',
            marginLeft: 'auto',
            marginRight: 'auto',
            textAlign: 'center'
          }}>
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
              Fair Pay Guarantee
            </span>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem', lineHeight: 1.3 }}>
              Other platforms take up to 40%.
              <br />
              <span style={{ color: '#14B8A6' }}>We take just 15%.</span>
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#475569', maxWidth: '40rem', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
              That means tutors earn more, charge fairer rates, and invest more in your success. 
              We believe great teachers deserve fair compensation, regardless of where they live.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#F8FAFC' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              How it works
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#475569' }}>
              Getting started is simple
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem', 
            maxWidth: '64rem', 
            marginLeft: 'auto', 
            marginRight: 'auto' 
          }}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#CCFBF1', 
                color: '#0F766E', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '1.5rem', 
                fontWeight: 700, 
                marginLeft: 'auto', 
                marginRight: 'auto', 
                marginBottom: '1.5rem' 
              }}>
                1
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Choose your tutor</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Browse tutors by language, price, availability, and teaching style. Read reviews from other students.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#CCFBF1', 
                color: '#0F766E', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '1.5rem', 
                fontWeight: 700, 
                marginLeft: 'auto', 
                marginRight: 'auto', 
                marginBottom: '1.5rem' 
              }}>
                2
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Book a lesson</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Pick a time that works for you. Start with a trial lesson to make sure it's a good fit.
              </p>
            </div>

            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ 
                width: '3.5rem', 
                height: '3.5rem', 
                background: '#CCFBF1', 
                color: '#0F766E', 
                borderRadius: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '1.5rem', 
                fontWeight: 700, 
                marginLeft: 'auto', 
                marginRight: 'auto', 
                marginBottom: '1.5rem' 
              }}>
                3
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>Start learning</h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Meet in our HD video classroom. Your tutor will help you start speaking from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Preview */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              Popular languages
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#475569' }}>
              Learn any language with native and fluent speakers
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
            {['Spanish', 'French', 'German', 'Japanese', 'Mandarin', 'Italian', 'Portuguese', 'Korean', 'Arabic', 'Russian'].map((lang) => (
              <a
                key={lang}
                href={`/find-tutors?language=${lang.toLowerCase()}`}
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  background: 'white', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '0.75rem', 
                  color: '#334155', 
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
              >
                {lang}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#14B8A6' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '40rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>
              Ready to start learning?
            </h2>
            <p style={{ color: '#CCFBF1', fontSize: '1.125rem', marginBottom: '2.5rem' }}>
              Join thousands of students learning with fairly-paid tutors.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
              <a
                href="/find-tutors"
                style={{ 
                  padding: '1rem 2rem', 
                  background: 'white', 
                  color: '#0F766E', 
                  fontWeight: 600, 
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}
              >
                Find a Tutor
              </a>
              <a
                href="/become-tutor"
                style={{ 
                  padding: '1rem 2rem', 
                  background: '#0F766E', 
                  color: 'white', 
                  fontWeight: 600, 
                  borderRadius: '0.75rem',
                  border: '2px solid #2DD4BF',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}
              >
                Become a Tutor
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
