import { useId } from 'react';
import { getThemeById } from '../../constants/themes';

export function SkyBanner({
  themeId,
  className = '',
  sunProgress = 0.65,
  compact = false,
  children,
}) {
  const uid = useId().replace(/:/g, '');
  const t = themeId ? getThemeById(themeId) : null;

  const skyTop = t ? t.skyTop : 'var(--sky-top)';
  const skyMid = t ? t.skyMid : 'var(--sky-mid)';
  const skyGlow = t ? t.skyGlow : 'var(--sky-glow)';
  const hill1 = t ? t.hill1 : 'var(--hill-1)';
  const hill2 = t ? t.hill2 : 'var(--hill-2)';
  const hill3 = t ? t.hill3 : 'var(--hill-3)';
  const waterTop = t ? t.waterTop : 'var(--water-top)';
  const waterBottom = t ? t.waterBottom : 'var(--water-bottom)';

  // Raise sun higher as daily progress increases
  const sunCy = compact ? 52 : 112 - Math.max(0, Math.min(1, sunProgress)) * 34;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="68%" stopColor={skyMid} />
            <stop offset="100%" stopColor={skyTop} />
          </linearGradient>
          <radialGradient id={`halo-${uid}`} cx="56%" cy={`${(sunCy / 220) * 100}%`} r="45%">
            <stop offset="0%" stopColor={skyGlow} stopOpacity="0.58" />
            <stop offset="40%" stopColor={skyMid} stopOpacity="0.28" />
            <stop offset="100%" stopColor={skyTop} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`sun-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="100%" stopColor={skyGlow} stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={`water-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={waterTop} />
            <stop offset="100%" stopColor={waterBottom} />
          </linearGradient>
        </defs>

        {/* Sky background */}
        <rect width="400" height="220" fill={`url(#sky-${uid})`} />
        <rect width="400" height="220" fill={`url(#halo-${uid})`} />

        {/* Subtle stars */}
        <g fill="#FFFFFF" opacity="0.45">
          <circle cx="48" cy="34" r="0.9" />
          <circle cx="94" cy="52" r="0.7" />
          <circle cx="142" cy="24" r="1" />
          <circle cx="298" cy="28" r="0.8" />
          <circle cx="348" cy="46" r="1" />
          <circle cx="368" cy="22" r="0.7" />
          <circle cx="26" cy="70" r="0.6" />
          <circle cx="262" cy="58" r="0.6" />
        </g>

        {/* Minimal birds */}
        {!compact && (
          <g stroke="#0B0D0C" strokeOpacity="0.38" strokeWidth="1.2" fill="none" strokeLinecap="round">
            <path d="M122 52 q4 -4 8 0 q4 -4 8 0" />
            <path d="M142 64 q3 -3 6 0 q3 -3 6 0" />
            <path d="M108 66 q2.5 -2.5 5 0 q2.5 -2.5 5 0" />
          </g>
        )}

        {/* Glowing Sun / Moon */}
        <circle
          cx="224"
          cy={sunCy}
          r={compact ? 22 : 34}
          fill={`url(#sun-${uid})`}
          className="animate-sun-glow"
        />

        {/* Layered Hills */}
        <path
          d="M0 144 Q75 112 162 134 T328 122 L400 132 L400 165 L0 165 Z"
          fill={hill1}
        />
        <path
          d="M0 152 Q95 130 198 146 T400 138 L400 172 L0 172 Z"
          fill={hill2}
        />
        <path
          d="M0 160 Q110 142 224 156 T400 148 L400 174 L0 174 Z"
          fill={hill3}
        />

        {/* Lake Water */}
        <rect x="0" y="160" width="400" height="60" fill={`url(#water-${uid})`} />

        {/* Water reflections */}
        <g fill={skyGlow} opacity="0.22">
          <rect x="196" y="166" width="56" height="2" rx="1" />
          <rect x="206" y="172" width="38" height="2" rx="1" />
          <rect x="212" y="179" width="24" height="1.8" rx="1" />
          <rect x="198" y="187" width="46" height="1.5" rx="0.8" opacity="0.6" />
          <rect x="216" y="196" width="20" height="1.5" rx="0.8" opacity="0.4" />
        </g>
      </svg>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
