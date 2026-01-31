'use client';

import { useState } from 'react';
import { User, Bell, CreditCard, Shield, Globe, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'payment', label: 'Payment Methods', icon: CreditCard },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ];

  return (
    <main style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B', marginBottom: '2rem' }}>
          Settings
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
          
          {/* Sidebar */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '0.5rem', height: 'fit-content' }}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.875rem 1rem',
                    background: activeTab === tab.id ? '#F0FDFA' : 'transparent',
                    color: activeTab === tab.id ? '#0F766E' : '#475569',
                    fontWeight: activeTab === tab.id ? 600 : 400,
                    borderRadius: '0.75rem',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <Icon style={{ width: '1.25rem', height: '1.25rem' }} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', padding: '2rem' }}>
            
            {activeTab === 'profile' && (
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Profile Settings
                </h2>

                <div style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                      alt="Profile"
                      style={{ width: '5rem', height: '5rem', borderRadius: '1rem', objectFit: 'cover' }}
                    />
                    <div>
                      <button style={{
                        padding: '0.625rem 1rem',
                        background: '#14B8A6',
                        color: 'white',
                        fontWeight: 500,
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer',
                        marginRight: '0.75rem'
                      }}>
                        Upload Photo
                      </button>
                      <button style={{
                        padding: '0.625rem 1rem',
                        background: 'white',
                        color: '#64748B',
                        fontWeight: 500,
                        borderRadius: '0.5rem',
                        border: '1px solid #E2E8F0',
                        cursor: 'pointer'
                      }}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                      First name
                    </label>
                    <input 
                      type="text"
                      defaultValue="Alex"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.75rem',
                        border: '1px solid #E2E8F0',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                      Last name
                    </label>
                    <input 
                      type="text"
                      defaultValue="Johnson"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.75rem',
                        border: '1px solid #E2E8F0',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                    Email
                  </label>
                  <input 
                    type="email"
                    defaultValue="alex.johnson@email.com"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                    Timezone
                  </label>
                  <select 
                    defaultValue="America/New_York"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      fontSize: '1rem',
                      background: 'white'
                    }}
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="Europe/London">London (GMT)</option>
                    <option value="Europe/Paris">Paris (CET)</option>
                  </select>
                </div>

                <button style={{
                  padding: '0.875rem 2rem',
                  background: '#14B8A6',
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  Save Changes
                </button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Notification Preferences
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { label: 'Lesson reminders', description: 'Get reminded before your scheduled lessons', checked: true },
                    { label: 'New messages', description: 'Notify me when I receive a new message', checked: true },
                    { label: 'Booking confirmations', description: 'Receive confirmation when lessons are booked', checked: true },
                    { label: 'Promotional emails', description: 'Receive updates about new features and offers', checked: false },
                    { label: 'Weekly progress summary', description: 'Get a weekly email with your learning stats', checked: true },
                  ].map((item, index) => (
                    <div 
                      key={index}
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        padding: '1rem',
                        background: '#F8FAFC',
                        borderRadius: '0.75rem'
                      }}
                    >
                      <div>
                        <p style={{ fontWeight: 500, color: '#1E293B', marginBottom: '0.25rem' }}>{item.label}</p>
                        <p style={{ fontSize: '0.875rem', color: '#64748B' }}>{item.description}</p>
                      </div>
                      <label style={{ position: 'relative', display: 'inline-block', width: '48px', height: '28px' }}>
                        <input 
                          type="checkbox" 
                          defaultChecked={item.checked}
                          style={{ opacity: 0, width: 0, height: 0 }}
                        />
                        <span style={{
                          position: 'absolute',
                          cursor: 'pointer',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: item.checked ? '#14B8A6' : '#CBD5E1',
                          borderRadius: '14px',
                          transition: '0.3s'
                        }}>
                          <span style={{
                            position: 'absolute',
                            content: '',
                            height: '20px',
                            width: '20px',
                            left: item.checked ? '24px' : '4px',
                            bottom: '4px',
                            background: 'white',
                            borderRadius: '50%',
                            transition: '0.3s'
                          }} />
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Payment Methods
                </h2>

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '1.25rem',
                  background: '#F8FAFC',
                  borderRadius: '0.75rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      width: '3rem', 
                      height: '2rem', 
                      background: '#1E3A8A',
                      borderRadius: '0.375rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}>
                      VISA
                    </div>
                    <div>
                      <p style={{ fontWeight: 500, color: '#1E293B' }}>•••• •••• •••• 4242</p>
                      <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Expires 12/27</p>
                    </div>
                  </div>
                  <span style={{ 
                    padding: '0.25rem 0.75rem',
                    background: '#DCFCE7',
                    color: '#166534',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    borderRadius: '1rem'
                  }}>
                    Default
                  </span>
                </div>

                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1rem',
                  background: 'white',
                  color: '#14B8A6',
                  fontWeight: 500,
                  borderRadius: '0.75rem',
                  border: '1px dashed #14B8A6',
                  cursor: 'pointer',
                  width: '100%',
                  justifyContent: 'center'
                }}>
                  + Add Payment Method
                </button>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Privacy & Security
                </h2>

                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontWeight: 600, color: '#1E293B', marginBottom: '1rem' }}>Password</h3>
                  <button style={{
                    padding: '0.75rem 1.25rem',
                    background: 'white',
                    color: '#475569',
                    fontWeight: 500,
                    borderRadius: '0.5rem',
                    border: '1px solid #E2E8F0',
                    cursor: 'pointer'
                  }}>
                    Change Password
                  </button>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontWeight: 600, color: '#1E293B', marginBottom: '1rem' }}>Two-Factor Authentication</h3>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '1rem',
                    background: '#F8FAFC',
                    borderRadius: '0.75rem'
                  }}>
                    <div>
                      <p style={{ fontWeight: 500, color: '#1E293B', marginBottom: '0.25rem' }}>Enable 2FA</p>
                      <p style={{ fontSize: '0.875rem', color: '#64748B' }}>Add an extra layer of security to your account</p>
                    </div>
                    <button style={{
                      padding: '0.5rem 1rem',
                      background: '#14B8A6',
                      color: 'white',
                      fontWeight: 500,
                      borderRadius: '0.5rem',
                      border: 'none',
                      cursor: 'pointer'
                    }}>
                      Enable
                    </button>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontWeight: 600, color: '#DC2626', marginBottom: '1rem' }}>Danger Zone</h3>
                  <button style={{
                    padding: '0.75rem 1.25rem',
                    background: '#FEF2F2',
                    color: '#DC2626',
                    fontWeight: 500,
                    borderRadius: '0.5rem',
                    border: '1px solid #FECACA',
                    cursor: 'pointer'
                  }}>
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1.5rem' }}>
                  Preferences
                </h2>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                    Language
                  </label>
                  <select 
                    defaultValue="en"
                    style={{
                      width: '100%',
                      maxWidth: '300px',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      fontSize: '1rem',
                      background: 'white'
                    }}
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#1E293B' }}>
                    Currency
                  </label>
                  <select 
                    defaultValue="usd"
                    style={{
                      width: '100%',
                      maxWidth: '300px',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      fontSize: '1rem',
                      background: 'white'
                    }}
                  >
                    <option value="usd">USD ($)</option>
                    <option value="eur">EUR (€)</option>
                    <option value="gbp">GBP (£)</option>
                  </select>
                </div>

                <button style={{
                  padding: '0.875rem 2rem',
                  background: '#14B8A6',
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  Save Preferences
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}
