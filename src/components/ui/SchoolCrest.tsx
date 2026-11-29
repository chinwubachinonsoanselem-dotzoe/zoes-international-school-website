import React from 'react';

interface SchoolCrestProps {
  className?: string;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4L56 12V31C56 45.5 45.4 56.8 32 60C18.6 56.8 8 45.5 8 31V12L32 4Z"
        fill="#0B1F4B"
        stroke="#D49A1A"
        strokeWidth="3"
      />
      <path
        d="M32 9.5L50.5 15.8V30.8C50.5 42.3 42.3 51.4 32 54.4C21.7 51.4 13.5 42.3 13.5 30.8V15.8L32 9.5Z"
        stroke="#FACC15"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M20 27.5C24.5 25.2 28.5 25.8 32 28.5C35.5 25.8 39.5 25.2 44 27.5V41.5C39.5 39.2 35.5 39.8 32 42.2C28.5 39.8 24.5 39.2 20 41.5V27.5Z"
        fill="#FFFFFF"
        stroke="#D49A1A"
        strokeWidth="1.5"
      />
      <path d="M32 28.5V42.2" stroke="#0B1F4B" strokeWidth="1.5" />
      <path
        d="M32 14L34.2 19.2L39.8 19.6L35.4 23.2L36.8 28.6L32 25.5L27.2 28.6L28.6 23.2L24.2 19.6L29.8 19.2L32 14Z"
        fill="#FACC15"
      />
    </svg>
  );
};
