import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';

export function ProjectModal({ project, onClose }) {
  return (
    <div
      className={`project-modal-backdrop${project ? ' open' : ''}`}
      aria-hidden={!project}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project && (
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="pmTitle">
          <div className={`pm-cover ${project.grad}${project.image ? ' pm-cover-has-img' : ''}`}>
            <button type="button" className="pm-close" onClick={onClose} aria-label="Close modal">
              ✕
            </button>
            {project.image ? (
              <>
                <img src={project.image} alt={project.title} className="pm-cover-img" />
                <div className="pm-cover-meta pm-cover-meta-float">
                  <span className="cover-badge">{project.badge}</span>
                  <span className="cover-badge">{project.year}</span>
                </div>
              </>
            ) : (
              <>
                <div className="pm-cover-meta">
                  <span className="cover-badge">{project.badge}</span>
                  <span className="cover-badge">{project.year}</span>
                </div>
                <div className="pm-icon">{project.icon}</div>
              </>
            )}
          </div>
          <div className="pm-body">
            <h3 id="pmTitle">{project.title}</h3>
            <p className="pm-desc">{project.fullDesc}</p>
            <div className="pm-section-title">Key Highlights</div>
            <ul className="pm-features">
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
            <div className="pm-section-title">Tech Stack</div>
            <div className="project-tags">
              {project.modalTags.map((tag) => (
                <span className="tech-pill" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="pm-actions">
              {project.modalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${link.primary ? 'btn-primary' : 'btn-outline'}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  onNavigate,
  onOpenProject,
  onOpenResume,
  onToggleTheme,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [isOpen]);

  const commands = [
    { label: 'Go to Home', type: 'Section', run: () => onNavigate('home') },
    { label: 'Go to About Me', type: 'Section', run: () => onNavigate('about') },
    { label: 'Go to Skills & Technologies', type: 'Section', run: () => onNavigate('skills') },
    { label: 'Go to My Projects', type: 'Section', run: () => onNavigate('projects') },
    { label: 'Go to Experience & Learning', type: 'Section', run: () => onNavigate('experience') },
    { label: 'Go to Let\'s Connect', type: 'Section', run: () => onNavigate('contact') },
    ...PROJECTS.slice(0, 4).map((p) => ({
      label: `Project: ${p.title}`,
      type: 'Project',
      run: () => {
        onNavigate('projects');
        onOpenProject(p);
      },
    })),
    { label: 'Preview Resume PDF', type: 'Action', run: onOpenResume },
    { label: 'Toggle Dark / Light Theme', type: 'Action', run: onToggleTheme },
    {
      label: 'Copy Email (shekhar32542@gmail.com)',
      type: 'Action',
      run: () => onCopyEmail('shekhar32542@gmail.com'),
    },
  ];

  const term = query.trim().toLowerCase();
  const filtered = commands.filter(
    (c) => c.label.toLowerCase().includes(term) || c.type.toLowerCase().includes(term)
  );

  return (
    <div
      className={`project-modal-backdrop${isOpen ? ' open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-modal" role="dialog" aria-modal="true" aria-label="Quick command palette">
        <div className="cmd-search-row">
          <span className="cmd-search-ico">⌘</span>
          <input
            ref={inputRef}
            id="cmdInput"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section, project, or action (e.g. SeatFlow, theme, resume)..."
            autoComplete="off"
          />
          <button type="button" className="cmd-esc" onClick={onClose}>
            ESC
          </button>
        </div>
        <div className="cmd-list">
          {filtered.length ? (
            filtered.map((cmd) => (
              <button
                key={cmd.label}
                type="button"
                className="cmd-item"
                onClick={() => {
                  onClose();
                  cmd.run();
                }}
              >
                <span>{cmd.label}</span>
                <span className="cmd-item-type">{cmd.type}</span>
              </button>
            ))
          ) : (
            <div style={{ padding: 14, textAlign: 'center', color: 'var(--text-mute)', fontSize: '.85rem' }}>
              No matching command found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({ isOpen, onClose }) {
  return (
    <div
      className={`project-modal-backdrop${isOpen ? ' open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume Preview">
        <div className="rm-head">
          <div>
            <h3>Shekhar Kumar — Resume</h3>
            <span>Full Stack Developer · Java / Spring Boot · MERN</span>
          </div>
          <div className="rm-head-actions">
            <a href="/assets/resume.pdf" download className="btn btn-primary rm-dl-btn">
              Download PDF ⇩
            </a>
            <button type="button" className="rm-close" onClick={onClose} aria-label="Close resume modal">
              ✕
            </button>
          </div>
        </div>
        <div className="rm-frame-wrap">
          {isOpen && <iframe src="/assets/resume.pdf" title="Shekhar Kumar Resume PDF" />}
        </div>
      </div>
    </div>
  );
}

export function Toast({ message }) {
  return (
    <div className={`app-toast${message ? ' show' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
