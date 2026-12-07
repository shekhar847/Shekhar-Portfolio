export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_ROLES = [
  'Full Stack Developer',
  'Java & Spring Boot Engineer',
  'MERN Stack Architect',
  'AI Systems Builder',
];

export const SKILLS = [
  {
    icon: '⚡',
    grad: 'grad-1',
    title: 'Languages & Frontend',
    tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Java', 'SQL', 'React.js', 'Bootstrap', 'Responsive Design'],
  },
  {
    icon: '🛠',
    grad: 'grad-2',
    title: 'Backend & APIs',
    tags: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'Python', 'FastAPI', 'JWT Auth', 'Agentic AI', 'MVC Architecture'],
  },
  {
    icon: '🗄',
    grad: 'grad-3',
    title: 'Database & Cloud',
    tags: ['MySQL', 'MongoDB', 'Vercel', 'Render', 'Railway', 'Cloudinary'],
  },
  {
    icon: '🔧',
    grad: 'grad-4',
    title: 'Tools & Libraries',
    tags: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const PROJECT_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'mern', label: 'MERN' },
  { key: 'ai', label: 'AI / Full Stack' },
  { key: 'java', label: 'Java / Spring' },
  { key: 'tools', label: 'Tools' },
];

export const PROJECTS = [
  {
    id: 'seatflow',
    cats: ['java', 'ai', 'tools'],
    grad: 'grad-6',
    badge: 'Full-Stack SaaS',
    icon: '📚',
    year: 'Dec. 2026',
    title: 'SeatFlow — Library Seat & Shift Manager',
    shortDesc:
      'Multi-branch SaaS web app for self-study libraries with drag-and-drop floor plan, shift conflict detection, partial payments & UPI/QR PDF receipts, camera QR attendance gate, expense analytics, daily auto-reminders, Owner/Staff RBAC JWT auth, and public inquiry portal.',
    fullDesc:
      'Full-stack multi-branch SaaS web application built for self-study and reading library owners to manage seats, shifts, partial/full fee collection, renewals, expenses, QR attendance, staff roles, and multi-branch operations.',
    cardTags: ['Java 17 / Spring Boot', 'React 19 / Vite', 'MySQL', 'JWT + BCrypt', 'QR / Camera Gate', 'Railway'],
    modalTags: ['Java 17', 'Spring Boot 4.2', 'React 19', 'Vite 8', 'MySQL', 'JWT + BCrypt', 'html5-qrcode', 'Railway'],
    features: [
      'Interactive floor plan with drag-and-drop seat swap, zone/aisle filters & Dark/Light theme',
      'Flexible shifts (Morning, Evening, Full Day & custom) with conflict detection',
      'Partial payments, 1-click renewals, UPI & Gate Check-in QR PDF receipts + WhatsApp share',
      'Live camera QR attendance gate (html5-qrcode), Expense & Net Profit analytics, CSV/JSON export',
      'Signed JWT + BCrypt auth with Owner/Staff RBAC, multi-branch switch & public inquiry portal',
    ],
    liveUrl: 'https://seatflow-frontend-production.up.railway.app',
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Live App ↗', href: 'https://seatflow-frontend-production.up.railway.app', primary: true },
      { label: 'Public Inquiry Page ↗', href: 'https://seatflow-frontend-production.up.railway.app/?public=1' },
      { label: 'Backend API ↗', href: 'https://seatflow-backend-production.up.railway.app' },
      { label: 'Source ⌂', href: 'https://github.com/shekhar847' },
    ],
  },
  {
    id: 'acme',
    cats: ['ai', 'mern'],
    grad: 'grad-5',
    badge: 'Agentic AI',
    icon: '💳',
    year: 'Aug. 2026',
    title: 'ACME-IN — Agentic AI Credit Core',
    shortDesc:
      'Beyond Scoring: Autonomous Agentic AI credit intelligence platform moving from passive credit checks to continuous agentic management. Features NTC (New-to-Credit) trust scoring, automated bureau error disputes, rate negotiations, pre-default coaching, and AI credit pipelines.',
    fullDesc:
      'Autonomous Agentic AI credit intelligence platform moving from passive credit checks to continuous agentic credit management and user advocacy.',
    cardTags: ['Agentic AI 2.0', 'React.js', 'Python / FastAPI', 'Node.js', 'Tailwind CSS', 'Vercel & Render'],
    modalTags: ['Agentic AI 2.0', 'React.js', 'Python / FastAPI', 'Node.js', 'Tailwind CSS', 'Vercel & Render'],
    features: [
      'NTC (New-to-Credit) alternative trust scoring engine',
      'Automated credit bureau error dispute detection & drafting',
      'AI-driven interest rate negotiation & pre-default coaching workflows',
      'Full-stack React frontend connected to Python/FastAPI & Node.js microservices',
    ],
    liveUrl: 'https://acme-in.vercel.app',
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Live Demo ↗', href: 'https://acme-in.vercel.app', primary: true },
      { label: 'Source ⌂', href: 'https://github.com/shekhar847' },
    ],
  },
  {
    id: 'attendance',
    cats: ['mern', 'ai'],
    grad: 'grad-4',
    badge: 'AI / Vision',
    icon: '🤖',
    year: 'Aug. 2026',
    title: 'AI Smart Attendance System',
    shortDesc:
      'End-to-end AI facial recognition attendance platform (face-api.js & OpenCV). Features TTS voice feedback, multi-camera tracking, interactive Recharts analytics, JWT auth with OTP recovery, 1-click Excel/PDF exports, and Docker Compose orchestration.',
    fullDesc:
      'End-to-end AI facial recognition attendance platform powered by face-api.js and OpenCV with real-time verification and analytics.',
    cardTags: ['React 19', 'Python / FastAPI', 'OpenCV / face-api', 'Tailwind CSS v4', 'MySQL / SQLite', 'Docker Compose'],
    modalTags: ['React 19', 'Python / FastAPI', 'OpenCV', 'face-api.js', 'Tailwind CSS v4', 'MySQL / SQLite', 'Docker Compose'],
    features: [
      'Real-time facial recognition with TTS voice confirmation feedback',
      'Multi-camera tracking support and interactive Recharts attendance analytics',
      'JWT authentication with OTP recovery flow',
      '1-click Excel/PDF attendance exports & Docker Compose orchestration',
    ],
    liveUrl: 'https://ai-smart-attendance-system-red.vercel.app',
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Live Demo ↗', href: 'https://ai-smart-attendance-system-red.vercel.app', primary: true },
      { label: 'Source ⌂', href: 'https://github.com/shekhar847' },
    ],
  },
  {
    id: 'expense',
    cats: ['mern', 'tools'],
    grad: 'grad-3',
    badge: 'MERN Finance',
    icon: '💰',
    year: 'Mar. 2026',
    title: 'Family Expense Tracker',
    shortDesc:
      'Built a full-stack MERN expense tracker with secure authentication and user-specific expense management. Developed 10+ RESTful APIs for expense CRUD, profile management, and monthly filtering. Integrated Cloudinary, PDF export, and deployed using Render and Vercel.',
    fullDesc:
      'Full-stack MERN expense tracker with secure authentication, user-specific expense management, and visual financial insights.',
    cardTags: ['PostgreSQL', 'Express.js', 'Node.js', 'Chart.js', 'Cloudinary', 'jsPDF'],
    modalTags: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'Chart.js', 'Cloudinary', 'jsPDF'],
    features: [
      '10+ RESTful APIs for expense CRUD, profile updates, and monthly filtering',
      'Interactive spending breakdowns powered by Chart.js',
      'Cloudinary image uploads & downloadable PDF reports via jsPDF',
      'Deployed end-to-end across Vercel and Render',
    ],
    liveUrl: 'https://family-expense-tracker-orcin.vercel.app',
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Live Demo ↗', href: 'https://family-expense-tracker-orcin.vercel.app', primary: true },
      { label: 'Source ⌂', href: 'https://github.com/shekhar847' },
    ],
  },
  {
    id: 'ums',
    cats: ['mern'],
    grad: 'grad-1',
    badge: 'MERN ERP',
    icon: '🎓',
    year: 'Dec. 2025',
    title: 'University Management Web Application',
    shortDesc:
      'Developed a full-stack university management system for admissions, courses, and student records. Built RESTful APIs with Express.js and implemented CRUD operations using PostgreSQL. Designed a responsive React.js frontend following MVC architecture.',
    fullDesc:
      'Full-stack university management platform designed for handling admissions, course catalogs, and student records.',
    cardTags: ['React.js', 'Express.js', 'Node.js', 'PostgreSQL'],
    modalTags: ['React.js', 'Express.js', 'Node.js', 'PostgreSQL', 'MVC'],
    features: [
      'Structured MVC architecture with Express.js RESTful APIs',
      'Relational PostgreSQL database schema for admissions, courses, and students',
      'Responsive React.js admin & student record management interface',
    ],
    liveUrl: 'https://shekhar-ums.vercel.app',
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Live Demo ↗', href: 'https://shekhar-ums.vercel.app', primary: true },
      { label: 'Source ⌂', href: 'https://github.com/shekhar847' },
    ],
  },
  {
    id: 'marketing',
    cats: ['mern'],
    grad: 'grad-2',
    badge: 'MERN Web',
    icon: '📈',
    year: 'Aug. 2024',
    title: 'Digital Marketing Landing Page',
    shortDesc:
      'Built a responsive MERN web application with React.js frontend and Express.js backend. Integrated RESTful APIs with MongoDB and designed reusable Bootstrap UI components.',
    fullDesc:
      'Responsive MERN web application featuring an interactive marketing storefront backed by Express.js and MongoDB.',
    cardTags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    modalTags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    features: [
      'Reusable responsive UI components built with React.js and Bootstrap',
      'Express.js REST API integration persisted with MongoDB',
      'Clean landing layout optimized for lead capture',
    ],
    liveUrl: 'https://digital-marketing-landing-page-ste1-8z6x10kaa.vercel.app/',
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Live Demo ↗', href: 'https://digital-marketing-landing-page-ste1-8z6x10kaa.vercel.app/', primary: true },
      { label: 'Source ⌂', href: 'https://github.com/shekhar847' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA) — Pursuing',
    year: 'Aug. 2025 – June 2027',
    institute: 'M.I.T, Moradabad',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    year: 'Aug. 2022 – June 2025',
    institute: 'D.I.S.T, Dhampur',
  },
];

export const COURSEWORK = [
  'Object-Oriented Programming',
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Web Development',
  'Software Engineering',
  'Computer Networks',
  'Cloud Computing',
];
