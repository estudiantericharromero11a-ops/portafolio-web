import React from 'react';

interface DevSysLogoProps {
  className?: string;
}

export const DevSysLogo: React.FC<DevSysLogoProps> = ({ className = 'h-8 w-8' }) => {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.5 12.5 19 14.2 19 29.5 4.5 27.8Z M12 4.5 30 6.2 30 22.7 12 21Z M4.5 12.5 12 4.5 M19 14.2 30 6.2 M19 29.5 30 22.7 M4.5 27.8 12 21Z"
        stroke="#89ceff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 15.5 17 16.7 17 24.7 9 23.5Z M13.5 10 22 10.9 22 19.8 13.5 18.9Z M9 15.5 13.5 10 M17 16.7 22 10.9 M17 24.7 22 19.8 M9 23.5 13.5 18.9Z"
        stroke="#4edea3"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m4.5 12.5 4.5 3m10-1.3-2 2.5m2 12.8-2-5.8m-12.5 4.1L9 23.5M12 4.5l1.5 5.5m16-3.8L22 10.9m8 11.8-8-2.9m-17.5 8 4.5-4.3"
        stroke="#89ceff"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
};
