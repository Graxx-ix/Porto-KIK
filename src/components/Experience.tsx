import React from 'react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          My <span>Experience</span>
        </h2>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          maxWidth: '850px',
          margin: '0 auto'
        }}>
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '1.8rem 2rem',
                position: 'relative'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.8rem',
                marginBottom: '0.8rem'
              }}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: '#ffffff'
                }}>
                  {exp.role}
                </h3>
                <span style={{
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-cyan)',
                  fontWeight: 500
                }}>
                  {exp.period}
                </span>
              </div>

              <p style={{
                color: 'var(--text-muted)',
                fontSize: '0.925rem',
                lineHeight: 1.6,
                marginBottom: exp.tags ? '1.2rem' : '0'
              }}>
                {exp.description}
              </p>

              {exp.tags && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {exp.tags.map((tag) => (
                    <span key={tag} className="pill-badge" style={{ fontSize: '0.75rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
