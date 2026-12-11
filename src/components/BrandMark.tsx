interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 32, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="mia-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12213D" />
          <stop offset="100%" stopColor="#070B14" />
        </linearGradient>
        <linearGradient id="mia-gold" x1="16" y1="12" x2="48" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0CF85" />
          <stop offset="100%" stopColor="#C69546" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="12" fill="url(#mia-bg)" />
      <rect
        x="5"
        y="5"
        width="54"
        height="54"
        rx="8.5"
        stroke="url(#mia-gold)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M16 46V24L32 15L48 24V46"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 24L32 35L48 24"
        stroke="url(#mia-gold)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 35V46"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M32 11L35.2 15L32 19L28.8 15L32 11Z" fill="url(#mia-gold)" />
    </svg>
  );
}
