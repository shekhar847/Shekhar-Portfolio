import { EDUCATION_JOURNEY } from '../data/portfolioData';

export default function About({ onCopyEmail }) {
  return (
    <section className="section page-section" id="about">
      <div className="section-head">
        <span className="eyebrow">About Me</span>
        <h2>
          Who <span className="grad-text">I Am</span>
        </h2>
        <p className="section-sub">
          A glimpse into my personal journey, educational background, and aspirations in software development.
        </p>
      </div>

      <div className="about-boxed-grid">
        <div className="about-card-box">
          <h3 className="about-card-heading">Who I Am</h3>
          <p>
            Hello! I&apos;m <strong>Shekhar Kumar</strong>, a Full Stack Developer specializing in{' '}
            <strong>Java / Spring Boot</strong> and the <strong>MERN</strong> stack (MongoDB, Express.js, React.js,
            Node.js), alongside MySQL and PostgreSQL.
          </p>
          <p>
            I enjoy building end-to-end web applications — from database architecture and JWT-secured REST APIs to
            responsive, interactive user interfaces, including multi-branch SaaS systems and AI-powered platforms.
          </p>
          <h4 className="about-sub-heading">My Aspiration</h4>
          <p>
            To build high-impact, scalable software products, deepen my backend and cloud architecture expertise, and
            contribute meaningfully to engineering teams solving real-world problems.
          </p>
        </div>

        <div className="about-card-box about-meta-list">
          <div className="meta-row">
            <span className="meta-ico">⚡</span>
            <div>
              <span className="meta-label">CURRENTLY BUILDING</span>
              <span className="meta-value">Java Spring Boot &amp; MERN SaaS</span>
            </div>
          </div>
          <div className="meta-row">
            <span className="meta-ico">📍</span>
            <div>
              <span className="meta-label">LOCATION</span>
              <span className="meta-value">Sherkot, Bijnor, Uttar Pradesh</span>
            </div>
          </div>
          <div className="meta-row">
            <span className="meta-ico">🎓</span>
            <div>
              <span className="meta-label">EDUCATION</span>
              <span className="meta-value">MCA (Pursuing) — AKTU Lucknow</span>
            </div>
          </div>
          <div className="meta-row">
            <span className="meta-ico">🗣️</span>
            <div>
              <span className="meta-label">LANGUAGES</span>
              <span className="meta-value">English &amp; Hindi</span>
            </div>
          </div>
          <button
            type="button"
            className="meta-row meta-row-btn"
            onClick={() => onCopyEmail('shekhar32542@gmail.com')}
            title="Click to copy email"
          >
            <span className="meta-ico">✉️</span>
            <div>
              <span className="meta-label">EMAIL (CLICK TO COPY)</span>
              <span className="meta-value">shekhar32542@gmail.com</span>
            </div>
          </button>
        </div>
      </div>

      {/* Horizontal Education & Journey Timeline */}
      <div className="journey-block">
        <h3 className="journey-title">Education &amp; Journey</h3>
        <div className="journey-line-wrap">
          <div className="journey-track" aria-hidden="true" />
          <div className="journey-items">
            {EDUCATION_JOURNEY.map((step) => (
              <div className="journey-item" key={step.title}>
                <span className="journey-node" aria-hidden="true" />
                <span className="journey-period">{step.period}</span>
                <h4 className="journey-degree">{step.title}</h4>
                <p className="journey-org">{step.org}</p>
                <span className="journey-meta">{step.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
