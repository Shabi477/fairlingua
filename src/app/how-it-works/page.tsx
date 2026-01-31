import { CheckCircle, Search, Calendar, Video, MessageCircle, CreditCard, Star } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorks() {
  return (
    <main>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(to bottom, #F0FDFA, #FFFFFF)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem', lineHeight: 1.2 }}>
              How FairLingua Works
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.6 }}>
              Learning a new language should be simple, affordable, and fair for everyone involved. 
              Here's how we make it happen.
            </p>
          </div>
        </div>
      </section>

      {/* For Students */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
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
              For Students
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B' }}>
              Start learning in minutes
            </h2>
          </div>

          <div style={{ maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto' }}>
            {/* Step 1 */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                background: '#CCFBF1', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Search style={{ width: '1.75rem', height: '1.75rem', color: '#0F766E' }} />
              </div>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.5rem' }}>
                  1. Find your perfect tutor
                </h3>
                <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                  Browse our community of verified tutors. Filter by language, price, availability, and teaching style. 
                  Watch introduction videos and read reviews from other students.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    50+ languages
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    1,000+ tutors
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    All verified
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                background: '#CCFBF1', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Calendar style={{ width: '1.75rem', height: '1.75rem', color: '#0F766E' }} />
              </div>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.5rem' }}>
                  2. Book a lesson
                </h3>
                <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                  Check your tutor's availability and book a time that works for you. Start with a discounted trial lesson 
                  to make sure it's a good fit before committing.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    Discounted trial lessons
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    Flexible rescheduling
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                background: '#CCFBF1', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <CreditCard style={{ width: '1.75rem', height: '1.75rem', color: '#0F766E' }} />
              </div>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.5rem' }}>
                  3. Pay securely
                </h3>
                <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                  Pay with card or PayPal. Your payment is held securely until after your lesson is completed. 
                  No hidden fees - what you see is what you pay.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    Secure payments
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    No hidden fees
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                background: '#CCFBF1', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Video style={{ width: '1.75rem', height: '1.75rem', color: '#0F766E' }} />
              </div>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.5rem' }}>
                  4. Learn in our video classroom
                </h3>
                <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                  Join your lesson with one click. Our purpose-built classroom includes HD video, screen sharing, 
                  a collaborative whiteboard, and vocabulary tracking.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    HD video
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    Whiteboard
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
                    <CheckCircle style={{ width: '1rem', height: '1rem', color: '#22C55E' }} />
                    Vocab tracking
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                background: '#CCFBF1', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Star style={{ width: '1.75rem', height: '1.75rem', color: '#0F766E' }} />
              </div>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.5rem' }}>
                  5. Review and continue
                </h3>
                <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                  After your lesson, leave a review to help other students. Book your next lesson and keep making progress 
                  toward your language goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fair Pay Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: '#F8FAFC' }}>
        <div className="container-custom">
          <div style={{ 
            background: 'linear-gradient(to right, #F0FDF4, #F0FDFA)', 
            border: '1px solid #BBF7D0',
            borderRadius: '1rem', 
            padding: '3rem',
            maxWidth: '56rem',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                background: '#DCFCE7', 
                borderRadius: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <CheckCircle style={{ width: '2rem', height: '2rem', color: '#16A34A' }} />
              </div>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1E293B', marginBottom: '1rem' }}>
                  Our Fair Pay Guarantee
                </h2>
                <p style={{ color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  Most tutoring platforms take 25-40% of what tutors earn. We think that's unfair, especially for tutors 
                  in developing countries who often have no choice but to accept low rates.
                </p>
                <p style={{ color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  At FairLingua, <strong style={{ color: '#0F766E' }}>tutors keep 85% of their earnings</strong>. This means they can charge fair rates, 
                  invest in their teaching tools, and build sustainable careers.
                </p>
                <p style={{ color: '#475569', lineHeight: 1.7 }}>
                  When tutors thrive, students get better lessons. Everyone wins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.75rem' }}>
              Frequently asked questions
            </h2>
          </div>

          <div style={{ maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                How much do lessons cost?
              </h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Tutors set their own rates, typically ranging from $10-50 per hour depending on the language, 
                experience, and location. Trial lessons are usually discounted 30-50%.
              </p>
            </div>

            <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Can I cancel or reschedule a lesson?
              </h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Yes! You can reschedule or cancel for free up to 12 hours before your lesson. 
                Cancellations within 12 hours may be subject to a fee at the tutor's discretion.
              </p>
            </div>

            <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                What if I'm not happy with a lesson?
              </h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                If you're unsatisfied with your trial lesson, contact us within 24 hours and we'll help you 
                find a better match or provide a full refund.
              </p>
            </div>

            <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                Do I need to install any software?
              </h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                No! Our video classroom runs entirely in your browser. Just click "Join Lesson" when it's time, 
                and you're connected. Works on desktop, tablet, and mobile.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B', marginBottom: '0.75rem' }}>
                How do tutors get paid?
              </h3>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Tutors receive payments weekly via PayPal or bank transfer. They keep 85% of their lesson fees - 
                the highest rate in the industry.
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
              Ready to start your language journey?
            </h2>
            <p style={{ color: '#CCFBF1', fontSize: '1.125rem', marginBottom: '2rem' }}>
              Find a tutor and book your first lesson today.
            </p>
            <Link
              href="/find-tutors"
              style={{ 
                display: 'inline-block',
                padding: '1rem 2rem',
                background: 'white',
                color: '#0F766E',
                fontWeight: 600,
                borderRadius: '0.75rem',
                textDecoration: 'none'
              }}
            >
              Find a Tutor
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
