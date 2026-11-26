// Inline SVG icons. All are decorative unless a title is passed.

const base = (props) => ({
  'aria-hidden': props.title ? undefined : true,
  role: props.title ? 'img' : undefined,
  focusable: 'false',
  ...props,
});

export function ArrowLeft(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="M20 12H4m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Plus(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Close(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Check(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDown(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Menu(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Copyright(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...base(props)}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 9.4A4 4 0 1 0 15 14.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Instagram(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" {...base(props)}>
      <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function Facebook(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" {...base(props)}>
      <path
        fill="currentColor"
        d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07Z"
      />
    </svg>
  );
}

export function LinkedIn(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" {...base(props)}>
      <path
        fill="currentColor"
        d="M22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2ZM7.1 20.5H3.6V9h3.5v11.5ZM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1Zm15.2 13.1H17v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.5V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.5v6.3Z"
      />
    </svg>
  );
}

export function YouTube(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" {...base(props)}>
      <path
        fill="currentColor"
        d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"
      />
    </svg>
  );
}

/* Brand badges used on partner cards (40px circles, matching the design) */
export function BrandBadge({ brand, size = 40 }) {
  const common = { width: size, height: size, viewBox: '0 0 40 40', 'aria-hidden': true };
  switch (brand) {
    case 'twitter':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#fff" />
          <path
            fill="#1D9BF0"
            d="M30.5 13.6c-.8.3-1.6.6-2.5.7.9-.5 1.6-1.4 1.9-2.4-.8.5-1.8.9-2.7 1.1a4.3 4.3 0 0 0-7.4 3.9c-3.6-.2-6.8-1.9-8.9-4.5-.4.6-.6 1.4-.6 2.2 0 1.5.8 2.8 1.9 3.6-.7 0-1.4-.2-1.9-.5v.1c0 2.1 1.5 3.8 3.4 4.2-.6.2-1.3.2-1.9.1.5 1.7 2.1 3 4 3a8.6 8.6 0 0 1-6.3 1.8 12.2 12.2 0 0 0 6.6 1.9c7.9 0 12.2-6.5 12.2-12.2v-.6c.9-.6 1.6-1.4 2.2-2.4Z"
          />
        </svg>
      );
    case 'pinterest':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#E60023" />
          <path
            fill="#fff"
            d="M20.6 8.5c-6.3 0-9.5 4.5-9.5 8.3 0 2.3.9 4.3 2.7 5.1.3.1.6 0 .7-.3l.3-1c.1-.4 0-.5-.2-.8-.5-.6-.9-1.5-.9-2.6 0-3.4 2.5-6.4 6.5-6.4 3.6 0 5.5 2.2 5.5 5.1 0 3.8-1.7 7-4.2 7-1.4 0-2.4-1.1-2.1-2.6.4-1.7 1.2-3.5 1.2-4.7 0-1.1-.6-2-1.8-2-1.4 0-2.6 1.5-2.6 3.5 0 1.3.4 2.1.4 2.1l-1.8 7.4c-.5 2.2-.1 4.9 0 5.2 0 .2.2.2.3.1.1-.2 1.8-2.2 2.3-4.3l.9-3.5c.4.9 1.7 1.6 3.1 1.6 4.1 0 6.9-3.7 6.9-8.7 0-3.7-3.2-7.3-8.2-7.3Z"
          />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#FF0000" />
          <path fill="#fff" d="M17 14.5v11l9-5.5-9-5.5Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="ig-grad" x1="0" y1="40" x2="40" y2="0">
              <stop offset="0" stopColor="#FEDA75" />
              <stop offset=".35" stopColor="#FA7E1E" />
              <stop offset=".6" stopColor="#D62976" />
              <stop offset="1" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#ig-grad)" />
          <rect x="11" y="11" width="18" height="18" rx="5" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="20" cy="20" r="4.2" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="25.2" cy="14.8" r="1.2" fill="#fff" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#0A66C2" />
          <path
            fill="#fff"
            d="M14.6 28h-3.3V17.3h3.3V28Zm-1.6-12.2a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM29 28h-3.3v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V28h-3.3V17.3h3.2v1.5c.4-.8 1.5-1.7 3.1-1.7 3.4 0 4 2.2 4 5.1V28Z"
          />
        </svg>
      );
    case 'facebook':
    default:
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#1877F2" />
          <path fill="#fff" d="M22 32V21.6h3.4l.5-4H22V15c0-1.2.3-1.9 2-1.9h2.1V9.5c-.4 0-1.6-.2-3-.2-3 0-5 1.8-5 5.2v3.1h-3.4v4H18V32h4Z" />
        </svg>
      );
  }
}

/* Interest icons for the Collaborate With Us cards */
export function InterestIcon({ name, className }) {
  const p = { viewBox: '0 0 32 32', width: 32, height: 32, fill: 'none', 'aria-hidden': true, className };
  const s = { stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'handshake':
      return (
        <svg {...p}>
          <path {...s} d="M3 13l5-5 6 3 4-2 5 1 6 5" />
          <path {...s} d="M3 13l8 8c1 1 2.5 1 3.5 0L20 16l-4-3-3 2" />
          <path {...s} d="M29 14l-6 7-2-2M17 23l-2-2" />
        </svg>
      );
    case 'content':
      return (
        <svg {...p}>
          <rect {...s} x="4" y="7" width="24" height="18" rx="4" />
          <path {...s} d="M13.5 12.5v7l6-3.5-6-3.5Z" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...p}>
          <path {...s} d="M16 3l2.6 7.4L26 13l-7.4 2.6L16 23l-2.6-7.4L6 13l7.4-2.6L16 3Z" />
          <path {...s} d="M25 22l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" />
        </svg>
      );
    case 'event':
      return (
        <svg {...p}>
          <rect {...s} x="4" y="7" width="24" height="21" rx="4" />
          <path {...s} d="M4 13h24M11 4v6M21 4v6" />
          <path {...s} d="M16 17l1.3 2.7 2.7.3-2 1.9.5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-1.9 2.7-.3L16 17Z" />
        </svg>
      );
    case 'creator':
      return (
        <svg {...p}>
          <circle {...s} cx="12" cy="11" r="5" />
          <path {...s} d="M3 27c1-5 4.5-7.5 9-7.5s8 2.5 9 7.5" />
          <path {...s} d="M22 6h7M25.5 2.5v7" />
        </svg>
      );
    case 'heart':
    default:
      return (
        <svg {...p}>
          <path {...s} d="M16 27S4 20 4 11.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 12 3.5C28 20 16 27 16 27Z" />
        </svg>
      );
  }
}

export function PaperPlane(props) {
  return (
    <svg viewBox="0 0 120 100" width="120" height="100" fill="none" {...base(props)}>
      <path d="M6 44 112 6 84 92 58 62 6 44Z" fill="#fff" stroke="#1f392c" strokeWidth="3" strokeLinejoin="round" />
      <path d="M112 6 58 62l-4 28 16-20" fill="#ffadf2" stroke="#1f392c" strokeWidth="3" strokeLinejoin="round" />
      <path d="M112 6 58 62" stroke="#1f392c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
