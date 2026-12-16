const BrandMark = ({ light = false }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 40 40"
        className="h-8 w-8 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          stroke={light ? "#08080A" : "#3F3F46"}
          strokeWidth="1.5"
        />
        <path
          d="M8 29V11H16.5C19.8 11 21.8 12.8 21.8 15.6C21.8 17.8 20.5 19.3 18.4 19.9L22.5 29H18.2L14.7 20.4H11.8V29H8ZM11.8 17.2H15.9C17.4 17.2 18.1 16.6 18.1 15.5C18.1 14.4 17.4 13.8 15.9 13.8H11.8V17.2Z"
          fill={light ? "#08080A" : "#F4F4F5"}
        />
        <path
          d="M24 11H29L26.2 19.4L29.5 29H24.2L22.4 22.8L20.5 29H20L23.3 19.4L20 11H24Z"
          fill="#F97316"
        />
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
