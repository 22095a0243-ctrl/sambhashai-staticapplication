import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', className = '' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy-900';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill={variant === 'light' ? '#1D2939' : '#0B1020'} />
        <rect x="7" y="12" width="3" height="8" rx="1.5" fill="#5267F5" />
        <rect x="12" y="8" width="3" height="16" rx="1.5" fill="#8875FF" />
        <rect x="17" y="10" width="3" height="12" rx="1.5" fill="#5267F5" />
        <rect x="22" y="13" width="3" height="6" rx="1.5" fill="#FFFFFF" />
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
        Sambhash<span className="text-brand-500">AI</span>
      </span>
    </span>
  );
};
