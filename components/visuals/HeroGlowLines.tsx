export function HeroGlowLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle warm radial ambient aura behind the devices */}
      <div className="absolute -right-12 top-1/2 h-[32rem] w-[36rem] -translate-y-1/2 rounded-full bg-forest/16 blur-3xl" />

      <svg
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="streak1" x1="280" y1="540" x2="1440" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ed4716" stopOpacity="0" />
            <stop offset="28%" stopColor="#ed4716" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#ff7e4d" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ed4716" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="streak2" x1="360" y1="590" x2="1440" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d13a0e" stopOpacity="0" />
            <stop offset="35%" stopColor="#ed4716" stopOpacity="0.85" />
            <stop offset="72%" stopColor="#ff9a70" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ed4716" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="streak3" x1="480" y1="620" x2="1420" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ed4716" stopOpacity="0" />
            <stop offset="45%" stopColor="#ff6b35" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ed4716" stopOpacity="0" />
          </linearGradient>

          <filter id="lineBloom" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft bloomed background trails */}
        <g filter="url(#lineBloom)" opacity="0.65">
          <path
            d="M320 530 C 590 450, 860 360, 1440 85"
            stroke="url(#streak1)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M390 585 C 670 480, 960 390, 1440 165"
            stroke="url(#streak2)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Crisp high-contrast light lines with smooth draw-in animation */}
        <path
          d="M320 530 C 590 450, 860 360, 1440 85"
          stroke="url(#streak1)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="animate-line-draw"
        />
        <path
          d="M390 585 C 670 480, 960 390, 1440 165"
          stroke="url(#streak2)"
          strokeWidth="1.25"
          strokeLinecap="round"
          className="animate-line-draw"
        />
        <path
          d="M470 615 C 760 470, 1020 310, 1410 35"
          stroke="url(#streak3)"
          strokeWidth="1"
          strokeLinecap="round"
          className="animate-line-draw"
        />
        <path
          d="M540 500 C 810 420, 1070 330, 1440 245"
          stroke="url(#streak2)"
          strokeWidth="0.9"
          strokeOpacity="0.6"
          strokeLinecap="round"
          className="animate-line-draw"
        />
      </svg>
    </div>
  );
}
