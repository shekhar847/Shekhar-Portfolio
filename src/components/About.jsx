export default function About({ onCopyEmail }) {
  return (
    <section className="section page-section" id="about">
      <div className="section-head">
        <span className="eyebrow">Get To Know Me</span>
        <h2>
          About <span className="grad-text">Me</span>
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I&apos;m a <strong>Full Stack Developer</strong> specializing in <strong>Java / Spring Boot</strong> and the{' '}
            <strong>MERN</strong> stack (MongoDB, Express.js, React.js, Node.js), alongside relational databases like
            PostgreSQL and MySQL. I enjoy building end-to-end web applications — from database design and secure REST
            APIs to responsive, interactive frontends.
          </p>
          <p>
            Currently pursuing my <strong>MCA from AKTU, Lucknow</strong>, I bring a strong foundation in computer
            science alongside practical production experience — including multi-branch SaaS systems, facial
            recognition pipelines, and agentic AI workflows.
          </p>
          <p>
            When I&apos;m not coding, I&apos;m exploring system design, real-time analytics, authentication security,
            and cloud deployments on Railway, Vercel, and Render.
          </p>
        </div>
        <div className="about-info">
          <div className="info-card">
            <div className="info-icon">📍</div>
            <div>
              <div className="info-label">Location</div>
              <div className="info-value">Sherkot, Bijnor, Uttar Pradesh</div>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">🎓</div>
            <div>
              <div className="info-label">Education</div>
              <div className="info-value">MCA (Pursuing) — AKTU Lucknow</div>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">💼</div>
            <div>
              <div className="info-label">Focus</div>
              <div className="info-value">Java Spring Boot · MERN Stack</div>
            </div>
          </div>
          <button
            type="button"
            className="info-card info-card-copy"
            onClick={() => onCopyEmail('shekhar32542@gmail.com')}
            title="Click to copy email"
          >
            <div className="info-icon">✉️</div>
            <div>
              <div className="info-label">Email (Click to copy)</div>
              <div className="info-value">shekhar32542@gmail.com</div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
