import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface AppleButtonProps {
  label?: string;
  full?: boolean;
  onClick?: () => void;
  showAppleIcon?: boolean;
  className?: string;
}

export const AppleLogo: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 384 512" fill="currentColor" className={className}>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

export const LogoMark: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`}>
    <img src="/dyvin-logo-black.png" alt="DYVIN AI" className="w-full h-full object-contain dark:hidden" />
    <img src="/dyvin-logo-white.png" alt="DYVIN AI" className="hidden w-full h-full object-contain dark:block" />
  </div>
);

export const AppleButton: React.FC<AppleButtonProps> = ({
  label = "Download Aura",
  full = false,
  onClick,
  showAppleIcon = false,
  className = ""
}) => {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-medium text-sm px-5 py-3 transition-all hover:bg-white/90 active:scale-[0.98] cursor-pointer ${
        full ? 'w-full' : ''
      } ${className}`}
    >
      {showAppleIcon && <AppleLogo className="w-4 h-4 text-black" />}
      <span>{label}</span>
      <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[1px]" />
    </button>
  );
};

export const SectionEyebrow: React.FC<{ label: string; tag?: string }> = ({ label, tag }) => {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/70">
      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      <span className="font-semibold">{label}</span>
      {tag && (
        <span className="px-2 py-0.5 rounded-full border border-white/10 text-white/50 text-[10px] normal-case tracking-normal">
          {tag}
        </span>
      )}
    </div>
  );
};

export const headlineGradientStyle: React.CSSProperties = {
  backgroundImage: 'linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%)',
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
  filter: 'url(#c3-noise)',
};

/* Apple AI Intelligence & Profound / Peec AI Inspired Glowing Custom Icons */
export const AppleAiOrbIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="orbGrad1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d2ff" />
        <stop offset="50%" stopColor="#3D81E3" />
        <stop offset="100%" stopColor="#A4F4FD" />
      </linearGradient>
      <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#0B2551" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="24" cy="24" r="22" fill="url(#orbGlow)" opacity="0.4" />
    <circle cx="24" cy="24" r="16" stroke="url(#orbGrad1)" strokeWidth="2" strokeDasharray="3 3" />
    <circle cx="24" cy="24" r="8" fill="url(#orbGrad1)" />
    <path d="M24 8V14M24 34V40M8 24H14M34 24H40" stroke="#A4F4FD" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const AiVisibilityRadarIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="13" stroke="rgba(0,210,255,0.3)" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="6" stroke="#00d2ff" strokeWidth="2" />
    <path d="M24 24L38 10" stroke="url(#radarGrad)" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <linearGradient id="radarGrad" x1="24" y1="24" x2="38" y2="10">
        <stop offset="0%" stopColor="#00d2ff" />
        <stop offset="100%" stopColor="#A4F4FD" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  </svg>
);

export const AiCitationGraphIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <path d="M12 36L20 22L30 28L40 12" stroke="#00d2ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="36" r="4" fill="#0B2551" stroke="#A4F4FD" strokeWidth="2" />
    <circle cx="20" cy="22" r="4" fill="#0B2551" stroke="#00d2ff" strokeWidth="2" />
    <circle cx="30" cy="28" r="4" fill="#0B2551" stroke="#3D81E3" strokeWidth="2" />
    <circle cx="40" cy="12" r="5" fill="#A4F4FD" stroke="#00d2ff" strokeWidth="2" />
  </svg>
);
