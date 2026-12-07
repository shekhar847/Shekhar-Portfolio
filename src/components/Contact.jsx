import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch('https://formsubmit.co/ajax/shekhar32542@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (res.ok) {
        setStatus({
          type: 'success',
          text: "Message sent successfully! I'll get back to you soon.",
        });
        setForm({ name: '', email: '', subject: '', message: '' });
        onToast?.('Message sent successfully!');
      } else {
        throw new Error('Failed');
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Something went wrong. Please email me directly instead.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section page-section" id="contact">
      <div className="section-head">
        <span className="eyebrow">Get In Touch</span>
        <h2>
          Contact <span className="grad-text">Me</span>
        </h2>
      </div>
      <div className="contact-grid">
        <div className="contact-left">
          <h3>Let&apos;s work together</h3>
          <p>
            I&apos;m actively looking for entry-level Full Stack Developer opportunities. Whether you have a project in
            mind or just want to connect — my inbox is always open.
          </p>
          <a href="mailto:shekhar32542@gmail.com" className="contact-card">
            <span className="contact-ico">✉️</span>
            <div>
              <span className="contact-label">WRITE AN EMAIL</span>
              <span className="contact-value">shekhar32542@gmail.com</span>
            </div>
          </a>
          <a href="tel:+918475903027" className="contact-card">
            <span className="contact-ico">📞</span>
            <div>
              <span className="contact-label">CALL ME</span>
              <span className="contact-value">+91 8475903027</span>
            </div>
          </a>
          <div className="contact-card">
            <span className="contact-ico">📍</span>
            <div>
              <span className="contact-label">LOCATION</span>
              <span className="contact-value">Sherkot, Bijnor, Uttar Pradesh</span>
            </div>
          </div>
          <div className="contact-social">
            <span className="contact-social-label">Connect via Social Media</span>
            <div className="socials">
              <a
                href="https://github.com/shekhar847"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/shekhar-kumar-b5942323b"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>

        <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
          <input type="hidden" name="_subject" value="New message from Portfolio Website" />
          <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          <label>
            Your Name *
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email Address *
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Subject *
            <input type="text" name="subject" value={form.subject} onChange={handleChange} required />
          </label>
          <label>
            Your Message *
            <textarea rows={5} name="message" value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="btn btn-primary btn-full" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message ➤'}
          </button>
          <p className={`form-status${status.type ? ` ${status.type}` : ''}`}>{status.text}</p>
        </form>
      </div>
    </section>
  );
}
