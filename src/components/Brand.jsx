import React from 'react';

export function CogswellMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e4cf8a" />
          <stop offset="50%" stopColor="#c9a961" />
          <stop offset="100%" stopColor="#9c7a36" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="8" fill="#0a1628" stroke="url(#brass)" strokeWidth="1" />
      <path d="M18 14 L18 50 L46 50" stroke="url(#brass)" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M24 22 L24 42 L42 42" stroke="url(#brass)" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.55" />
      <circle cx="18" cy="14" r="2.2" fill="url(#brass)" />
      <circle cx="46" cy="50" r="2.2" fill="url(#brass)" />
      <text x="32" y="60" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="6" fill="#c9a961" letterSpacing="0.4em">CR</text>
    </svg>
  );
}

export function Wordmark({ compact = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <CogswellMark className="h-9 w-9" />
      <div className="flex flex-col leading-none">
        <span className="font-display text-ivory text-lg tracking-[0.22em]">COGSWELL</span>
        {!compact && (
          <span className="text-[9px] uppercase tracking-[0.42em] text-gold-400/80 mt-1">
            Realty · Est. 1958
          </span>
        )}
      </div>
    </div>
  );
}
