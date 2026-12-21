interface MascotProps {
  className?: string;
}

export function HeroMiloSvg({ className = 'w-56 h-56 overflow-visible' }: MascotProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      {/* White Die-Cut Sticker Backing */}
      <circle cx="100" cy="108" r="82" fill="#FFFFFF" />
      {/* Steam */}
      <path
        className="steam-1"
        d="M78 44 C72 32 86 24 80 12"
        fill="none"
        stroke="#FF9F43"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        className="steam-2"
        d="M100 38 C94 26 108 18 102 6"
        fill="none"
        stroke="#FF85A1"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        className="steam-3"
        d="M122 44 C116 32 130 24 124 12"
        fill="none"
        stroke="#A3D9A5"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Arms */}
      <path
        d="M52 108 C34 96 32 76 42 68"
        fill="none"
        stroke="#3B2314"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M148 112 C166 120 170 136 160 144"
        fill="none"
        stroke="#3B2314"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Legs */}
      <path d="M84 158 L80 176" stroke="#3B2314" strokeWidth="5" strokeLinecap="round" />
      <path d="M116 158 L120 176" stroke="#3B2314" strokeWidth="5" strokeLinecap="round" />
      {/* Cup */}
      <path
        d="M52 74 L148 74 L136 156 C134 162 122 164 100 164 C78 164 66 162 64 156 Z"
        fill="#C7A4FF"
        stroke="#3B2314"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M144 88 C166 88 166 126 140 126"
        fill="none"
        stroke="#3B2314"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <ellipse
        cx="100"
        cy="74"
        rx="48"
        ry="11"
        fill="#5D402F"
        stroke="#3B2314"
        strokeWidth="3.5"
      />
      {/* Face */}
      <circle cx="84" cy="112" r="5" fill="#3B2314" />
      <circle cx="116" cy="112" r="5" fill="#3B2314" />
      <ellipse cx="72" cy="122" rx="6" ry="3.5" fill="#FF85A1" />
      <ellipse cx="128" cy="122" rx="6" ry="3.5" fill="#FF85A1" />
      <path
        d="M89 124 Q100 136 111 124"
        fill="none"
        stroke="#3B2314"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MiloStickerSvg({
  className = 'w-36 h-36',
  backdrop = '#FFF3B0',
}: MascotProps & { backdrop?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r="62" fill={backdrop} />
      <path
        d="M40 46 L100 46 L92 104 L48 104 Z"
        fill="#C7A4FF"
        stroke="#3B2314"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M98 56 C114 56 114 82 95 82"
        fill="none"
        stroke="#3B2314"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="60" cy="72" r="4" fill="#3B2314" />
      <circle cx="80" cy="72" r="4" fill="#3B2314" />
      <path
        d="M63 83 Q70 90 77 83"
        fill="none"
        stroke="#3B2314"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CroissyStickerSvg({ className = 'w-36 h-36' }: MascotProps) {
  return (
    <svg className={className} viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r="62" fill="#D8F3DC" />
      <path
        d="M26 86 C18 62 38 38 70 38 C102 38 122 62 114 86 C106 98 90 94 84 82 C76 90 64 90 56 82 C50 94 34 98 26 86 Z"
        fill="#FF9F43"
        stroke="#3B2314"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="59" cy="64" r="4" fill="#3B2314" />
      <circle cx="81" cy="64" r="4" fill="#3B2314" />
      <path
        d="M64 74 Q70 80 76 74"
        fill="none"
        stroke="#3B2314"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CroissyMiniSvg({ className = 'w-24 h-20' }: MascotProps) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true">
      <path
        d="M18 60 C10 38 30 16 60 16 C90 16 110 38 102 60 C95 72 80 68 74 58 C66 64 54 64 46 58 C40 68 25 72 18 60 Z"
        fill="#FF9F43"
        stroke="#3B2314"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="40" r="3.5" fill="#3B2314" />
      <circle cx="70" cy="40" r="3.5" fill="#3B2314" />
      <path
        d="M54 49 Q60 54 66 49"
        fill="none"
        stroke="#3B2314"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
