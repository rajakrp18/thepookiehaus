import React from "react";

export const HeartDoodle: React.FC<{ className?: string }> = ({ className = "w-6 h-6 text-[#633B29]" }) => (
  <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M25 42C23 40 8 28 8 16C8 9 13.5 5 19.5 5C23 5 24.5 7 25 8C25.5 7 27 5 30.5 5C36.5 5 42 9 42 16C42 28 27 40 25 42Z"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleDoodle: React.FC<{ className?: string }> = ({ className = "w-5 h-5 text-[#F2D46F]" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
  </svg>
);

export const WhiskBowlDoodle: React.FC<{ className?: string }> = ({ className = "w-16 h-16 text-[#633B29]" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Mixing Bowl */}
    <path
      d="M20 50 C20 78, 80 78, 80 50 L20 50 Z"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      fill="#FFF8E9"
    />
    {/* Heart on bowl */}
    <path
      d="M50 67 C48 65 42 60 42 56 C42 53 44 52 46.5 52 C48 52 49.5 53 50 54 C50.5 53 52 52 53.5 52 C56 52 58 53 58 56 C58 60 52 65 50 67 Z"
      fill="currentColor"
    />
    {/* Whisk handle leaning in */}
    <line x1="38" y1="18" x2="52" y2="45" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path
      d="M48 38 C56 35, 62 45, 52 53 C45 48, 42 42, 48 38 Z"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M44 32 C58 26, 68 40, 56 55"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const WavyUnderline: React.FC<{ className?: string }> = ({ className = "w-full text-[#F2D46F]" }) => (
  <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M2 12 Q 25 2, 50 12 T 100 12 T 150 12 T 198 12"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
