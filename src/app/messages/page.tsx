'use client';

import { Search, Send, Check, CheckCheck } from 'lucide-react';
import { useState } from 'react';

const conversations = [
  {
    id: 1,
    name: 'María García',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    lastMessage: 'Great! See you at 3pm for our lesson.',
    time: '10:30 AM',
    unread: 0,
    online: true
  },
  {
    id: 2,
    name: 'Yuki Tanaka',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    lastMessage: 'Here are the vocabulary notes from today.',
    time: 'Yesterday',
    unread: 2,
    online: false
  },
  {
    id: 3,
    name: 'Pierre Dubois',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    lastMessage: 'Should we reschedule to Thursday?',
    time: 'Yesterday',
    unread: 0,
    online: true
  },
  {
    id: 4,
    name: 'Anna Müller',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    lastMessage: 'Thanks for the great lesson!',
    time: 'Jan 28',
    unread: 0,
    online: false
  },
];

const messages = [
  {
    id: 1,
    sender: 'them',
    text: 'Hi! I saw you want to learn Spanish. I would love to help you!',
    time: '9:00 AM',
    read: true
  },
  {
    id: 2,
    sender: 'me',
    text: 'Hi María! Yes, I want to improve my conversational Spanish for an upcoming trip.',
    time: '9:05 AM',
    read: true
  },
  {
    id: 3,
    sender: 'them',
    text: 'That sounds great! We can focus on practical travel phrases and conversations. Would you like to book a trial lesson?',
    time: '9:10 AM',
    read: true
  },
  {
    id: 4,
    sender: 'me',
    text: 'Yes! Do you have any availability this week?',
    time: '9:15 AM',
    read: true
  },
  {
    id: 5,
    sender: 'them',
    text: 'I have slots available today at 3pm and tomorrow at 10am. Which works better for you?',
    time: '9:20 AM',
    read: true
  },
  {
    id: 6,
    sender: 'me',
    text: 'Today at 3pm works perfectly!',
    time: '10:25 AM',
    read: true
  },
  {
    id: 7,
    sender: 'them',
    text: 'Great! See you at 3pm for our lesson.',
    time: '10:30 AM',
    read: true
  },
];

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');

  return (
    <main style={{ background: '#F8FAFC', minHeight: 'calc(100vh - 200px)' }}>
      <div className="container-custom" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '320px 1fr', 
          gap: '1.5rem',
          height: 'calc(100vh - 240px)',
          minHeight: '500px'
        }}>
          
          {/* Conversations List */}
          <div style={{ 
            background: 'white', 
            borderRadius: '1rem', 
            border: '1px solid #E2E8F0',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #E2E8F0' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1E293B', marginBottom: '1rem' }}>
                Messages
              </h1>
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.625rem 0.875rem',
                background: '#F8FAFC',
                borderRadius: '0.75rem',
                border: '1px solid #E2E8F0'
              }}>
                <Search style={{ width: '1rem', height: '1rem', color: '#94A3B8' }} />
                <input 
                  type="text"
                  placeholder="Search messages..."
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontSize: '0.875rem',
                    color: '#1E293B'
                  }}
                />
              </div>
            </div>
            
            <div style={{ flex: 1, overflow: 'auto' }}>
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  style={{
                    padding: '1rem',
                    display: 'flex',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    background: selectedConversation.id === conv.id ? '#F0FDFA' : 'transparent',
                    borderBottom: '1px solid #F1F5F9'
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <img 
                      src={conv.photo}
                      alt={conv.name}
                      style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', objectFit: 'cover' }}
                    />
                    {conv.online && (
                      <div style={{
                        position: 'absolute',
                        bottom: '2px',
                        right: '2px',
                        width: '10px',
                        height: '10px',
                        background: '#22C55E',
                        borderRadius: '50%',
                        border: '2px solid white'
                      }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <p style={{ fontWeight: conv.unread > 0 ? 600 : 500, color: '#1E293B' }}>{conv.name}</p>
                      <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{conv.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <p style={{ 
                        fontSize: '0.875rem', 
                        color: conv.unread > 0 ? '#1E293B' : '#64748B',
                        fontWeight: conv.unread > 0 ? 500 : 400,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        flex: 1
                      }}>
                        {conv.lastMessage}
                      </p>
                      {conv.unread > 0 && (
                        <span style={{
                          background: '#14B8A6',
                          color: 'white',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          padding: '0.125rem 0.5rem',
                          borderRadius: '1rem',
                          minWidth: '1.25rem',
                          textAlign: 'center'
                        }}>
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div style={{ 
            background: 'white', 
            borderRadius: '1rem', 
            border: '1px solid #E2E8F0',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}>
            {/* Chat Header */}
            <div style={{ 
              padding: '1rem 1.5rem', 
              borderBottom: '1px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{ position: 'relative' }}>
                <img 
                  src={selectedConversation.photo}
                  alt={selectedConversation.name}
                  style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', objectFit: 'cover' }}
                />
                {selectedConversation.online && (
                  <div style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '2px',
                    width: '10px',
                    height: '10px',
                    background: '#22C55E',
                    borderRadius: '50%',
                    border: '2px solid white'
                  }} />
                )}
              </div>
              <div>
                <p style={{ fontWeight: 600, color: '#1E293B' }}>{selectedConversation.name}</p>
                <p style={{ fontSize: '0.8125rem', color: selectedConversation.online ? '#22C55E' : '#94A3B8' }}>
                  {selectedConversation.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      display: 'flex',
                      justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start'
                    }}
                  >
                    <div style={{
                      maxWidth: '70%',
                      padding: '0.875rem 1rem',
                      borderRadius: '1rem',
                      background: msg.sender === 'me' ? '#14B8A6' : '#F1F5F9',
                      color: msg.sender === 'me' ? 'white' : '#1E293B',
                      borderBottomRightRadius: msg.sender === 'me' ? '0.25rem' : '1rem',
                      borderBottomLeftRadius: msg.sender === 'me' ? '1rem' : '0.25rem'
                    }}>
                      <p style={{ lineHeight: 1.5, marginBottom: '0.25rem' }}>{msg.text}</p>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'flex-end',
                        gap: '0.25rem',
                        opacity: 0.7,
                        fontSize: '0.75rem'
                      }}>
                        <span>{msg.time}</span>
                        {msg.sender === 'me' && (
                          msg.read 
                            ? <CheckCheck style={{ width: '0.875rem', height: '0.875rem' }} />
                            : <Check style={{ width: '0.875rem', height: '0.875rem' }} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <div style={{ 
              padding: '1rem 1.5rem', 
              borderTop: '1px solid #E2E8F0',
              display: 'flex',
              gap: '0.75rem'
            }}>
              <input 
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  padding: '0.875rem 1rem',
                  borderRadius: '0.75rem',
                  border: '1px solid #E2E8F0',
                  outline: 'none',
                  fontSize: '0.9375rem'
                }}
              />
              <button style={{
                padding: '0.875rem 1.25rem',
                background: '#14B8A6',
                color: 'white',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Send style={{ width: '1.25rem', height: '1.25rem' }} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
