import { EXPERIENCE_CARDS } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section page-section" id="experience">
      <div className="section-head">
        <span className="eyebrow">Growth &amp; Milestones</span>
        <h2>
          Experience &amp; <span className="grad-text">Learning</span>
        </h2>
        <p className="section-sub">My professional journey, internship experience, and technical certifications.</p>
      </div>

      <div className="exp-cards-grid">
        {EXPERIENCE_CARDS.map((card) => (
          <div className="exp-box-card" key={card.role}>
            <span className="exp-pill-tag">{card.tag}</span>
            <h3 className="exp-box-role">{card.role}</h3>
            <div className="exp-box-org">{card.org}</div>
            <div className="exp-box-meta">{card.meta}</div>
            <p className="exp-box-desc">{card.desc}</p>
            {card.link && (
              <div className="exp-box-link-row">
                <a href={card.link.href} target="_blank" rel="noopener noreferrer" className="link-primary">
                  {card.link.label}
                </a>
              </div>
            )}
            <div className="exp-box-footer">
              <span className="exp-skills-label">Technologies &amp; Skills</span>
              <div className="project-tags">
                {card.skills.map((sk) => (
                  <span className="tech-pill" key={sk}>
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
