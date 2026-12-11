import { useState } from 'react';
import { SKILL_ITEMS, SKILL_TABS } from '../data/portfolioData';
import { TechBadgeIcon } from './Icons';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleSkills =
    activeTab === 'all' ? SKILL_ITEMS : SKILL_ITEMS.filter((item) => item.cat === activeTab);

  return (
    <section className="section page-section" id="skills">
      <div className="section-head">
        <span className="eyebrow">What I Work With</span>
        <h2>
          Skills &amp; <span className="grad-text">Technologies</span>
        </h2>
        <p className="section-sub">
          Tools and technologies I use to turn ideas into functional, production-grade web applications.
        </p>
      </div>

      <div className="filter-tabs">
        {SKILL_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-btn${activeTab === tab.key ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="skill-tiles-grid" key={activeTab}>
        {visibleSkills.map((skill, idx) => (
          <div
            className="skill-tile skill-tile-anim in-view"
            style={{ '--stagger': `${idx * 32}ms` }}
            key={skill.name}
          >
            <TechBadgeIcon iconKey={skill.iconKey} color={skill.color} />
            <span className="skill-tile-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
