import React from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { Code, Layers, MapPin } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="about" style={{ paddingTop: '8.5rem', paddingBottom: '4rem' }}>
      <div className="container">
        {/* Section Tag */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{
            fontSize: '0.85rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            About <span style={{ color: 'var(--text-dim)' }}>me</span>
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr 1fr',
          gap: '2rem',
          alignItems: 'start'
        }} className="hero-grid">

          {/* Profile Card / Avatar */}
          <div className="glass-card" style={{
            padding: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            position: 'relative'
          }}>
            <div style={{
              position: 'relative',
              width: '180px',
              height: '180px',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '2px solid rgba(52, 211, 153, 0.4)',
              boxShadow: '0 8px 32px rgba(52, 211, 153, 0.15)',
              marginBottom: '1rem'
            }}>
              <img
                src={HERO_DATA.avatar}
                alt={HERO_DATA.author}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#ffffff' }}>
              {HERO_DATA.author}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>
              @{HERO_DATA.name}
            </div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginTop: '0.8rem',
              padding: '0.25rem 0.75rem',
              borderRadius: '20px',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              fontSize: '0.75rem',
              color: '#4ade80',
              fontWeight: 600
            }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                boxShadow: '0 0 8px #22c55e'
              }} />
              Active & Available
            </div>
          </div>

          {/* Bio text */}
          <div>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '1.05rem',
              lineHeight: 1.75,
              marginBottom: '1.5rem',
              whiteSpace: 'pre-line'
            }}>
              {HERO_DATA.bio}
            </p>
          </div>

          {/* Info cards grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {/* Card 1: Role */}
            <div className="glass-card" style={{ padding: '1.3rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
              <div className="glow-icon">
                <Code size={22} />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: '#ffffff' }}>
                  Role
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {HERO_DATA.role}
                </div>
              </div>
            </div>

            {/* Card 2: Focus */}
            <div className="glass-card" style={{ padding: '1.3rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
              <div className="glow-icon" style={{ background: 'rgba(99, 102, 241, 0.08)', borderColor: 'rgba(99, 102, 241, 0.2)', color: '#818cf8' }}>
                <Layers size={22} />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: '#ffffff' }}>
                  Focus
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {HERO_DATA.focus}
                </div>
              </div>
            </div>

            {/* Card 3: Location */}
            <div className="glass-card" style={{ padding: '1.3rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
              <div className="glow-icon">
                <MapPin size={22} />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: '#ffffff' }}>
                  Location
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {HERO_DATA.location}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 868px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
