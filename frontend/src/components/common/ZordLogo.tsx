import React from 'react';

interface ZordLogoProps {
  size?: 'sm' | 'md';
  dark?: boolean;
}

export const ZordLogo: React.FC<ZordLogoProps> = ({ size = 'md', dark = false }) => {
  const isSmall = size === 'sm';
  return (
    <div className="inline-flex items-center gap-2.5 select-none" aria-label="Zord">
      <div
        className={`${
          isSmall ? 'w-8 h-8 rounded-xl' : 'w-9 h-9 rounded-2xl'
        } bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-700 flex items-center justify-center shadow-sm shadow-indigo-600/25 ring-1 ring-inset ring-white/20 shrink-0`}
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className={isSmall ? 'w-5 h-5' : 'w-5.5 h-5.5'}
          aria-hidden="true"
        >
          {/* Shared agreement dual-node Z emblem */}
          <path
            d="M7.5 8.5H19.5L8.5 19.5H20.5"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7.5" cy="8.5" r="2" fill="#A5F3FC" />
          <circle cx="20.5" cy="19.5" r="2" fill="#A5F3FC" />
        </svg>
      </div>

      {/* Custom geometric SVG wordmark */}
      <svg
        viewBox="0 0 74 24"
        fill="none"
        className={isSmall ? 'h-4.5 w-auto' : 'h-5.5 w-auto'}
        aria-hidden="true"
      >
        {/* Z */}
        <path
          d="M2 5.5H14.5L2.5 18.5H15"
          stroke={dark ? '#FFFFFF' : '#0F172A'}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* O */}
        <rect
          x="19.5"
          y="6.5"
          width="11"
          height="12"
          rx="5.5"
          stroke={dark ? '#FFFFFF' : '#0F172A'}
          strokeWidth="2.7"
        />
        {/* R */}
        <path
          d="M35.5 18.5V6.5H41.5C43.7 6.5 45.2 7.8 45.2 9.8C45.2 11.8 43.7 13 41.5 13H35.5M41.2 13L45.5 18.5"
          stroke={dark ? '#FFFFFF' : '#0F172A'}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* D */}
        <path
          d="M50.5 6.5H55.5C59.4 6.5 62 9 62 12.5C62 16 59.4 18.5 55.5 18.5H50.5V6.5Z"
          stroke={dark ? '#FFFFFF' : '#0F172A'}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Accent verification dot */}
        <circle cx="68.5" cy="17" r="2.3" fill="#4F46E5" />
      </svg>
    </div>
  );
};
