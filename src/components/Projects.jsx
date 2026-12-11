import { useEffect, useState } from 'react';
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
      const rotateY = (x / rect.width - 0.5) * 5;
      const rotateX = (y / rect.height - 0.5) * -5;
      setTilt(`perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`);
    }
  };

  return (
    <div
      className="project-card showcase-card in-view"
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
      <div className="showcase-head">
        <h3 className="project-name">{project.title}</h3>
        <span className="project-year">{project.year}</span>
      </div>

      {/* Visual 16:9 Project Screenshot Preview */}
      <div className={`showcase-preview ${project.grad}`}>
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="showcase-img"
              loading="lazy"
            />
            {project.liveUrl && (
              <span className="cover-live preview-live-float">
                <span className="live-dot" /> LIVE
              </span>
            )}
          </>
        ) : (
          <>
            <div className="preview-topbar">
              <div className="preview-dots">
                <i />
                <i />
                <i />
              </div>
              <span className="cover-live">
                <span className="live-dot" /> LIVE
              </span>
            </div>
            <div className="preview-center">
              <div className="preview-ico">{project.icon}</div>
              <span className="preview-label">{project.previewLabel}</span>
              <div className="preview-chips">
                {project.previewStats.map((st) => (
                  <span key={st}>{st}</span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="project-body">
        <p className="project-desc">{project.shortDesc}</p>
        <div className="project-tags">
          {project.cardTags.map((tag) => (
            <span className="tech-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="project-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-pill">
              Live Demo ↗
            </a>
          )}
          <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-details">
            GitHub ⌂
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
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onOpenProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [startIdx, setStartIdx] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [perPage, setPerPage] = useState(() => (window.innerWidth <= 980 ? (window.innerWidth <= 640 ? 1 : 2) : 3));

  useEffect(() => {
    const onResize = () => {
      setPerPage(window.innerWidth <= 640 ? 1 : window.innerWidth <= 980 ? 2 : 3);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const filtered =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(activeFilter));

  const maxStart = Math.max(0, filtered.length - perPage);
  const safeStart = Math.min(startIdx, maxStart);
  const visibleProjects = filtered.slice(safeStart, safeStart + perPage);

  const handleFilterChange = (key) => {
    setSlideDir('next');
    setActiveFilter(key);
    setStartIdx(0);
  };

  const handlePrev = () => {
    setSlideDir('prev');
    setStartIdx((prev) => (prev <= 0 ? maxStart : prev - 1));
  };
  const handleNext = () => {
    setSlideDir('next');
    setStartIdx((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <section className="section page-section" id="projects">
      <div className="section-head">
        <span className="eyebrow">Portfolio</span>
        <h2>
          My <span className="grad-text">Projects</span>
        </h2>
        <p className="section-sub">
          Explore full-stack SaaS apps, AI microservices, and web platforms built with clean code and modern UI.
        </p>
      </div>

      <div className="filter-tabs">
        {PROJECT_FILTERS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-btn${activeFilter === tab.key ? ' active' : ''}`}
            onClick={() => handleFilterChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="carousel-shell">
        {filtered.length > perPage && (
          <button
            type="button"
            className="carousel-arrow carousel-prev"
            onClick={handlePrev}
            aria-label="Previous projects"
          >
            ‹
          </button>
        )}

        <div className={`projects-grid carousel-anim-${slideDir}`} key={`${activeFilter}-${safeStart}`}>
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenProject={onOpenProject} />
          ))}
        </div>

        {filtered.length > perPage && (
          <button
            type="button"
            className="carousel-arrow carousel-next"
            onClick={handleNext}
            aria-label="Next projects"
          >
            ›
          </button>
        )}
      </div>

      {filtered.length > perPage && (
        <div className="carousel-dots">
          {Array.from({ length: maxStart + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`carousel-dot${safeStart === idx ? ' active' : ''}`}
              onClick={() => {
                setSlideDir(idx >= safeStart ? 'next' : 'prev');
                setStartIdx(idx);
              }}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
