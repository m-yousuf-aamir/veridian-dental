import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "w-6 h-6" }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 5.2H7.8L12 16.2L16.2 5.2H20.5L13.4 20.5H10.6L3.5 5.2Z"
        fill="currentColor"
      />
      <path
        d="M12 3.2L14.3 6L12 8.8L9.7 6L12 3.2Z"
        fill="currentColor"
        opacity="0.82"
      />
    </svg>
  );
}
