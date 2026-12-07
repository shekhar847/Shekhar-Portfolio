import { SKILLS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="section page-section" id="skills">
      <div className="section-head">
        <span className="eyebrow">What I Work With</span>
        <h2>
          Technical <span className="grad-text">Skills</span>
        </h2>
      </div>
      <div className="skills-grid">
        {SKILLS.map((group) => (
          <div className="skill-card" key={group.title}>
            <div className="skill-card-title">
              <span className={`skill-ico ${group.grad}`}>{group.icon}</span> {group.title}
            </div>
            <div className="skill-tags">
              {group.tags.map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
