import { Image as ImageIcon } from 'lucide-react';

/**
 * Reusable asset placeholder for conceptual visuals, CAD views, simulation captures,
 * and team portraits. Displays neutral technical diagrams instead of fabricated photos.
 */
export function PlaceholderFrame({
  title,
  subtitle,
  assetPath,
  variant = 'pod-concept',
  aspectRatio = 'aspect-[4/3]',
  className = '',
  badge = 'Conceptual Placeholder',
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#102D46]/12 bg-[#F5F8FA] shadow-sm transition-colors hover:border-[#147D83]/35 ${aspectRatio} ${className}`}
    >
      <div className="absolute inset-0 bg-tech-grid opacity-70" />

      {/* Top badge & asset path hint */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#102D46] border border-[#102D46]/10 shadow-2xs">
          <ImageIcon className="h-3 w-3 text-[#147D83]" />
          {badge}
        </span>
        {assetPath && (
          <span className="hidden sm:inline-block font-mono text-[10px] text-slate-400 truncate max-w-[180px]">
            {assetPath}
          </span>
        )}
      </div>

      {/* Neutral technical schematic illustration */}
      <div className="relative z-10 flex h-[calc(100%-3.25rem)] flex-col items-center justify-center p-5 text-center">
        <SchematicGraphic variant={variant} />
        <h4 className="mt-3 text-sm font-semibold text-[#102D46]">{title}</h4>
        {subtitle && (
          <p className="mt-1 max-w-xs text-xs text-slate-500 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

function SchematicGraphic({ variant }) {
  if (variant === 'pod-concept') {
    return (
      <svg
        viewBox="0 0 220 120"
        className="w-48 h-28 text-[#102D46]"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="110"
          cy="68"
          rx="74"
          ry="30"
          fill="#FFFFFF"
          stroke="#147D83"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <ellipse
          cx="110"
          cy="60"
          rx="58"
          ry="22"
          fill="#102D46"
          fillOpacity="0.06"
          stroke="#102D46"
          strokeWidth="1.75"
        />
        <circle cx="110" cy="60" r="10" stroke="#147D83" strokeWidth="2" />
        <circle cx="110" cy="60" r="3.5" fill="#54B9B0" />
        <path
          d="M72 34c10-10 24-15 38-15s28 5 38 15"
          stroke="#54B9B0"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <path
          d="M84 42c7-6 16-9 26-9s19 3 26 9"
          stroke="#147D83"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'exploded') {
    return (
      <svg viewBox="0 0 200 120" className="w-44 h-24" fill="none" aria-hidden="true">
        <ellipse cx="100" cy="24" rx="52" ry="12" fill="#FFFFFF" stroke="#102D46" strokeWidth="1.5" />
        <ellipse cx="100" cy="48" rx="44" ry="10" fill="#54B9B0" fillOpacity="0.18" stroke="#147D83" strokeWidth="1.5" />
        <ellipse cx="100" cy="72" rx="44" ry="10" fill="#102D46" fillOpacity="0.08" stroke="#102D46" strokeWidth="1.5" strokeDasharray="4 3" />
        <ellipse cx="100" cy="96" rx="58" ry="13" fill="#FFFFFF" stroke="#147D83" strokeWidth="1.5" />
        <line x1="100" y1="36" x2="100" y2="106" stroke="#147D83" strokeWidth="1" strokeDasharray="2 3" />
      </svg>
    );
  }

  if (variant === 'cross-section') {
    return (
      <svg viewBox="0 0 200 110" className="w-44 h-24" fill="none" aria-hidden="true">
        <path d="M30 82h140" stroke="#102D46" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M45 82c0-26 24-44 55-44s55 18 55 44H45Z"
          fill="#FFFFFF"
          stroke="#102D46"
          strokeWidth="1.75"
        />
        <rect x="74" y="54" width="52" height="12" rx="3" fill="#147D83" fillOpacity="0.2" stroke="#147D83" strokeWidth="1.5" />
        <rect x="85" y="70" width="30" height="8" rx="2" fill="#54B9B0" fillOpacity="0.35" stroke="#147D83" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'placement') {
    return (
      <svg viewBox="0 0 180 120" className="w-40 h-24" fill="none" aria-hidden="true">
        <path
          d="M55 20c8 18 8 62 0 80M125 20c-8 18-8 62 0 80"
          stroke="#102D46"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="90"
          cy="64"
          rx="32"
          ry="22"
          stroke="#102D46"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <rect x="102" y="56" width="18" height="12" rx="6" fill="#147D83" fillOpacity="0.25" stroke="#147D83" strokeWidth="1.75" />
        <circle cx="111" cy="62" r="2.5" fill="#147D83" />
      </svg>
    );
  }

  if (variant === 'simulation') {
    return (
      <svg viewBox="0 0 240 120" className="w-56 h-28" fill="none" aria-hidden="true">
        <rect x="16" y="14" width="208" height="92" rx="10" fill="#FFFFFF" stroke="#102D46" strokeOpacity="0.2" strokeWidth="1.5" />
        <line x1="16" y1="34" x2="224" y2="34" stroke="#102D46" strokeOpacity="0.1" />
        <circle cx="30" cy="24" r="3" fill="#54B9B0" />
        <circle cx="40" cy="24" r="3" fill="#147D83" fillOpacity="0.4" />
        <path
          d="M28 74h22l8-18 10 28 9-20 8 10h24l9-14 8 20 8-12 7 6h54"
          stroke="#147D83"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // team avatar placeholder
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke="#102D46" strokeOpacity="0.15" strokeWidth="1.5" />
      <circle cx="50" cy="39" r="13" stroke="#147D83" strokeWidth="1.75" />
      <path
        d="M27 78c4-13 13-20 23-20s19 7 23 20"
        stroke="#147D83"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
