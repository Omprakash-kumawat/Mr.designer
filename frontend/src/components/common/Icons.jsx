// Lightweight, crisp inline SVG icon set (zero extra dependencies)

const base = (size = 20, className = '', extra = {}) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className,
  'aria-hidden': 'true',
  ...extra,
});

export const IconSearch = ({ size = 18, className = '' }) => (
  <svg {...base(size, className)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const IconCart = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
    <path d="M2 3h3l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.5L21 7H6" />
  </svg>
);

export const IconChevronDown = ({ size = 16, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconChevronRight = ({ size = 16, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const IconChevronLeft = ({ size = 16, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);

export const IconArrowRight = ({ size = 16, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconMenu = ({ size = 22, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconClose = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const IconUser = ({ size = 19, className = '' }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

export const IconTrash = ({ size = 17, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);

export const IconPlus = ({ size = 15, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = ({ size = 15, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M5 12h14" />
  </svg>
);

export const IconCheck = ({ size = 16, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

export const IconFilter = ({ size = 17, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M3 5h18M6 12h12M10 19h4" />
  </svg>
);

export const IconStar = ({ size = 15, filled = true, className = '' }) => (
  <svg
    {...base(size, className, {
      fill: filled ? 'currentColor' : 'none',
      strokeWidth: 1.7,
    })}
  >
    <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
  </svg>
);

export const IconTruck = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M3 6h11v11H3z" />
    <path d="M14 10h4l3 3v4h-7V10Z" />
    <circle cx="7.5" cy="18.5" r="1.5" />
    <circle cx="17.5" cy="18.5" r="1.5" />
  </svg>
);

export const IconShield = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M12 3 4 6v6c0 5 3.4 8.2 8 9.5 4.6-1.3 8-4.5 8-9.5V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const IconSparkles = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M12 3l1.6 4.8L18.5 9.5l-4.9 1.6L12 16l-1.6-4.9L5.5 9.5l4.9-1.7L12 3Z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
  </svg>
);

export const IconClock = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconLayers = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 16 9 5 9-5" />
  </svg>
);

export const IconTag = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M20 12 12 20 3 11V4h7l10 8Z" />
    <circle cx="7.5" cy="8.5" r="1.2" />
  </svg>
);

export const IconPrinter = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M7 8V3h10v5" />
    <rect x="3" y="8" width="18" height="9" rx="2" />
    <rect x="7" y="14" width="10" height="7" rx="1" />
  </svg>
);

export const IconGift = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
    <path d="M12 8v13" />
    <path d="M12 8c-2 0-4-1-4-2.5S9.5 3 11 4.5L12 8Zm0 0c2 0 4-1 4-2.5S14.5 3 13 4.5L12 8Z" />
  </svg>
);

export const IconZap = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
  </svg>
);

export const IconPhone = ({ size = 18, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 5.2 12.8 19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6.1 6.1l1.4-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const IconMail = ({ size = 18, className = '' }) => (
  <svg {...base(size, className)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const IconMapPin = ({ size = 18, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const IconZoomIn = ({ size = 18, className = '' }) => (
  <svg {...base(size, className)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
  </svg>
);

export const IconInfo = ({ size = 18, className = '' }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);

export const IconBag = ({ size = 20, className = '' }) => (
  <svg {...base(size, className)}>
    <path d="M6 7h12l1 13H5L6 7Z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
);

export const IconWhatsApp = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.18-4.96-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.16.07.15.12.32.02.51-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.23 1.61 1.99 1.1.98 2.03 1.29 2.32 1.43.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.21.55.34.07.12.07.7-.17 1.38Z" />
  </svg>
);
