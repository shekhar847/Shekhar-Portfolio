export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_ROLES = [
  'Full Stack Developer',
  'Java & Spring Boot Engineer',
  'MERN Stack Architect',
  'AI Systems Builder',
];

export const EDUCATION_JOURNEY = [
  {
    period: '2025 – 2027',
    title: 'Master of Computer Applications (MCA)',
    org: 'M.I.T, Moradabad · AKTU Lucknow',
    meta: 'Pursuing · Full-Stack & Cloud',
  },
  {
    period: '2022 – 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'D.I.S.T, Dhampur',
    meta: 'Core CS, DBMS & Web Dev',
  },
  {
    period: 'June – July 2026',
    title: 'Web Development Internship',
    org: 'Nexorium EdTech',
    meta: 'MERN Stack & REST APIs',
  },
];

export const SKILL_TABS = [
  { key: 'all', label: 'All Skills' },
  { key: 'languages', label: 'Languages' },
  { key: 'web', label: 'Web Tech' },
  { key: 'databases', label: 'Databases' },
  { key: 'tools', label: 'Tools & Cloud' },
];

export const SKILL_ITEMS = [
  { name: 'HTML5', cat: 'web', iconKey: 'html', color: '#e34f26' },
  { name: 'CSS3', cat: 'web', iconKey: 'css', color: '#1572b6' },
  { name: 'JavaScript', cat: 'languages', iconKey: 'js', color: '#f7df1e' },
  { name: 'Core Java', cat: 'languages', iconKey: 'java', color: '#ed8b00' },
  { name: 'Python', cat: 'languages', iconKey: 'python', color: '#3776ab' },
  { name: 'React.js', cat: 'web', iconKey: 'react', color: '#61dafb' },
  { name: 'Node.js', cat: 'web', iconKey: 'node', color: '#339933' },
  { name: 'Express.js', cat: 'web', iconKey: 'express', color: '#94a3b8' },
  { name: 'Spring Boot', cat: 'web', iconKey: 'spring', color: '#6db33f' },
  { name: 'FastAPI', cat: 'web', iconKey: 'fastapi', color: '#009688' },
  { name: 'Bootstrap', cat: 'web', iconKey: 'bootstrap', color: '#7952b3' },
  { name: 'MongoDB', cat: 'databases', iconKey: 'mongodb', color: '#47a248' },
  { name: 'MySQL', cat: 'databases', iconKey: 'mysql', color: '#4479a1' },
  { name: 'Git & GitHub', cat: 'tools', iconKey: 'git', color: '#f05032' },
  { name: 'Postman', cat: 'tools', iconKey: 'postman', color: '#ff6c37' },
  { name: 'Railway', cat: 'tools', iconKey: 'railway', color: '#c084fc' },
  { name: 'Vercel', cat: 'tools', iconKey: 'vercel', color: '#e2e8f0' },
  { name: 'Docker', cat: 'tools', iconKey: 'docker', color: '#2496ed' },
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
    id: 'attendance',
    cats: ['mern', 'ai'],
    grad: 'grad-4',
    badge: 'AI / Vision',
    icon: '🤖',
    year: 'Aug. 2026',
    title: 'AI Smart Attendance System',
    image: '/assets/projects/attendance.jpg',
    previewLabel: 'Real-Time Biometric Face Recognition',
    previewStats: ['OpenCV / face-api', 'TTS Voice', 'PDF & Excel'],
    shortDesc:
      'End-to-end AI facial recognition attendance platform (face-api.js & OpenCV) with TTS voice feedback, multi-camera tracking, Recharts analytics, JWT + OTP recovery, and Docker Compose orchestration.',
    fullDesc:
      'End-to-end AI facial recognition attendance platform powered by face-api.js and OpenCV with real-time verification and analytics.',
    cardTags: ['React 19', 'FastAPI', 'OpenCV', 'Tailwind v4', 'Docker'],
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
    id: 'seatflow',
    cats: ['java', 'ai', 'tools'],
    grad: 'grad-6',
    badge: 'Full-Stack SaaS',
    icon: '📚',
    year: 'Dec. 2026',
    title: 'SeatFlow — Library Seat & Shift Manager',
    image: '/assets/projects/seatflow.jpg',
    previewLabel: 'Multi-Branch Seat & Shift SaaS',
    previewStats: ['48 Seats Live', 'UPI & QR Gate', 'Owner / Staff RBAC'],
    shortDesc:
      'Multi-branch SaaS web app for self-study libraries with drag-and-drop floor plan, shift conflict detection, partial payments & UPI/QR PDF receipts, camera QR attendance gate, expense analytics, and public inquiry portal.',
    fullDesc:
      'Full-stack multi-branch SaaS web application built for self-study and reading library owners to manage seats, shifts, partial/full fee collection, renewals, expenses, QR attendance, staff roles, and multi-branch operations.',
    cardTags: ['Java 17', 'Spring Boot', 'React 19', 'MySQL', 'JWT', 'Railway'],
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
    id: 'expense',
    cats: ['mern', 'tools'],
    grad: 'grad-3',
    badge: 'MERN Finance',
    icon: '💰',
    year: 'Mar. 2026',
    title: 'ExpenseIQ — Family Expense Tracker',
    image: '/assets/projects/expense.png',
    previewLabel: 'Personal & Family Finance Analytics',
    previewStats: ['10+ REST APIs', 'Chart.js', 'PDF Reports'],
    shortDesc:
      'Full-stack expense tracker with secure authentication, 10+ RESTful APIs for expense CRUD and monthly filtering, Chart.js analytics, Cloudinary uploads, and PDF export deployed on Render & Vercel.',
    fullDesc:
      'Full-stack MERN expense tracker with secure authentication, user-specific expense management, and visual financial insights.',
    cardTags: ['PostgreSQL', 'Express.js', 'Node.js', 'Chart.js', 'jsPDF'],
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
    id: 'shopsphere',
    cats: ['mern'],
    grad: 'grad-4',
    badge: 'MERN E-Commerce',
    icon: '🛍️',
    year: '2026',
    title: 'ShopSphere — E-Commerce Platform',
    image: '/assets/projects/shopsphere.jpg',
    previewLabel: 'Full-Stack MERN Storefront',
    previewStats: ['Cart & Wishlist', 'Payments', 'Admin Analytics'],
    shortDesc:
      'Full-stack MERN e-commerce application featuring product catalog, JWT authentication, cart & wishlist management, order tracking, payment integration, and an admin analytics dashboard.',
    fullDesc:
      'Full-stack MERN e-commerce platform with customer storefront, cart, wishlist, order lifecycle, payment integration, and admin analytics dashboard.',
    cardTags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    modalTags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Auth', 'Admin Dashboard'],
    features: [
      'Responsive product storefront with category browsing, search, and wishlist',
      'Persistent cart, checkout workflow, and order history tracking',
      'Role-based admin dashboard for product inventory and sales analytics',
    ],
    liveUrl: null,
    sourceUrl: 'https://github.com/shekhar847',
    modalLinks: [
      { label: 'Source Code ⌂', href: 'https://github.com/shekhar847', primary: true },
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
    image: '/assets/projects/ums.jpg',
    previewLabel: 'Admissions & Academic Records ERP',
    previewStats: ['MVC Architecture', 'PostgreSQL', 'CRUD Portal'],
    shortDesc:
      'Full-stack university management system for admissions, courses, and student records. Built RESTful APIs with Express.js and PostgreSQL alongside a responsive React.js MVC frontend.',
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
    id: 'acme',
    cats: ['ai', 'mern'],
    grad: 'grad-5',
    badge: 'Agentic AI',
    icon: '💳',
    year: 'Aug. 2026',
    title: 'ACME-IN — Agentic AI Credit Core',
    image: '/assets/projects/acme.jpg',
    previewLabel: 'Autonomous Credit Intelligence',
    previewStats: ['NTC Scoring', 'Dispute Agents', 'FastAPI + React'],
    shortDesc:
      'Autonomous Agentic AI credit intelligence platform moving from passive credit checks to continuous agentic management — featuring NTC trust scoring, automated bureau error disputes, and pre-default coaching.',
    fullDesc:
      'Autonomous Agentic AI credit intelligence platform moving from passive credit checks to continuous agentic credit management and user advocacy.',
    cardTags: ['Agentic AI 2.0', 'React.js', 'FastAPI', 'Node.js', 'Tailwind'],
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
    id: 'marketing',
    cats: ['mern'],
    grad: 'grad-2',
    badge: 'MERN Web',
    icon: '📈',
    year: 'Aug. 2024',
    title: 'Digital Marketing Landing Page',
    image: '/assets/projects/marketing.jpg',
    previewLabel: 'Campaign & Lead Capture Web App',
    previewStats: ['Bootstrap UI', 'MongoDB', 'Express API'],
    shortDesc:
      'Responsive MERN web application with React.js frontend, Express.js backend, MongoDB RESTful APIs, and reusable Bootstrap UI components.',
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

export const EXPERIENCE_CARDS = [
  {
    tag: 'INTERNSHIP',
    role: 'Web Development Intern',
    org: 'Nexorium EdTech',
    meta: 'June 2026 – July 2026  ·  Remote / On-site',
    desc: 'Developed multiple full-stack web applications using the MERN stack, built responsive React frontends, secure RESTful APIs with authentication, and deployed production builds via Vercel and Render.',
    skills: ['MERN', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'MVC'],
  },
  {
    tag: 'CERTIFICATION & TRAINING',
    role: 'Certificate of Internship',
    org: 'Nexorium EdTech · Web Development',
    meta: '01 Jun 2026 – 30 Jun 2026  ·  ID: NEX-INT-2026-MC02',
    desc: 'Awarded official Certificate of Internship for completing professional Web Development training with strong technical proficiency, version control via Git/GitHub, and end-to-end full-stack delivery.',
    link: { label: 'View Certificate ↗', href: '/assets/Nexorium_Certificate_Shekhar_Kumar.pdf' },
    skills: ['Full Stack', 'REST APIs', 'Git / GitHub', 'Vercel', 'Render'],
  },
];
