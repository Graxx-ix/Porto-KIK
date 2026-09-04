import React, { useState } from 'react';
import { CONTACT_DATA } from '../data/portfolioData';
import { Mail, MessageSquare, Github, UserCheck, Copy, Check, ExternalLink, Phone, Globe } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const getContactIcon = (iconName: string) => {
    switch (iconName) {
      case 'Phone':
        return <Phone size={22} />;
      case 'Mail':
        return <Mail size={22} />;
      case 'Globe':
        return <Globe size={22} />;
      case 'MessageSquare':
        return <MessageSquare size={22} />;
      case 'Github':
        return <Github size={22} />;
      case 'UserCheck':
        return <UserCheck size={22} />;
      default:
        return <Mail size={22} />;
    }
  };

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Get in <span>Touch</span>
        </h2>

        {/* Heading & Subtext */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            color: '#ffffff',
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }}>
            Let's build something together!
          </h3>
          <p style={{
            fontSize: '1rem',
            color: 'var(--text-muted)',
            lineHeight: 1.7
          }}>
            Whether you need a web app, expert Lua script, or custom environment for your Roblox game, I'm ready to bring your vision to life.
          </p>
        </div>

        {/* 4 Contact Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem'
        }}>
          {CONTACT_DATA.map((item) => (
            <div
              key={item.type}
              className="glass-card"
              style={{
                padding: '1.8rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative'
              }}
            >
              <div className="glow-icon" style={{ marginBottom: '1rem' }}>
                {getContactIcon(item.icon)}
              </div>

              <div style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-dim)',
                letterSpacing: '0.08em',
                marginBottom: '0.4rem',
                textTransform: 'uppercase'
              }}>
                {item.type}
              </div>

              <div style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                fontFamily: 'var(--font-heading)',
                marginBottom: '1.2rem',
                wordBreak: 'break-word'
              }}>
                {item.value}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: 'auto' }}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                >
                  <ExternalLink size={14} /> Open
                </a>
                <button
                  onClick={() => handleCopy(item.value, item.type)}
                  className="btn-outline"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                  title="Copy to clipboard"
                >
                  {copied === item.type ? <Check size={14} color="#38bdf8" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
