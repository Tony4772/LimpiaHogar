import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showText?: boolean;
  isPro?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = false,
  isPro = false,
}) => {
  const boxSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  return (
    <div className="flex items-center gap-2 shrink-0">
      <div
        className={`${boxSize} rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V9.5" />
          <path d="M12 11.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9z" fill="#85f8c4" stroke="none" />
        </svg>
      </div>
      {showText && (
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <span className="text-[18px] font-bold tracking-tight text-on-surface leading-none">
            LimpiaHogar
          </span>
          {isPro && (
            <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider leading-none">
              Pro
            </span>
          )}
        </div>
      )}
    </div>
  );
};
