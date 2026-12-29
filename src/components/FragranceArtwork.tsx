import type { Fragrance } from '../data/fragrances';

interface FragranceArtworkProps {
  fragrance: Fragrance;
  className?: string;
}

export function FragranceArtwork({ fragrance, className = '' }: FragranceArtworkProps) {
  const { id, index, name, palette } = fragrance;
  const bgId = `bg-${id}`;
  const glowId = `glow-${id}`;
  const liquidId = `liquid-${id}`;
  const glassId = `glass-${id}`;
  const capId = `cap-${id}`;

  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(165deg, ${palette.bgTop} 0%, ${palette.bgBottom} 100%)`,
      }}
      role="img"
      aria-label={`${name} signature fragrance flacon illustration`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.bgTop} />
            <stop offset="100%" stopColor={palette.bgBottom} />
          </linearGradient>

          <radialGradient id={glowId} cx="50%" cy="54%" r="44%">
            <stop offset="0%" stopColor={palette.glow} stopOpacity="1" />
            <stop offset="100%" stopColor={palette.bgBottom} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={liquidId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.liquidTop} stopOpacity="0.9" />
            <stop offset="100%" stopColor={palette.liquidBottom} stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id={capId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.cap} stopOpacity="0.72" />
            <stop offset="35%" stopColor="#fff7eb" stopOpacity="0.95" />
            <stop offset="70%" stopColor={palette.cap} stopOpacity="0.88" />
            <stop offset="100%" stopColor="#262938" stopOpacity="0.85" />
          </linearGradient>

          <clipPath id={`clip-bottle-${id}`}>
            <rect x="150" y="106" width="100" height="122" rx="10" />
          </clipPath>
        </defs>

        <rect width="400" height="300" fill={`url(#${bgId})`} />
        <ellipse cx="200" cy="166" rx="165" ry="118" fill={`url(#${glowId})`} />

        {/* Subtle horizon line */}
        <line
          x1="36"
          y1="210"
          x2="364"
          y2="210"
          stroke={palette.accentText}
          strokeOpacity="0.2"
          strokeWidth="0.75"
        />

        {/* Delicate wave contours echoing the VESEL emblem */}
        <path
          d="M0 232 C 65 216, 130 246, 200 230 C 270 214, 335 244, 400 226 L 400 300 L 0 300 Z"
          fill={palette.waveBack}
        />
        <path
          d="M0 252 C 75 236, 145 268, 225 249 C 295 233, 355 258, 400 246 L 400 300 L 0 300 Z"
          fill={palette.waveFront}
        />

        {/* Reflection / pedestal shadow */}
        <ellipse cx="200" cy="238" rx="64" ry="8" fill="#04070f" fillOpacity="0.65" />

        {/* Spray neck / collar */}
        <rect
          x="185"
          y="87"
          width="30"
          height="19"
          rx="2"
          fill={`url(#${capId})`}
          opacity="0.92"
        />
        <rect x="180" y="101" width="40" height="5" rx="1.5" fill={palette.cap} opacity="0.8" />

        {/* Weighted sculpted cap */}
        <rect
          x="176"
          y="50"
          width="48"
          height="37"
          rx="4"
          fill={`url(#${capId})`}
        />
        <line
          x1="176"
          y1="56"
          x2="224"
          y2="56"
          stroke="#ffffff"
          strokeOpacity="0.4"
          strokeWidth="0.75"
        />

        {/* Outer glass bottle */}
        <rect
          x="146"
          y="106"
          width="108"
          height="130"
          rx="12"
          fill="#090e1c"
          fillOpacity="0.58"
          stroke={palette.accentText}
          strokeOpacity="0.34"
          strokeWidth="1"
        />

        {/* Liquid fill inside bottle */}
        <g clipPath={`url(#clip-bottle-${id})`}>
          <rect x="148" y="130" width="104" height="106" fill={`url(#${liquidId})`} />
          <path
            d="M148 130 Q 175 125, 200 130 T 252 130 L 252 136 L 148 136 Z"
            fill="#ffffff"
            fillOpacity="0.26"
          />
          {/* Subtle dip tube */}
          <line
            x1="200"
            y1="106"
            x2="200"
            y2="224"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
        </g>

        {/* Glass thickness base */}
        <rect
          x="150"
          y="222"
          width="100"
          height="10"
          rx="3"
          fill="#ffffff"
          fillOpacity="0.14"
        />

        {/* Glass sheen overlay */}
        <rect x="146" y="106" width="108" height="130" rx="12" fill={`url(#${glassId})`} />
        <rect x="155" y="114" width="6" height="104" rx="3" fill="#ffffff" fillOpacity="0.2" />
        <rect x="239" y="118" width="3" height="94" rx="1.5" fill="#ffffff" fillOpacity="0.14" />

        {/* Editorial bottle label */}
        <rect
          x="166"
          y="148"
          width="68"
          height="56"
          rx="2"
          fill="#0a0f1d"
          fillOpacity="0.92"
          stroke="#e8b77a"
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />
        <text
          x="200"
          y="164"
          textAnchor="middle"
          fill="#e8b77a"
          fontSize="6.5"
          letterSpacing="2.4"
          fontFamily="DM Sans, sans-serif"
        >
          VESEL
        </text>
        <line
          x1="184"
          y1="170"
          x2="216"
          y2="170"
          stroke="#e8b77a"
          strokeOpacity="0.4"
          strokeWidth="0.6"
        />
        <text
          x="200"
          y="184"
          textAnchor="middle"
          fill="#f5eee5"
          fontSize={name.length > 12 ? '8.2' : '9.5'}
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="600"
          letterSpacing="0.4"
        >
          {name}
        </text>
        <text
          x="200"
          y="196"
          textAnchor="middle"
          fill="#b5c0d2"
          fontSize="5.2"
          letterSpacing="1.6"
          fontFamily="DM Sans, sans-serif"
        >
          NO. {index}
        </text>
      </svg>
    </div>
  );
}
