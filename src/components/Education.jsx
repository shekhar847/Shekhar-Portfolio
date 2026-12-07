import { COURSEWORK, EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section className="section page-section" id="education">
      <div className="section-head">
        <span className="eyebrow">Academic Background</span>
        <h2>
          My <span className="grad-text">Education</span>
        </h2>
      </div>
      <div className="edu-list">
        {EDUCATION.map((item) => (
          <div className="edu-item" key={item.degree}>
            <div className="edu-dot" />
            <div className="edu-content">
              <div className="edu-top">
                <span className="edu-degree">{item.degree}</span>
                <span className="edu-year">{item.year}</span>
              </div>
              <div className="edu-institute">{item.institute}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="coursework-card">
        <h3>📚 Relevant Coursework</h3>
        <div className="coursework-grid">
          {COURSEWORK.map((course) => (
            <span className="skill-tag" key={course}>
              {course}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
