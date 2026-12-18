import React from 'react';

/**
 * Restrained architectural monogram & botanical wreath emblem in burnished brass.
 */
export function CrestMark({ size = 44, tone = 'dark' }) {
  const stroke = tone === 'light' ? '#C8A967' : '#9A7A3A';
  const inner = tone === 'light' ? '#F4EFE4' : '#142821';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="32" r="29" stroke={stroke} strokeWidth="1.25" />
      <circle cx="32" cy="32" r="24.5" stroke={stroke} strokeWidth="0.75" strokeDasharray="2 2" />
      <path
        d="M32 14L44 21V34C44 42.5 38.5 48.2 32 51C25.5 48.2 20 42.5 20 34V21L32 14Z"
        stroke={stroke}
        strokeWidth="1.25"
      />
      <path d="M32 19V45" stroke={stroke} strokeWidth="0.9" opacity="0.6" />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fill={inner}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="1"
      >
        GA
      </text>
    </svg>
  );
}
