import React from "react";

interface MotifProps {
  className?: string;
  size?: number;
  color?: string;
}

export const BrassLampMotif: React.FC<MotifProps> = ({
  className = "",
  size = 120,
  color = "#C5A880",
}) => {
  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 100 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`opacity-60 hover:opacity-100 transition-opacity duration-700 ${className}`}
    >
      {/* Flame */}
      <path
        d="M50 15C50 15 42 28 42 36C42 41.5 45.6 46 50 46C54.4 46 58 41.5 58 36C58 28 50 15 50 15Z"
        fill={`url(#flameGrad)`}
        className="animate-pulse"
      />
      
      {/* Flame Inner Glow */}
      <path
        d="M50 22C50 22 45 31 45 36C45 39.3 47.2 42 50 42C52.8 42 55 39.3 55 36C55 31 50 22 50 22Z"
        fill="#FFEFA6"
        opacity="0.8"
      />

      {/* Main Lamp Head / Oil Reservoir */}
      <path
        d="M15 58C30 58 35 50 50 50C65 50 70 58 85 58C87 58 88 60 86 61C78 68 66 70 50 70C34 70 22 68 14 61C12 60 13 58 15 58Z"
        fill={color}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="0.5"
      />

      {/* Stem / Pillar Details */}
      <rect x="47" y="70" width="6" height="42" rx="2" fill={color} />
      <circle cx="50" cy="80" r="6" fill={`url(#goldMetal)`} stroke={color} strokeWidth="1" />
      <circle cx="50" cy="98" r="5" fill={`url(#goldMetal)`} stroke={color} strokeWidth="1" />

      {/* Elegant curves on the stand */}
      <path
        d="M40 76C43 76 45 84 45 88"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M60 76C57 76 55 84 55 88"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Base Pedestal */}
      <path
        d="M30 112H70L75 125C75 125 72 132 50 132C28 132 25 125 25 125L30 112Z"
        fill={color}
      />
      <rect x="22" y="132" width="56" height="4" rx="1" fill={`url(#goldMetal)`} />

      {/* Gradients */}
      <defs>
        <radialGradient
          id="flameGrad"
          cx="50%"
          cy="70%"
          r="50%"
          fx="50%"
          fy="70%"
        >
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="35%" stopColor="#FF9C00" />
          <stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
        </radialGradient>
        
        <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8D3B9" />
          <stop offset="50%" stopColor="#C5A880" />
          <stop offset="100%" stopColor="#A4835A" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const PookalamMotif: React.FC<MotifProps> = ({
  className = "",
  size = 180,
  color = "#C5A880",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`opacity-10 pointer-events-none select-none ${className}`}
    >
      <circle cx="100" cy="100" r="95" stroke={color} strokeWidth="1" strokeDasharray="5 5" />
      <circle cx="100" cy="100" r="80" stroke={color} strokeWidth="0.5" />
      <circle cx="100" cy="100" r="50" stroke={color} strokeWidth="1.5" />

      {/* 8-pointed star geometries representing traditional designs */}
      <path
        d="M100 5L128 72L195 100L128 128L100 195L72 128L5 100L72 72Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <path
        d="M100 20L120 80L180 100L120 120L100 180L80 120L20 100L80 80Z"
        stroke={color}
        strokeWidth="0.5"
        strokeLinejoin="round"
        opacity="0.5"
      />

      {/* Inner Petals */}
      <circle cx="100" cy="100" r="20" stroke={color} strokeWidth="1" />
      <path
        d="M100 80C100 80 92 90 100 100C108 90 100 80 100 80Z"
        fill={color}
        opacity="0.7"
      />
      <path
        d="M100 120C100 120 92 110 100 100C108 110 100 120 100 120Z"
        fill={color}
        opacity="0.7"
      />
      <path
        d="M80 100C80 100 90 92 100 100C90 108 80 100 80 100Z"
        fill={color}
        opacity="0.7"
      />
      <path
        d="M120 100C120 100 110 92 100 100C110 108 120 100 120 100Z"
        fill={color}
        opacity="0.7"
      />
    </svg>
  );
};

export const KasavuDivider: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative w-full h-[3px] flex items-center justify-center ${className}`}>
      {/* Brocade Line */}
      <div className="absolute inset-0 kasavu-border-bottom opacity-70"></div>
      {/* Center Motif Jewel */}
      <div className="absolute w-3 h-3 bg-gold border border-[#1C1917]/20 rotate-45 flex items-center justify-center shadow-lg">
        <div className="w-1.5 h-1.5 bg-[#FCFAF6] rounded-full"></div>
      </div>
    </div>
  );
};
