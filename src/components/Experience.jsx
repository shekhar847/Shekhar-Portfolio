export default function Experience({ onNavigate }) {
  return (
    <section className="section page-section" id="experience">
      <div className="section-head">
        <span className="eyebrow">Where I&apos;ve Worked</span>
        <h2>
          My <span className="grad-text">Experience</span>
        </h2>
      </div>
      <div className="exp-list">
        <div className="exp-item">
          <div className="exp-dot" />
          <div className="exp-content">
            <div className="exp-top">
              <div>
                <h3 className="exp-role">Web Development Intern</h3>
                <span className="exp-company">Nexorium EdTech</span>
              </div>
              <span className="exp-duration">June 2026 – July 2026</span>
            </div>
            <ul className="exp-points">
              <li>Developed multiple full-stack web applications using the MERN stack during internship projects.</li>
              <li>Built responsive frontends, RESTful APIs, authentication systems, and integrated MongoDB/MySQL databases.</li>
              <li>Used Git/GitHub for version control and deployed applications using Vercel and Render while following MVC architecture.</li>
              <li>
                Awarded Certificate of Internship — see{' '}
                <a
                  href="#certifications"
                  className="link-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('certifications');
                  }}
                >
                  Certifications
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
