import React from 'react';

/**
 * Refined shield & botanical monogram emblem for Guru Aadnya Charitable Trust.
 */
export function CrestMark({ size = 44, tone = 'dark' }) {
  const stroke = tone === 'light' ? '#E8B45A' : '#234B36';
  const accent = tone === 'light' ? '#E8B45A' : '#B58328';
  const inner = tone === 'light' ? '#FFF8ED' : '#234B36';
  const bg = tone === 'light' ? 'rgba(232, 180, 90, 0.12)' : '#DCE8D9';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="32" r="29" fill={bg} stroke={stroke} strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24.5" stroke={accent} strokeWidth="0.9" strokeDasharray="2 2.5" />
      <path
        d="M32 14L44 21V34C44 42.5 38.5 48.2 32 51C25.5 48.2 20 42.5 20 34V21L32 14Z"
        stroke={stroke}
        strokeWidth="1.4"
      />
      <path d="M32 19V45" stroke={accent} strokeWidth="0.85" opacity="0.5" />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fill={inner}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        GA
      </text>
    </svg>
  );
}
