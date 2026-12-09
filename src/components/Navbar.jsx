import { useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';
import { ThemeIcon } from './Icons';

export default function Navbar({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenCmd,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <nav className="navbar">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="nav-inner">
        <a href="#home" className="nav-logo" onClick={(e) => handleLinkClick(e, 'home')}>
          Shekhar <span className="dot">.</span>
        </a>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCmd}
            aria-label="Open quick command palette"
            title="Quick Jump (Ctrl+K)"
          >
            <span>⌘K</span>
            <span className="cmd-label">Search</span>
          </button>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            <ThemeIcon isLight={theme === 'light'} />
          </button>
          <a
            href="#contact"
            className="nav-talk-btn"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            LET&apos;S TALK
          </a>
          <button
            type="button"
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
