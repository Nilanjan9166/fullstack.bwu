/**
 * Custom geometric Fit Buddy monogram mark:
 * Interlocking bar / buddy-link glyph representing strength and training partnership.
 */
export function FitBuddyLogo({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
}) {
  const iconDimension = size === 'sm' ? 28 : size === 'lg' ? 44 : 34;
  const wordmarkClass =
    size === 'sm'
      ? 'text-[1.35rem]'
      : size === 'lg'
        ? 'text-[2.1rem]'
        : 'text-[1.55rem]';

  const markBg = variant === 'light' ? '#C7F233' : '#111315';
  const markFg = variant === 'light' ? '#111315' : '#C7F233';
  const markAccent = variant === 'light' ? '#111315' : '#FFFFFF';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#111315]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconDimension}
        height={iconDimension}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="9" fill={markBg} />
        <rect x="8" y="13" width="4.5" height="14" rx="1.5" fill={markFg} />
        <rect x="27.5" y="13" width="4.5" height="14" rx="1.5" fill={markAccent} />
        <path
          d="M12.5 20H27.5"
          stroke={markAccent}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M16 14.5L21 19.5L16 24.5"
          stroke={markFg}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-[0.01em] leading-none ${wordmarkClass} ${textColor}`}
        >
          Fit Buddy
        </span>
      )}
    </span>
  );
}
