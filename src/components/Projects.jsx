import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

function ProjectCard({ project, onOpenProject }) {
  const [tilt, setTilt] = useState('');
  const [spot, setSpot] = useState({ cx: '50%', cy: '50%' });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot({ cx: `${x}px`, cy: `${y}px` });
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const rotateY = (x / rect.width - 0.5) * 6;
      const rotateX = (y / rect.height - 0.5) * -6;
      setTilt(`perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`);
    }
  };

  return (
    <div
      className="project-card in-view"
      style={{
        '--cx': spot.cx,
        '--cy': spot.cy,
        ...(tilt ? { transform: tilt } : {}),
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt('')}
      onClick={(e) => {
        if (e.target.closest('a')) return;
        onOpenProject(project);
      }}
    >
      <div className={`project-cover ${project.grad}`}>
        <div className="cover-top">
          <span className="cover-live">
            <span className="live-dot" /> LIVE
          </span>
          <span className="cover-badge">{project.badge}</span>
        </div>
        <div className="cover-icon-wrap">{project.icon}</div>
      </div>
      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-year">{project.year}</span>
          <span className="project-hint">Quick View ✦</span>
        </div>
        <h3 className="project-name">{project.title}</h3>
        <p className="project-desc">{project.shortDesc}</p>
        <div className="project-tags">
          {project.cardTags.map((tag) => (
            <span className="tech-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-pill">
            Live Demo ↗
          </a>
          <button
            type="button"
            className="link-details"
            onClick={(e) => {
              e.stopPropagation();
              onOpenProject(project);
            }}
          >
            Details ✦
          </button>
          <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-secondary">
            Source ⌂
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onOpenProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(activeFilter));

  return (
    <section className="section page-section" id="projects">
      <div className="section-head">
        <span className="eyebrow">My Portfolio</span>
        <h2>
          Featured <span className="grad-text">Projects</span>
        </h2>
      </div>
      <div className="filter-tabs">
        {PROJECT_FILTERS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-btn${activeFilter === tab.key ? ' active' : ''}`}
            onClick={() => setActiveFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpenProject={onOpenProject} />
        ))}
      </div>
    </section>
  );
}
