export default function ResumeSection({ onPreviewResume }) {
  return (
    <section className="section resume-section page-section" id="resume">
      <div className="resume-card">
        <div>
          <h3>Want the full picture?</h3>
          <p>
            Preview my resume interactively right here or download the latest PDF for my full skills, projects, and
            education.
          </p>
        </div>
        <div className="resume-actions">
          <button type="button" className="btn btn-ghost" onClick={onPreviewResume}>
            Preview Resume ⌾
          </button>
          <a href="/assets/resume.pdf" download className="btn btn-primary">
            Download Resume ⇩
          </a>
        </div>
      </div>
    </section>
  );
}
