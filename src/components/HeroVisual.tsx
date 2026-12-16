export function HeroVisual() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 720 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#e8f4f2" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="16" floodColor="#0a1628" floodOpacity="0.08" />
        </filter>
      </defs>

      <rect x="48" y="72" width="280" height="200" rx="12" fill="url(#panel)" stroke="#d4e0e6" filter="url(#soft)" />
      <rect x="72" y="100" width="120" height="10" rx="5" fill="#0a1628" opacity="0.85" />
      <rect x="72" y="124" width="200" height="6" rx="3" fill="#4a5d6e" opacity="0.35" />
      <rect x="72" y="140" width="160" height="6" rx="3" fill="#4a5d6e" opacity="0.25" />
      <rect x="72" y="176" width="88" height="28" rx="6" fill="url(#accent)" />
      <rect x="172" y="176" width="72" height="28" rx="6" fill="#e5eef2" stroke="#d4e0e6" />
      <text x="88" y="248" fill="#6b7c8c" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
        Client site · widgets · tracking
      </text>

      <rect x="392" y="48" width="280" height="220" rx="12" fill="url(#panel)" stroke="#d4e0e6" filter="url(#soft)" />
      <rect x="416" y="76" width="100" height="10" rx="5" fill="#0a1628" opacity="0.85" />
      <rect x="416" y="108" width="232" height="36" rx="6" fill="#f3f7f9" stroke="#d4e0e6" />
      <rect x="428" y="120" width="48" height="12" rx="3" fill="#14b8a6" opacity="0.7" />
      <rect x="488" y="120" width="96" height="12" rx="3" fill="#4a5d6e" opacity="0.2" />
      <rect x="416" y="156" width="232" height="36" rx="6" fill="#f3f7f9" stroke="#d4e0e6" />
      <rect x="428" y="168" width="64" height="12" rx="3" fill="#0f766e" opacity="0.55" />
      <rect x="504" y="168" width="80" height="12" rx="3" fill="#4a5d6e" opacity="0.2" />
      <rect x="416" y="204" width="232" height="36" rx="6" fill="#f3f7f9" stroke="#d4e0e6" />
      <text x="416" y="268" fill="#6b7c8c" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
        CRM sync · field mapping · connectors
      </text>

      <rect x="180" y="300" width="360" height="180" rx="12" fill="url(#panel)" stroke="#d4e0e6" filter="url(#soft)" />
      <rect x="204" y="328" width="140" height="10" rx="5" fill="#0a1628" opacity="0.85" />
      <circle cx="228" cy="380" r="18" fill="#0f766e" opacity="0.9" />
      <path d="M222 380h12M228 374v12" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path
        className="animate-draw"
        d="M246 380h48c12 0 18-12 30-12h40c12 0 18 12 30 12h48"
        stroke="url(#accent)"
        strokeWidth="2.5"
        strokeDasharray="240"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="492" cy="380" r="18" fill="#1a2d45" />
      <circle cx="492" cy="380" r="6" fill="#14b8a6" />
      <rect x="204" y="420" width="200" height="8" rx="4" fill="#4a5d6e" opacity="0.2" />
      <rect x="204" y="438" width="140" height="8" rx="4" fill="#4a5d6e" opacity="0.12" />
      <text x="204" y="472" fill="#6b7c8c" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
        Workflows · snapshots · Conversation AI
      </text>

      <path
        d="M188 272c40 20 80 20 120 8"
        stroke="#14b8a6"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.5"
      />
      <path
        d="M532 268c-36 24-80 32-140 28"
        stroke="#0f766e"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.45"
      />
    </svg>
  )
}
