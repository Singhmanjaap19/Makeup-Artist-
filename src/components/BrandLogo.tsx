"use client";

import { useId } from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  xs: "h-7 w-7",
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-14 w-14",
};

export default function BrandLogo({
  variant = "dark",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const roseId = `k-rose-${uid}`;
  const darkId = `k-dark-${uid}`;

  const isDarkSeal = variant === "dark";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${SIZE_MAP[size]} shrink-0 ${className}`}
    >
      <defs>
        <linearGradient
          id={roseId}
          x1="16"
          y1="12"
          x2="104"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FAF6F2" />
          <stop offset="42%" stopColor="#E0B6A0" />
          <stop offset="100%" stopColor="#A87158" />
        </linearGradient>
        <linearGradient
          id={darkId}
          x1="0"
          y1="0"
          x2="120"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#281D1A" />
          <stop offset="100%" stopColor="#120D0C" />
        </linearGradient>
      </defs>

      {/* Outer luxury seal */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill={isDarkSeal ? `url(#${darkId})` : "rgba(250, 246, 242, 0.08)"}
        stroke={`url(#${roseId})`}
        strokeWidth="2.2"
      />

      {/* Inner hairline crest ring */}
      <circle
        cx="60"
        cy="60"
        r="48.5"
        stroke={`url(#${roseId})`}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />

      {/* Top 4-point starlight accent */}
      <path
        d="M60 14.5L61.7 18.8L66 20.5L61.7 22.2L60 26.5L58.3 22.2L54 20.5L58.3 18.8L60 14.5Z"
        fill={`url(#${roseId})`}
      />

      {/* Single Sculpted Editorial K */}
      <path
        d="M44 35V85M38.5 35H49.5M38.5 85H49.5"
        stroke={`url(#${roseId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44.5 60.5C56 55 66 44 79 35.5M73.5 35.5H83"
        stroke={`url(#${roseId})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52.5 55.5C61 65 69.5 75.5 79.5 85M73.5 85H84"
        stroke={`url(#${roseId})`}
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle sparkle & signature arc */}
      <path
        d="M84 56L85 58.5L87.5 59.5L85 60.5L84 63L83 60.5L80.5 59.5L83 58.5L84 56Z"
        fill={`url(#${roseId})`}
        fillOpacity="0.9"
      />
      <path
        d="M41 94.5C52 98.5 68 98.5 79 94.5"
        stroke={`url(#${roseId})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
    </svg>
  );
}
