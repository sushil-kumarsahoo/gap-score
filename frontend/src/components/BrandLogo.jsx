const BrandLogo = ({ size = "md", showText = true, textClassName = "" }) => {
  const boxSize =
    size === "sm"
      ? "w-6 h-6"
      : size === "lg"
        ? "w-9 h-9"
        : "w-7 h-7 sm:w-8 sm:h-8";

  const iconSize =
    size === "sm"
      ? "w-3.5 h-3.5"
      : size === "lg"
        ? "w-5 h-5"
        : "w-4 h-4 sm:w-4.5 sm:h-4.5";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <span
        className={`${boxSize} rounded-lg bg-gradient-to-br from-[#4f46e5] to-[#6366f1] text-white flex items-center justify-center shadow-sm shadow-indigo-500/25 ring-1 ring-inset ring-white/15 transition-transform duration-150 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={iconSize}
          aria-hidden="true"
        >
          {/* Outer Score Dial / Geometric 'G' */}
          <path
            d="M18.36 7.64A8.25 8.25 0 1 0 20.25 13H13.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Gap-Closing Target Node */}
          <circle cx="18.25" cy="7.75" r="1.75" fill="currentColor" />
        </svg>
      </span>
      {showText && (
        <span
          style={{ fontFamily: "var(--font-heading)" }}
          className={`font-bold tracking-tight ${
            textClassName || "text-base sm:text-lg"
          }`}
        >
          Gap<span className="text-[#4f46e5] dark:text-[#818cf8]">Score</span>
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
