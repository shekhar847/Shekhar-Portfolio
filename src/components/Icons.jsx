export function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.03 3.29 9.3 7.86 10.8.57.1.78-.25.78-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.07.78 2.16v3.2c0 .31.21.66.79.55A10.53 10.53 0 0 0 23.5 12c0-6.27-5.23-11.5-11.5-11.5z" />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45z" />
    </svg>
  );
}

export function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 6l-10 7L2 6" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export function ThemeIcon({ isLight }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {isLight ? (
        <>
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </>
      ) : (
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      )}
    </svg>
  );
}

const BADGE_LABELS = {
  html: '5',
  css: '3',
  js: 'JS',
  java: '☕',
  python: 'Py',
  sql: 'SQL',
  react: '⚛',
  node: 'Node',
  express: 'Ex',
  spring: '🍃',
  fastapi: '⚡',
  bootstrap: 'B',
  mongodb: '🍃',
  mysql: '🐬',
  postgres: '🐘',
  git: '⌥',
  postman: '🚀',
  railway: '🚆',
  vercel: '▲',
  docker: '🐳',
};

function PostmanLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#FF6C37" />
      <g transform="rotate(-42 32 32)">
        <circle cx="46" cy="32" r="6" fill="#FFFFFF" />
        <rect x="24" y="26.5" width="14" height="11" rx="4.5" fill="#FFFFFF" />
        <path d="M24 29L11 32L24 35Z" fill="#FFFFFF" />
        <path d="M27 26.5L21 20.5L32 26.5Z" fill="#FFFFFF" opacity="0.88" />
        <circle cx="47.2" cy="31" r="1.4" fill="#FF6C37" />
      </g>
    </svg>
  );
}

export function TechBadgeIcon({ iconKey, color }) {
  if (iconKey === 'postman') {
    return (
      <span
        className="skill-tile-badge"
        style={{
          '--badge-color': color,
          background: `${color}1f`,
          borderColor: `${color}66`,
        }}
      >
        <PostmanLogo />
      </span>
    );
  }

  const sym = BADGE_LABELS[iconKey] || '◆';
  return (
    <span
      className="skill-tile-badge"
      style={{
        '--badge-color': color,
        background: `${color}1f`,
        borderColor: `${color}66`,
        color: color,
      }}
    >
      {sym}
    </span>
  );
}
