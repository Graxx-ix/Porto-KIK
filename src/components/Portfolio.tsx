import React, { useState } from 'react';
import { PROJECTS_DATA, Project } from '../data/portfolioData';
import { ExternalLink, Github, Gamepad2, X, CheckCircle2 } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'web' | 'roblox'>('all');

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  return (
    <section id="portfolio" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Featured <span>Portfolio</span>
        </h2>

        {/* Filter Pills */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.8rem',
          marginBottom: '2.5rem'
        }}>
          {(['all', 'web', 'roblox'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.45rem 1.2rem',
                borderRadius: '8px',
                border: filter === cat ? '1px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                background: filter === cat ? 'rgba(56, 189, 248, 0.12)' : 'var(--bg-card)',
                color: filter === cat ? 'var(--accent-cyan)' : 'var(--text-muted)',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
                textTransform: 'capitalize',
                transition: 'all 0.2s ease'
              }}
            >
              {cat === 'all' ? 'All Works' : cat === 'web' ? 'Web Apps' : 'Roblox Games'}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Image Preview Banner */}
              <div style={{
                position: 'relative',
                height: '200px',
                backgroundColor: '#111827',
                backgroundImage: `url(${project.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderBottom: '1px solid var(--border-subtle)'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(13, 19, 34, 0.95), transparent 60%)'
                }} />
                
                {/* Category Tag overlay */}
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  zIndex: 2
                }}>
                  <span style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: project.category === 'web' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                    color: project.category === 'web' ? '#38bdf8' : '#818cf8',
                    border: `1px solid ${project.category === 'web' ? 'rgba(56, 189, 248, 0.4)' : 'rgba(99, 102, 241, 0.4)'}`
                  }}>
                    {project.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.8rem' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill-badge" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: '#ffffff',
                  marginBottom: '0.6rem'
                }}>
                  {project.title}
                </h3>

                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.6,
                  marginBottom: '1.5rem',
                  flex: 1
                }}>
                  {project.description}
                </p>

                {/* Action button */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn-outline"
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    fontSize: '0.875rem'
                  }}
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      {selectedProject && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          backgroundColor: 'rgba(5, 8, 15, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }} onClick={() => setSelectedProject(null)}>
          <div
            style={{
              backgroundColor: '#0d1322',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '16px',
              maxWidth: '650px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              position: 'relative',
              boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
              padding: '2rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                top: '1.2rem',
                right: '1.2rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '0.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>

            {/* Modal Image Header */}
            <div style={{
              position: 'relative',
              width: '100%',
              height: '240px',
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '1.5rem',
              border: '1px solid var(--border-subtle)'
            }}>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(13, 19, 34, 0.8), transparent 60%)'
              }} />
            </div>

            {/* Modal Content */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.8rem' }}>
              {selectedProject.tags.map(t => (
                <span key={t} className="pill-badge">{t}</span>
              ))}
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '1rem' }}>
              {selectedProject.title}
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {selectedProject.longDescription}
            </p>

            {/* Features list */}
            {selectedProject.features && (
              <div style={{ marginBottom: '1.8rem' }}>
                <h4 style={{ fontSize: '1rem', color: '#ffffff', fontFamily: 'var(--font-heading)', marginBottom: '0.8rem' }}>
                  Key Highlights & Architecture:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {selectedProject.features.map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                      <CheckCircle2 size={16} color="var(--accent-cyan)" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Links */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {selectedProject.demoUrl && (
                <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
              {selectedProject.githubUrl && (
                <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="btn-outline">
                  <Github size={16} /> View Code
                </a>
              )}
              {selectedProject.robloxUrl && (
                <a href={selectedProject.robloxUrl} target="_blank" rel="noreferrer" className="btn-primary" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                  <Gamepad2 size={16} /> Play on Roblox
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
