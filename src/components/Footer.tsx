import React from 'react';
import { Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid var(--border-subtle)',
      backgroundColor: 'rgba(7, 10, 18, 0.95)',
      padding: '2.5rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            padding: '0.35rem',
            borderRadius: '6px',
            background: 'rgba(56, 189, 248, 0.1)',
            color: '#38bdf8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Code2 size={18} />
          </div>
          <span style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: '#ffffff'
          }}>
            AREN<span style={{ color: '#38bdf8' }}>.dev</span>
          </span>
        </div>

        {/* Copyright */}
        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', textAlign: 'center' }}>
          © {currentYear} Arga Miftachul. Built for the web and Roblox games.
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1.2rem' }}>
          <a href="https://github.com/Graxx-ix" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none' }}>
            GitHub
          </a>
          <a href="https://wa.me/6281238876144" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none' }}>
            WhatsApp
          </a>
          <a href="https://www.roblox.com/share?code=cdcb2ede73a1f044bc19dfefdd182eeb&type=ExperienceDetails&stamp=1788505315965" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none' }}>
            The Port (Roblox)
          </a>
          <a href="https://www.roblox.com/share?code=189c4fa2e878794bbcc4a0911f94728d&type=ExperienceDetails&stamp=1788505347468" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none' }}>
            Sky Garden Club (Roblox)
          </a>
        </div>
      </div>
    </footer>
  );
};
