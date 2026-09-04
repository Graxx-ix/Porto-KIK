import React from 'react';
import { SERVICES_DATA } from '../data/portfolioData';
import { Code, Box, Zap, Globe } from 'lucide-react';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code size={22} />;
      case 'Box':
        return <Box size={22} />;
      case 'Zap':
        return <Zap size={22} />;
      case 'Globe':
        return <Globe size={22} />;
      default:
        return <Code size={22} />;
    }
  };

  return (
    <section id="services" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          What <span>I Do</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem'
        }}>
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="glass-card"
              style={{
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
              }}
            >
              <div className="glow-icon" style={{ marginBottom: '1.2rem', width: '52px', height: '52px' }}>
                {getIcon(service.icon)}
              </div>

              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                color: '#ffffff',
                marginBottom: '0.6rem'
              }}>
                {service.title}
              </h3>

              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                lineHeight: 1.5
              }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
