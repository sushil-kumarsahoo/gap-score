const BrandLogo = ({ size = "md", showText = true, textClassName = "" }) => {
  const boxSize =
    size === "sm"
      ? "w-6 h-6"
      : size === "lg"
        ? "w-9 h-9"
        : "w-7 h-7 sm:w-8 sm:h-8";

  const iconSize =
    size === "sm"
      ? "w-4 h-4"
      : size === "lg"
        ? "w-5 h-5"
        : "w-4 h-4 sm:w-4.5 sm:h-4.5";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <span
        className={`${boxSize} rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center shadow-xs transition-transform duration-150 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={iconSize}
          aria-hidden="true"
        >
          {/* Readiness Gauge Arc */}
          <path
            d="M12 3.25a8.75 8.75 0 1 0 8.75 8.75"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M12 3.25a8.75 8.75 0 0 1 8.75 8.75"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Precision Checkmark */}
          <path
            d="M8.75 12.25l2.25 2.25 4.75-4.75"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showText && (
        <span
          style={{ fontFamily: "var(--font-heading)" }}
          className={`font-bold tracking-tight ${
            textClassName || "text-base sm:text-lg"
          }`}
        >
          GapScore
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
