export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="20" cy="6" r="3.8" fill="var(--zentise-red, #dc2626)" />
      <circle cx="20" cy="24" r="11" stroke="currentColor" strokeWidth="3" fill="none" />
      <path
        d="M27.5 30.5 L33.5 38.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
