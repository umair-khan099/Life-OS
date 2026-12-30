import { useId } from 'react';

export function GoalArtwork({ type = 'rocket', className = '' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 360 170"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--sky-top)" />
          <stop offset="100%" stopColor="#121611" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="var(--sky-glow)" stopOpacity="0.42" />
          <stop offset="100%" stopColor="var(--sky-top)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="170" fill={`url(#bg-${uid})`} />
      <rect width="360" height="170" fill={`url(#glow-${uid})`} />

      {/* Subtle stars */}
      <g fill="white" opacity="0.35">
        <circle cx="42" cy="28" r="1.2" />
        <circle cx="310" cy="36" r="1.5" />
        <circle cx="275" cy="22" r="0.9" />
        <circle cx="88" cy="48" r="1" />
        <circle cx="155" cy="24" r="1" />
      </g>

      {type === 'rocket' && (
        <g>
          <circle cx="180" cy="100" r="46" fill="var(--sky-glow)" opacity="0.22" />
          {/* Laptop base */}
          <rect x="92" y="108" width="176" height="58" rx="8" fill="#171A17" stroke="rgba(255,255,255,0.12)" />
          <rect x="110" y="124" width="60" height="6" rx="3" fill="var(--accent)" opacity="0.55" />
          <rect x="110" y="138" width="90" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
          {/* Rocket */}
          <g transform="translate(215, 32)">
            <path d="M22 0 C38 18 42 42 42 74 L2 74 C2 42 6 18 22 0 Z" fill="#2A3129" stroke="rgba(255,255,255,0.22)" />
            <path d="M22 0 C30 12 34 22 36 30 L8 30 C10 22 14 12 22 0 Z" fill="var(--accent)" />
            <circle cx="22" cy="48" r="9" fill="#0B0D0C" stroke="var(--accent)" strokeWidth="2.5" />
            <path d="M2 58 L-10 78 L2 74 Z" fill="var(--hill-1)" />
            <path d="M42 58 L54 78 L42 74 Z" fill="var(--hill-1)" />
            <path d="M14 74 L22 98 L30 74 Z" fill="var(--accent)" opacity="0.85" />
          </g>
        </g>
      )}

      {type === 'chart' && (
        <g>
          <circle cx="270" cy="48" r="28" fill="var(--sky-glow)" opacity="0.7" />
          <g fill="var(--accent)" opacity="0.2">
            <rect x="44" y="114" width="38" height="56" rx="4" />
            <rect x="104" y="96" width="38" height="74" rx="4" />
            <rect x="164" y="76" width="38" height="94" rx="4" />
            <rect x="224" y="54" width="38" height="116" rx="4" />
            <rect x="284" y="34" width="38" height="136" rx="4" />
          </g>
          <polyline
            points="44,126 112,102 182,84 248,54 316,28"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="112" cy="102" r="5" fill="#fff" />
          <circle cx="182" cy="84" r="5" fill="#fff" />
          <circle cx="248" cy="54" r="5" fill="#fff" />
          <path d="M306 24 L322 24 L320 40" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {type === 'mountain' && (
        <g>
          <circle cx="180" cy="64" r="32" fill="var(--sky-glow)" opacity="0.85" />
          <polygon points="30,170 120,66 210,170" fill="var(--hill-1)" />
          <polygon points="150,170 250,48 350,170" fill="#1F2816" />
          <polygon points="250,48 228,88 248,80 264,92 276,84" fill="var(--accent)" opacity="0.7" />
          <path d="M250 48 L250 28 L266 35 L250 41" fill="var(--accent)" stroke="var(--accent)" strokeWidth="2" />
        </g>
      )}

      {type === 'compass' && (
        <g>
          <circle cx="180" cy="86" r="52" fill="#151915" stroke="var(--accent)" strokeWidth="2" opacity="0.85" />
          <circle cx="180" cy="86" r="42" fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 5" />
          <polygon points="180,44 190,86 180,94 170,86" fill="var(--accent)" />
          <polygon points="180,128 190,86 180,78 170,86" fill="rgba(255,255,255,0.28)" />
          <circle cx="180" cy="86" r="5" fill="#0B0D0C" stroke="#fff" strokeWidth="2" />
        </g>
      )}

      {type === 'trophy' && (
        <g>
          <circle cx="180" cy="76" r="44" fill="var(--sky-glow)" opacity="0.2" />
          <path d="M142 42 H218 V76 C218 98 202 114 180 114 C158 114 142 98 142 76 Z" fill="var(--accent)" />
          <path d="M142 52 H126 C126 76 134 88 146 88" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
          <path d="M218 52 H234 C234 76 226 88 214 88" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
          <rect x="172" y="114" width="16" height="22" fill="rgba(255,255,255,0.75)" />
          <rect x="150" y="134" width="60" height="18" rx="4" fill="#181C19" stroke="rgba(255,255,255,0.2)" />
        </g>
      )}

      {type === 'sunrise' && (
        <g>
          <circle cx="180" cy="96" r="42" fill="var(--sky-glow)" opacity="0.82" />
          <path d="M0 118 Q90 92 180 112 T360 104 V170 H0 Z" fill="var(--hill-1)" />
          <path d="M0 132 Q120 112 240 128 T360 124 V170 H0 Z" fill="#131710" />
          <rect x="148" y="142" width="64" height="3" rx="1.5" fill="var(--accent)" opacity="0.45" />
          <rect x="160" y="150" width="40" height="2.5" rx="1.2" fill="var(--accent)" opacity="0.3" />
        </g>
      )}

      {type === 'spark' && (
        <g>
          <circle cx="180" cy="84" r="48" fill="var(--accent)" opacity="0.16" />
          <path
            d="M180 28 L194 70 L236 84 L194 98 L180 140 L166 98 L124 84 L166 70 Z"
            fill="var(--accent)"
          />
          <circle cx="180" cy="84" r="10" fill="#0B0D0C" />
        </g>
      )}

      {type === 'book' && (
        <g>
          <circle cx="180" cy="60" r="36" fill="var(--sky-glow)" opacity="0.24" />
          <path d="M180 56 C152 44 124 44 104 54 V126 C124 116 152 116 180 128 Z" fill="#1C221A" stroke="var(--accent)" strokeWidth="2.5" />
          <path d="M180 56 C208 44 236 44 256 54 V126 C236 116 208 116 180 128 Z" fill="#232B20" stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="124" y1="74" x2="162" y2="74" stroke="rgba(255,255,255,0.28)" strokeWidth="3" strokeLinecap="round" />
          <line x1="124" y1="88" x2="156" y2="88" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
          <line x1="198" y1="74" x2="236" y2="74" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <line x1="198" y1="88" x2="230" y2="88" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
