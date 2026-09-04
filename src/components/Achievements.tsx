import React from 'react';
import { Hourglass } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Achievements & <span>Testimonials</span>
        </h2>

        <div className="glass-card" style={{
          padding: '3.5rem 2rem',
          textAlign: 'center',
          maxWidth: '650px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="glow-icon" style={{
            width: '60px',
            height: '60px',
            borderRadius: '14px',
            marginBottom: '1.2rem',
            background: 'rgba(99, 102, 241, 0.1)',
            borderColor: 'rgba(99, 102, 241, 0.3)',
            color: '#818cf8'
          }}>
            <Hourglass size={28} />
          </div>

          <h3 style={{
            fontSize: '1.4rem',
            fontWeight: 700,
            fontFamily: 'var(--font-heading)',
            color: '#ffffff',
            marginBottom: '0.5rem'
          }}>
            Coming Soon
          </h3>

          <p style={{
            fontSize: '0.925rem',
            color: 'var(--text-muted)',
            fontStyle: 'italic'
          }}>
            Exciting updates and client words are on the way.
          </p>
        </div>
      </div>
    </section>
  );
};
