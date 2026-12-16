const BrandMark = ({ light = false }) => {
  const strokeOrPrimary = light ? "#08080A" : "#F4F4F5";
  const accent = light ? "#EA580C" : "#F97316";

  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 120 120"
        className="h-10 w-10 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        {/* Top Hexagon Frame */}
        <path
          d="M60 14L98 36V55H92V39.5L60 21L28 39.5V55H22V36L60 14Z"
          fill={strokeOrPrimary}
        />

        {/* Bottom Hexagon Chevron */}
        <path
          d="M32 79L60 95.5L88 79V86.5L60 103L32 86.5V79Z"
          fill={strokeOrPrimary}
        />

        {/* Mountain / Rock Peak - Left Lit Facet */}
        <path
          d="M31 63L43 46L47 49L60 31V44L54 49L59 51L49 63H31Z"
          fill={strokeOrPrimary}
        />

        {/* Mountain / Rock Peak - Right Orange Facet */}
        <path
          d="M60 31L74 63H49L59 51L54 49L60 44V31Z"
          fill={accent}
        />
        <path
          d="M67 42L73 50L76 47L89 63H78L67 42Z"
          fill={accent}
        />

        {/* Heavy Horizontal Barbell */}
        <rect x="10" y="66.5" width="5.5" height="5" fill={strokeOrPrimary} />
        <rect x="16" y="61" width="4" height="16" fill={strokeOrPrimary} />
        <rect x="22" y="58" width="6.5" height="22" fill={strokeOrPrimary} />
        <rect x="28.5" y="66.5" width="63" height="5" fill={strokeOrPrimary} />
        <rect x="91.5" y="58" width="6.5" height="22" fill={strokeOrPrimary} />
        <rect x="100" y="61" width="4" height="16" fill={strokeOrPrimary} />
        <rect x="104.5" y="66.5" width="5.5" height="5" fill={strokeOrPrimary} />
      </svg>

      <div className="leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-tight uppercase ${
              light ? "text-[#08080A]" : "text-zinc-100"
            }`}
          >
            ROCK XTREME FITNESS
          </span>
          <span className="font-display text-sm sm:text-base font-bold text-orange-500">
            2.0
          </span>
        </div>
        <p
          className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] ${
            light ? "text-zinc-600" : "text-zinc-400"
          }`}
        >
          Utai • Chhattisgarh
        </p>
      </div>
    </div>
  );
};

export default BrandMark;
