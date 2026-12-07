import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';
import { DownloadIcon, EmailIcon, GitHubIcon, LinkedInIcon } from './Icons';

const MOODS = ['♥', '✨', '🚀', '⚡', '💻'];

export default function Footer({ activeSection, theme, onNavigate, onToggleTheme, onCopyEmail, onToast }) {
  const [glowPos, setGlowPos] = useState({ mx: '50%', my: '50%' });
  const [clock, setClock] = useState('--:-- IST');
  const [copied, setCopied] = useState(false);
  const [terminalMsg, setTerminalMsg] = useState('Click a command to run:');
  const [moodIdx, setMoodIdx] = useState(0);

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }) + ' IST'
      );
    }
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      mx: `${e.clientX - rect.left}px`,
      my: `${e.clientY - rect.top}px`,
    });
  };

  const handleCopyEmail = async () => {
    await onCopyEmail('shekhar32542@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleHireClick = (e) => {
    e.preventDefault();
    onNavigate('contact');
    setTimeout(() => {
      document.querySelector('#contactForm input[name="name"]')?.focus();
    }, 120);
  };

  const runTerminalCmd = (cmd) => {
    if (cmd === 'projects') {
      onNavigate('projects');
      setTerminalMsg('Scrolling to Featured Projects (6 apps)...');
    } else if (cmd === 'stack') {
      setTerminalMsg('Java 17 · Spring Boot · React 19 · Node.js · PostgreSQL · MySQL');
    } else if (cmd === 'resume') {
      const a = document.createElement('a');
      a.href = '/assets/resume.pdf';
      a.download = 'Shekhar_Kumar_Resume.pdf';
      a.click();
      onToast?.('Downloading Resume PDF...');
      setTerminalMsg('Downloading Shekhar_Kumar_Resume.pdf...');
    } else if (cmd === 'theme') {
      const nextMode = theme === 'dark' ? 'light' : 'dark';
      onToggleTheme();
      setTerminalMsg(`Switched to ${nextMode} mode!`);
    }
  };

  const handleMoodClick = () => {
    const nextIdx = (moodIdx + 1) % MOODS.length;
    setMoodIdx(nextIdx);
    setTerminalMsg(`Thanks for visiting! Status: Ready to build ${MOODS[nextIdx]}`);
  };

  return (
    <footer className="footer" id="siteFooter" onMouseMove={handleMouseMove}>
      <div
        className="footer-glow"
        style={{ '--mx': glowPos.mx, '--my': glowPos.my }}
        aria-hidden="true"
      />
      <div className="footer-inner">
        <div className="footer-cta-bar">
          <div className="footer-status">
            <span className="status-pulse" />
            <div>
              <span className="status-title">Open to Full Stack Developer Roles</span>
              <span className="status-meta">Bijnor, IN · {clock}</span>
            </div>
          </div>
          <div className="footer-cta-actions">
            <button
              type="button"
              className={`copy-email-btn${copied ? ' copied' : ''}`}
              onClick={handleCopyEmail}
            >
              <span className="copy-ico">📋</span>
              <span>{copied ? '✓ Email Copied!' : 'shekhar32542@gmail.com'}</span>
            </button>
            <a href="#contact" className="btn btn-primary footer-hire-btn" onClick={handleHireClick}>
              Let&apos;s Talk ↗
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <div className="nav-logo">
              Shekhar <span className="dot">.</span>
            </div>
            <p>
              Building scalable, high-performance web applications across Java/Spring Boot, MERN, and AI stacks with
              clean architecture and responsive UI.
            </p>
            <div className="socials footer-socials">
              <a
                href="https://github.com/shekhar847"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub"
                data-tooltip="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/shekhar-kumar-b5942323b"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
                data-tooltip="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href="mailto:shekhar32542@gmail.com"
                className="social-btn"
                aria-label="Email"
                data-tooltip="Email"
              >
                <EmailIcon />
              </a>
              <a
                href="/assets/resume.pdf"
                download
                className="social-btn"
                aria-label="Download Resume"
                data-tooltip="Resume PDF"
              >
                <DownloadIcon />
              </a>
            </div>
          </div>

          <div className="footer-nav-col">
            <h4>Quick Links</h4>
            <div className="footer-links-grid">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`footer-link${activeSection === item.id ? ' active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                >
                  <span className="fl-arrow">→</span> {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-terminal">
            <div className="terminal-head">
              <span className="term-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="term-title">shekhar@portfolio:~</span>
            </div>
            <div className="terminal-body">
              <span className="term-prompt">$</span> {terminalMsg}
            </div>
            <div className="terminal-cmds">
              <button type="button" className="term-cmd" onClick={() => runTerminalCmd('projects')}>
                projects
              </button>
              <button type="button" className="term-cmd" onClick={() => runTerminalCmd('stack')}>
                stack
              </button>
              <button type="button" className="term-cmd" onClick={() => runTerminalCmd('resume')}>
                resume
              </button>
              <button type="button" className="term-cmd" onClick={() => runTerminalCmd('theme')}>
                theme
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-spacer" aria-hidden="true" />
          <div className="footer-credit">
            <p className="footer-crafted">
              Crafted with{' '}
              <button
                type="button"
                className="sparkle-btn"
                onClick={handleMoodClick}
                title="Click for a surprise!"
              >
                {MOODS[moodIdx]}
              </button>{' '}
              by <strong className="footer-author">Mr. Shekhar Kumar</strong>
            </p>
            <p className="footer-copy">© 2026 Portfolio · All rights reserved</p>
          </div>
          <button
            type="button"
            className="back-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
