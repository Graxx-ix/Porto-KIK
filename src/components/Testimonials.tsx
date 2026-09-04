import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { MessageSquare, Star, Image as ImageIcon, X, ExternalLink, CheckCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [selectedProof, setSelectedProof] = useState<string | null>(null);

  return (
    <section id="testimonials" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">
          Client <span>Testimonials</span>
        </h2>

        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem auto' }}>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
            What clients & project partners say about my Roblox Studio development, lighting optimization, and scripting work.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          maxWidth: '850px',
          margin: '0 auto'
        }}>
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="glass-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                background: 'linear-gradient(135deg, rgba(13, 19, 34, 0.9), rgba(15, 23, 42, 0.6))'
              }}
            >
              {/* Top Quote Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                <div style={{ display: 'flex', gap: '0.2rem', color: '#f59e0b' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" />
                  ))}
                </div>
                <span style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  backgroundColor: 'rgba(34, 197, 94, 0.12)',
                  color: '#4ade80',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}>
                  <CheckCircle size={12} /> Verified Client
                </span>
              </div>

              {/* Speech / Quote Box */}
              <div style={{
                backgroundColor: 'rgba(56, 189, 248, 0.05)',
                borderLeft: '3px solid var(--accent-cyan)',
                borderRadius: '0 8px 8px 0',
                padding: '1rem 1.2rem',
                marginBottom: '1.5rem'
              }}>
                <p style={{
                  fontSize: '1.05rem',
                  fontStyle: 'italic',
                  color: '#ffffff',
                  lineHeight: 1.6,
                  margin: 0
                }}>
                  "{item.content}"
                </p>
              </div>

              {/* Project Task Highlight */}
              <div style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                padding: '0.6rem 0.9rem',
                borderRadius: '8px'
              }}>
                <MessageSquare size={16} color="var(--accent-cyan)" />
                <span>{item.projectNote}</span>
              </div>

              {/* Client Info & Proof Trigger */}
              <div style={{
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#ffffff' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '0.1rem' }}>
                    {item.role} • {item.date}
                  </div>
                </div>

                {/* View Screenshot Proof Button */}
                <button
                  onClick={() => setSelectedProof(item.proofImage)}
                  className="btn-outline"
                  style={{
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    borderColor: 'rgba(52, 211, 153, 0.4)',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  <ImageIcon size={14} /> View Chat Proof
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Dialog for Screenshot Proof */}
      {selectedProof && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            backgroundColor: 'rgba(5, 8, 15, 0.9)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setSelectedProof(null)}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '650px',
              width: '100%',
              backgroundColor: '#0d1322',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              borderRadius: '16px',
              padding: '1.5rem',
              boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#ffffff', fontFamily: 'var(--font-heading)', margin: 0 }}>
                Testimonial Screenshot Proof
              </h3>
              <button
                onClick={() => setSelectedProof(null)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none',
                  borderRadius: '6px',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.4rem',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img
                src={selectedProof}
                alt="Testimonial Screenshot"
                style={{ width: '100%', display: 'block', height: 'auto' }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
