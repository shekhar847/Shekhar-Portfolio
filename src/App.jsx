import { useCallback, useEffect, useRef, useState } from 'react';
import ConstellationCanvas from './components/ConstellationCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CommandPaletteModal, ProjectModal, ResumeModal, Toast } from './components/Modals';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio_theme') || 'dark');
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const [activeProject, setActiveProject] = useState(null);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2300);
  }, []);

  // Sync theme class with document.body & localStorage
  useEffect(() => {
    document.body.classList.toggle('light', theme === 'light');
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next === 'light' ? 'Light' : 'Dark'} Theme`);
      return next;
    });
  }, [showToast]);

  const copyText = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const tmp = document.createElement('input');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast(`Copied: ${text}`);
    },
    [showToast]
  );

  const navigateTo = useCallback((sectionId) => {
    const cleanId = (sectionId || 'home').replace('#', '') || 'home';
    const target = document.getElementById(cleanId) || document.getElementById('home');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${cleanId}`);
      setActiveSection(cleanId);
    }
  }, []);

  // Scroll Progress Bar
  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-Spy & Reveal Animations
  useEffect(() => {
    const sections = document.querySelectorAll('.page-section');
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    sections.forEach((sec) => spyObserver.observe(sec));

    const revealTargets = document.querySelectorAll(
      '.section-head, .info-card, .skill-card, .exp-item, .edu-item, .cert-card, .resume-card, .coursework-card'
    );
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-target');
      el.style.transitionDelay = `${(idx % 4) * 45}ms`;
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));

    return () => {
      spyObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  // Lock body scroll when modal is open & handle Ctrl+K / Escape
  useEffect(() => {
    const anyModalOpen = Boolean(activeProject || isCmdOpen || isResumeOpen);
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject, isCmdOpen, isResumeOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsCmdOpen(false);
        setIsResumeOpen(false);
        setActiveProject(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <ConstellationCanvas />

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigateTo}
        onOpenCmd={() => setIsCmdOpen(true)}
      />

      <main>
        <Hero onNavigate={navigateTo} onPreviewResume={() => setIsResumeOpen(true)} />
        <About onCopyEmail={copyText} />
        <Experience onNavigate={navigateTo} />
        <Skills />
        <Projects onOpenProject={(project) => setActiveProject(project)} />
        <Education />
        <Certifications />
        <ResumeSection onPreviewResume={() => setIsResumeOpen(true)} />
        <Contact onToast={showToast} />
      </main>

      <Footer
        activeSection={activeSection}
        theme={theme}
        onNavigate={navigateTo}
        onToggleTheme={toggleTheme}
        onCopyEmail={copyText}
        onToast={showToast}
      />

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <CommandPaletteModal
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onNavigate={navigateTo}
        onOpenProject={(p) => setActiveProject(p)}
        onOpenResume={() => setIsResumeOpen(true)}
        onToggleTheme={toggleTheme}
        onCopyEmail={copyText}
      />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      <Toast message={toastMsg} />
    </>
  );
}
