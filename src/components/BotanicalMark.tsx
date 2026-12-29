interface BotanicalMarkProps {
  className?: string;
}

export function BotanicalMark({className = 'w-6 h-6 text-forest-800'}: BotanicalMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 33C13 27 20 19 29 9"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M19 20C14 19 10 15.5 11.5 10.5C16.5 10 20 13.5 19 20Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 25C19 26 24 23.5 26 19C21 17 16 20 14 25Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M25 13C24 8.5 27 5.5 31.5 6C31.5 10.5 28.5 13.5 25 13Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
