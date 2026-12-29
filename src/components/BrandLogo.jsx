export function BrandLogo({ className = '', compact = false }) {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      {/* Pod Acoustic Icon */}
      <svg
        viewBox="0 0 64 52"
        className="h-7 w-9 sm:h-9 sm:w-11 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="10"
          y="4"
          width="44"
          height="44"
          rx="15"
          fill="#0F2942"
          stroke="#0F7B78"
          strokeWidth="2.5"
        />
        <rect
          x="14"
          y="8"
          width="36"
          height="36"
          rx="12"
          fill="#0A1E30"
          stroke="#2EC4B6"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <circle cx="32" cy="15" r="2.2" fill="#2EC4B6" />
        <path
          d="M2 27h9l3.5-5.5 4.5 11 4.5-14 5 17 4.5-15 4 10 3.5-5.5H62"
          stroke="#2EC4B6"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark + Divider + Parent Brand */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
        <span className="font-display text-base sm:text-xl font-extrabold tracking-[0.05em] text-[#0F2942] leading-none">
          PERISTAL
        </span>
        {!compact && (
          <>
            <span className="h-3.5 sm:h-5 w-px bg-slate-300 shrink-0" aria-hidden="true" />
            <span className="text-[10px] sm:text-xs font-medium text-[#0F7B78] leading-none whitespace-nowrap">
              by Curasense Medical
            </span>
          </>
        )}
      </div>
    </div>
  );
}
