import { useState } from 'react';
import { PROJECTS, SKILL_ITEMS, SKILL_TABS } from '../data/portfolioData';
import { TechBadgeIcon } from './Icons';

export default function Skills({ onOpenProject }) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const visibleSkills =
    activeTab === 'all' ? SKILL_ITEMS : SKILL_ITEMS.filter((item) => item.cat === activeTab);

  const relatedProjects = selectedSkill
    ? PROJECTS.filter((p) => selectedSkill.projectIds?.includes(p.id))
    : [];

  const handleTabClick = (key) => {
    setActiveTab(key);
    if (selectedSkill && key !== 'all' && selectedSkill.cat !== key) {
      setSelectedSkill(null);
    }
  };

  return (
    <section className="section page-section" id="skills">
      <div className="section-head">
        <span className="eyebrow">What I Work With</span>
        <h2>
          Skills &amp; <span className="grad-text">Technologies</span>
        </h2>
        <p className="section-sub">
          Click any skill card to see how I use it across real projects and explore documentation.
        </p>
      </div>

      <div className="filter-tabs">
        {SKILL_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-btn${activeTab === tab.key ? ' active' : ''}`}
            onClick={() => handleTabClick(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {selectedSkill && (
        <div className="skill-spotlight" key={selectedSkill.name}>
          <div className="skill-spot-head">
            <div className="skill-spot-title">
              <TechBadgeIcon iconKey={selectedSkill.iconKey} color={selectedSkill.color} />
              <div>
                <h3>{selectedSkill.name}</h3>
                <p>{selectedSkill.summary}</p>
              </div>
            </div>
            <div className="skill-spot-actions">
              <a
                href={selectedSkill.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-pill"
              >
                Docs ↗
              </a>
              <button
                type="button"
                className="skill-spot-close"
                onClick={() => setSelectedSkill(null)}
                aria-label="Close skill details"
              >
                ✕
              </button>
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div className="skill-spot-projects">
              <span className="skill-spot-label">Used in Projects:</span>
              <div className="skill-spot-chips">
                {relatedProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    className="skill-proj-chip"
                    onClick={() => onOpenProject?.(proj)}
                  >
                    <span>{proj.icon}</span> {proj.title} ↗
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="skill-tiles-grid" key={activeTab}>
        {visibleSkills.map((skill, idx) => {
          const isSelected = selectedSkill?.name === skill.name;
          return (
            <button
              type="button"
              className={`skill-tile skill-tile-anim in-view${isSelected ? ' active' : ''}`}
              style={{ '--stagger': `${idx * 32}ms` }}
              key={skill.name}
              onClick={() => setSelectedSkill(isSelected ? null : skill)}
            >
              <TechBadgeIcon iconKey={skill.iconKey} color={skill.color} />
              <span className="skill-tile-name">{skill.name}</span>
              <span className="skill-tile-hint">{skill.projectIds.length} Projects ↗</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
