import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Contact({ onToast, onCopyEmail }) {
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
          Let&apos;s <span className="grad-text">Connect</span>
        </h2>
        <p className="section-sub">
          Open to Full Stack Developer roles &amp; collaborations. Feel free to send a message anytime.
        </p>
      </div>

      <div className="contact-centered-wrap">
        <form className="contact-form contact-card-centered" id="contactForm" onSubmit={handleSubmit}>
          <h3 className="contact-form-title">Send Me a Message</h3>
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
          <div className="contact-submit-row">
            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Sending...' : 'Send Message ↗'}
            </button>
          </div>
          {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}
        </form>

        <div className="contact-quick-strip">
          <button
            type="button"
            className="quick-chip"
            onClick={() => onCopyEmail?.('shekhar32542@gmail.com')}
          >
            ✉️ shekhar32542@gmail.com
          </button>
          <a href="tel:+918475903027" className="quick-chip">
            📞 +91 8475903027
          </a>
          <span className="quick-chip">📍 Bijnor, Uttar Pradesh</span>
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
    </section>
  );
}
