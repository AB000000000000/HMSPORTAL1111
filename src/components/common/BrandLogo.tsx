import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
}) => {
  const isLight = variant === 'light';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Geometric C with subtle healthcare cross emblem */}
      <div
        className={`${iconSizes[size]} rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform hover:scale-105 ${
          isLight ? 'bg-white text-[#102D4F]' : 'bg-[#102D4F] text-white'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1.5"
          aria-hidden="true"
        >
          {/* Geometric C curve */}
          <path
            d="M26 12A9 9 0 1 0 26 24"
            stroke={isLight ? '#102D4F' : '#FFFFFF'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Subtle Healthcare Cross in emerald */}
          <path
            d="M17 14v8M13 18h8"
            stroke="#10B981"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`${textSizes[size]} font-extrabold tracking-tight ${
              isLight ? 'text-white' : 'text-[#102D4F]'
            }`}
          >
            HMS <span className="text-[#10B981]">CURA</span>
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[10px] tracking-widest uppercase mt-0.5 font-medium ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Healthcare. Simplified.
          </span>
        )}
      </div>
    </div>
  );
};
