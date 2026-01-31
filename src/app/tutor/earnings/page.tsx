'use client';

import { useState } from 'react';
import { DollarSign, TrendingUp, Download, Calendar, ChevronDown } from 'lucide-react';

const earningsData = {
  thisMonth: {
    total: 1122,
    lessons: 48,
    avgPerLesson: 23.38,
    change: 12
  },
  lastMonth: {
    total: 1001,
    lessons: 43,
    avgPerLesson: 23.28
  }
};

const transactions = [
  { id: 1, studentName: 'James Mitchell', date: 'Jan 30, 2026', amount: 22, duration: 60, status: 'paid' },
  { id: 2, studentName: 'Sophie Lee', date: 'Jan 30, 2026', amount: 11, duration: 30, status: 'paid' },
  { id: 3, studentName: 'Michael Chen', date: 'Jan 29, 2026', amount: 22, duration: 60, status: 'paid' },
  { id: 4, studentName: 'Emily Davis', date: 'Jan 28, 2026', amount: 22, duration: 60, status: 'paid' },
  { id: 5, studentName: 'James Mitchell', date: 'Jan 27, 2026', amount: 22, duration: 60, status: 'paid' },
  { id: 6, studentName: 'Anna Wilson', date: 'Jan 26, 2026', amount: 16.50, duration: 45, status: 'paid' },
  { id: 7, studentName: 'David Kim', date: 'Jan 25, 2026', amount: 22, duration: 60, status: 'paid' },
  { id: 8, studentName: 'Sophie Lee', date: 'Jan 24, 2026', amount: 22, duration: 60, status: 'paid' },
];

const weeklyEarnings = [
  { week: 'This week', lessons: 12, earnings: 264 },
  { week: 'Last week', lessons: 14, earnings: 308 },
  { week: '2 weeks ago', lessons: 11, earnings: 242 },
  { week: '3 weeks ago', lessons: 11, earnings: 242 },
];

export default function TutorEarningsPage() {
  const [period, setPeriod] = useState('month');

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.25rem' }}>
              Earnings
            </h1>
            <p style={{ color: '#64748B' }}>Track your income and payouts</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              background: 'white',
              color: '#475569',
              fontWeight: 500,
              borderRadius: '0.5rem',
              border: '1px solid #E2E8F0',
              cursor: 'pointer'
            }}>
              <Calendar style={{ width: '1rem', height: '1rem' }} />
              January 2026
              <ChevronDown style={{ width: '1rem', height: '1rem' }} />
            </button>
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              background: 'white',
              color: '#475569',
              fontWeight: 500,
              borderRadius: '0.5rem',
              border: '1px solid #E2E8F0',
              cursor: 'pointer'
            }}>
              <Download style={{ width: '1rem', height: '1rem' }} />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ 
                width: '2.75rem', 
                height: '2.75rem', 
                background: '#DCFCE7',
                borderRadius: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <DollarSign style={{ width: '1.5rem', height: '1.5rem', color: '#16A34A' }} />
              </div>
              <span style={{ color: '#64748B', fontSize: '0.9375rem' }}>This month</span>
            </div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.25rem' }}>
              ${earningsData.thisMonth.total.toLocaleString()}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#16A34A', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <TrendingUp style={{ width: '0.875rem', height: '0.875rem' }} />
              +{earningsData.thisMonth.change}% from last month
            </p>
          </div>

          <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ 
                width: '2.75rem', 
                height: '2.75rem', 
                background: '#F0FDFA',
                borderRadius: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Calendar style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <span style={{ color: '#64748B', fontSize: '0.9375rem' }}>Lessons</span>
            </div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.25rem' }}>
              {earningsData.thisMonth.lessons}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
              This month
            </p>
          </div>

          <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ 
                width: '2.75rem', 
                height: '2.75rem', 
                background: '#F0FDFA',
                borderRadius: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingUp style={{ width: '1.5rem', height: '1.5rem', color: '#0F766E' }} />
              </div>
              <span style={{ color: '#64748B', fontSize: '0.9375rem' }}>Avg per lesson</span>
            </div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.25rem' }}>
              ${earningsData.thisMonth.avgPerLesson.toFixed(2)}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
              After platform fee
            </p>
          </div>

          <div style={{ background: 'linear-gradient(135deg, #F0FDF4, #F0FDFA)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #BBF7D0' }}>
            <p style={{ fontWeight: 600, color: '#166534', marginBottom: '0.5rem' }}>You keep</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: '#16A34A', marginBottom: '0.25rem' }}>85%</p>
            <p style={{ fontSize: '0.875rem', color: '#166534' }}>
              Industry-leading rate
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
          
          {/* Transactions */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Recent Transactions</h2>
            </div>
            <div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    <th style={{ padding: '0.875rem 1.5rem', textAlign: 'left', fontSize: '0.8125rem', fontWeight: 500, color: '#64748B' }}>Student</th>
                    <th style={{ padding: '0.875rem 1rem', textAlign: 'left', fontSize: '0.8125rem', fontWeight: 500, color: '#64748B' }}>Date</th>
                    <th style={{ padding: '0.875rem 1rem', textAlign: 'left', fontSize: '0.8125rem', fontWeight: 500, color: '#64748B' }}>Duration</th>
                    <th style={{ padding: '0.875rem 1.5rem', textAlign: 'right', fontSize: '0.8125rem', fontWeight: 500, color: '#64748B' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td style={{ padding: '1rem 1.5rem' }}>
                        <p style={{ fontWeight: 500, color: '#1E293B' }}>{tx.studentName}</p>
                      </td>
                      <td style={{ padding: '1rem', color: '#64748B', fontSize: '0.9375rem' }}>{tx.date}</td>
                      <td style={{ padding: '1rem', color: '#64748B', fontSize: '0.9375rem' }}>{tx.duration} min</td>
                      <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                        <span style={{ fontWeight: 600, color: '#16A34A' }}>+${tx.amount.toFixed(2)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Weekly Summary */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1E293B' }}>Weekly Summary</h2>
            </div>
            <div>
              {weeklyEarnings.map((week, index) => (
                <div 
                  key={week.week}
                  style={{ 
                    padding: '1rem 1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: index < weeklyEarnings.length - 1 ? '1px solid #F1F5F9' : 'none'
                  }}
                >
                  <div>
                    <p style={{ fontWeight: 500, color: '#1E293B', marginBottom: '0.125rem' }}>{week.week}</p>
                    <p style={{ fontSize: '0.8125rem', color: '#64748B' }}>{week.lessons} lessons</p>
                  </div>
                  <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#16A34A' }}>${week.earnings}</p>
                </div>
              ))}
            </div>
            <div style={{ padding: '1rem 1.5rem', background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 500, color: '#475569' }}>Monthly total</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>${earningsData.thisMonth.total}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Payout Info */}
        <div style={{ 
          marginTop: '2rem',
          background: 'linear-gradient(135deg, #14B8A6, #0F766E)',
          borderRadius: '1rem',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ color: 'white' }}>
            <p style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem' }}>Next payout: February 7, 2026</p>
            <p style={{ opacity: 0.9 }}>Estimated amount: $264 (this week's earnings)</p>
          </div>
          <button style={{
            padding: '0.75rem 1.5rem',
            background: 'white',
            color: '#0F766E',
            fontWeight: 600,
            borderRadius: '0.5rem',
            border: 'none',
            cursor: 'pointer'
          }}>
            Payout Settings
          </button>
        </div>

      </div>
    </main>
  );
}
