import { useEffect, useRef, useState } from 'react';
import { HERO_ROLES } from '../data/portfolioData';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './Icons';

export default function Hero({ onNavigate, onPreviewResume }) {
  const [typedRole, setTypedRole] = useState(HERO_ROLES[0]);
  const [avatarTransform, setAvatarTransform] = useState('');
  const [yearsCount, setYearsCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 28;
    const timer = setInterval(() => {
      frame++;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setYearsCount(Math.round(eased * 5));
      setProjectsCount(Math.round(eased * 6));
      if (frame >= totalFrames) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let rIdx = 0;
    let charIdx = HERO_ROLES[0].length;
    let deleting = true;
    let timerId = 0;

    function tick() {
      const current = HERO_ROLES[rIdx];
      if (!deleting) {
        charIdx++;
        setTypedRole(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timerId = setTimeout(tick, 1800);
          return;
        }
        timerId = setTimeout(tick, 55);
      } else {
        charIdx--;
        setTypedRole(current.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          rIdx = (rIdx + 1) % HERO_ROLES.length;
          timerId = setTimeout(tick, 280);
          return;
        }
        timerId = setTimeout(tick, 32);
      }
    }

    timerId = setTimeout(tick, 2000);
    return () => clearTimeout(timerId);
  }, []);

  const handleMouseMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setAvatarTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`);
  };

  return (
    <section
      className="hero page-section active-page"
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setAvatarTransform('')}
    >
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-eyebrow hero-anim" style={{ '--d': '0ms' }}>HELLO, I&apos;M</div>
          <h1 className="hero-anim" style={{ '--d': '70ms' }}>
            <span className="grad-text">Shekhar Kumar</span>
          </h1>
          <h2 className="hero-role hero-anim" style={{ '--d': '140ms' }}>
            <span className="grad-text-2">{typedRole}</span>
            <span className="type-caret" aria-hidden="true">|</span>
          </h2>
          <p className="hero-desc hero-anim" style={{ '--d': '210ms' }}>
            I build scalable, production-grade web applications with Java / Spring Boot, MERN &amp; AI stacks. I enjoy
            turning ideas into functional digital experiences through clean architecture, RESTful APIs, and responsive,
            interactive interfaces.
          </p>
          <div className="hero-btns hero-anim" style={{ '--d': '280ms' }}>
            <a
              href="#projects"
              className="btn btn-primary btn-pill"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
            >
              Explore My Work ↗
            </a>
            <button type="button" className="btn btn-ghost btn-pill" onClick={onPreviewResume}>
              RESUME
            </button>
            <a href="/assets/resume.pdf" download className="btn btn-outline btn-pill">
              Download ⇩
            </a>
          </div>
          <div className="hero-socials-row hero-anim" style={{ '--d': '350ms' }}>
            <div className="socials">
              <a
                href="https://github.com/shekhar847"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-btn"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/shekhar-kumar-b5942323b"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-btn"
              >
                <LinkedInIcon />
              </a>
              <a href="mailto:shekhar32542@gmail.com" aria-label="Email" className="social-btn">
                <EmailIcon />
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-num">{yearsCount}+</span>
                <span className="stat-label">
                  YEARS
                  <br />
                  CODING
                </span>
              </div>
              <div className="stat">
                <span className="stat-num">{projectsCount}+</span>
                <span className="stat-label">
                  LIVE
                  <br />
                  PROJECTS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-right hero-portrait-anim">
          <div className="hero-portrait-wrap">
            <span className="portrait-orbit orbit-1" aria-hidden="true" />
            <span className="portrait-orbit orbit-2" aria-hidden="true" />
            <div
              className="avatar-ring"
              style={avatarTransform ? { transform: avatarTransform } : undefined}
            >
              <div className="avatar-circle">
                <img src="/assets/Shekhar_Kumar.jpeg" alt="Shekhar Kumar" />
              </div>
              <span className="float-badge fb-1">&lt;/&gt; Java &amp; MERN</span>
              <span className="float-badge fb-2">▤ REST &amp; AI APIs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
