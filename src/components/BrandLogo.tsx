interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#102A43]';
  const markBg = variant === 'dark' ? 'bg-[#1B3B59]' : 'bg-[#102A43]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${markBg} shrink-0`}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 4.5C7.858 4.5 4.5 7.858 4.5 12C4.5 16.142 7.858 19.5 12 19.5C14.37 19.5 16.484 18.402 17.858 16.685"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12 8.75V15.25M8.75 12H15.25"
            stroke="#48B5A5"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display text-[17px] font-bold tracking-[-0.02em] ${textColor}`}
      >
        Carefinity Digital
      </span>
    </span>
  );
}
