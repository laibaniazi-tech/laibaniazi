import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelryVisualProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

function AtelierPlateSvg({ kind, alt }: { kind: string; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAF7F2] via-[#F3EDE2] to-[#E7DFD2] p-6"
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full max-h-[240px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6C98F" />
            <stop offset="50%" stopColor="#9A743B" />
            <stop offset="100%" stopColor="#D6B574" />
          </linearGradient>
          <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#C8C4BE" />
            <stop offset="100%" stopColor="#7C776E" />
          </linearGradient>
        </defs>

        {/* Atelier blueprint frame */}
        <rect
          x="24"
          y="20"
          width="352"
          height="260"
          stroke="#9A743B"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <line x1="200" y1="20" x2="200" y2="280" stroke="#9A743B" strokeOpacity="0.12" strokeDasharray="3 3" />
        <line x1="24" y1="150" x2="376" y2="150" stroke="#9A743B" strokeOpacity="0.12" strokeDasharray="3 3" />

        {kind === 'signet-ring' && (
          <g>
            <ellipse cx="200" cy="162" rx="76" ry="54" stroke="url(#silverGrad)" strokeWidth="18" />
            <rect x="162" y="88" width="76" height="44" rx="8" fill="url(#silverGrad)" />
            <rect x="172" y="96" width="56" height="28" rx="4" fill="#161412" />
            <line x1="176" y1="100" x2="224" y2="100" stroke="#FFFFFF" strokeOpacity="0.2" />
          </g>
        )}

        {kind === 'silver-collar' && (
          <g>
            <path
              d="M84 95 C96 205, 304 205, 316 95"
              stroke="url(#silverGrad)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M95 102 C110 192, 290 192, 305 102"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {kind === 'mens-band' && (
          <g>
            <ellipse cx="200" cy="150" rx="84" ry="44" stroke="url(#silverGrad)" strokeWidth="22" />
            <ellipse cx="200" cy="150" rx="74" ry="34" stroke="url(#goldGrad)" strokeWidth="5" />
          </g>
        )}

        {kind === 'ring-profile' || kind === 'eternity-band' ? (
          <g>
            <circle cx="200" cy="164" r="64" stroke="url(#goldGrad)" strokeWidth="10" />
            <polygon points="200,56 226,84 200,114 174,84" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.5" />
            <polyline points="174,84 200,90 226,84" stroke="#9A743B" strokeWidth="1" />
            <line x1="200" y1="56" x2="200" y2="114" stroke="#9A743B" strokeWidth="0.9" />
          </g>
        ) : null}

        {(kind === 'collar-blueprint' || kind === 'pendant-detail') && (
          <g>
            <path
              d="M92 84 C118 210, 282 210, 308 84"
              stroke="url(#goldGrad)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="200" cy="192" r="24" fill="url(#goldGrad)" />
            <circle cx="200" cy="232" r="10" fill="#FFFFFF" stroke="#9A743B" strokeWidth="2" />
          </g>
        )}

        {kind === 'earrings-blueprint' && (
          <g>
            {[155, 245].map((cx) => (
              <g key={cx}>
                <rect x={cx - 4} y="74" width="8" height="22" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.2" />
                <rect x={cx - 4} y="102" width="8" height="22" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.2" />
                <rect x={cx - 4} y="130" width="8" height="22" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.2" />
                <circle cx={cx} cy="186" r="26" fill="#F8F4EC" stroke="#9A743B" strokeWidth="1.5" />
                <circle cx={cx - 7} cy="178" r="6" fill="#FFFFFF" fillOpacity="0.85" />
              </g>
            ))}
          </g>
        )}

        {(kind === 'bracelet-clasp' || kind === 'bangle-profile') && (
          <g>
            <ellipse cx="200" cy="150" rx="108" ry="58" stroke="url(#goldGrad)" strokeWidth="14" />
            <circle cx="200" cy="92" r="8" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.5" />
            <circle cx="170" cy="95" r="7" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.2" />
            <circle cx="230" cy="95" r="7" fill="#FFFFFF" stroke="#9A743B" strokeWidth="1.2" />
          </g>
        )}

        {kind === 'watch-calibre' && (
          <g>
            <circle cx="200" cy="150" r="72" stroke="url(#goldGrad)" strokeWidth="10" fill="#FAF7F2" />
            <circle cx="200" cy="150" r="60" stroke="#9A743B" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="200" cy="182" r="16" stroke="#9A743B" strokeWidth="1" />
            <line x1="200" y1="150" x2="200" y2="106" stroke="#9A743B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="200" y1="150" x2="232" y2="150" stroke="#161412" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        <text
          x="200"
          y="266"
          textAnchor="middle"
          fill="#6F685F"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="2"
        >
          MAISON AURÉLIA · ATELIER PLATE
        </text>
      </svg>
    </div>
  );
}

export function JewelryVisual({ src, alt, className = '', imgClassName = '' }: JewelryVisualProps) {
  const [failed, setFailed] = useState(false);

  if (src.startsWith('svg:')) {
    return (
      <div className={className}>
        <AtelierPlateSvg kind={src.slice(4)} alt={alt} />
      </div>
    );
  }

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F2] via-[#F3EDE2] to-[#E7DFD2] p-6 text-center ${className}`}
      >
        <Gem className="mb-2 h-7 w-7 text-[#9A743B]" strokeWidth={1.25} />
        <span className="font-serif text-sm text-[#161412]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F3EDE2] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
