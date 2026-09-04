import React from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { Code2, Sparkles } from 'lucide-react';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.8rem'
        }}>
          {SKILLS_DATA.map((group, idx) => (
            <div key={group.category} className="glass-card" style={{ padding: '2rem' }}>
              {/* Header with Icon */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                <div style={{ color: idx === 0 ? 'var(--accent-cyan)' : '#818cf8' }}>
                  {idx === 0 ? <Code2 size={24} /> : <Sparkles size={24} />}
                </div>
                <h3 style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: '#ffffff'
                }}>
                  {group.category}
                </h3>
              </div>

              {/* Skill Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {group.skills.map((skill) => (
                  <span key={skill} className="pill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
