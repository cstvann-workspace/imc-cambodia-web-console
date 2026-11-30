export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 6c2.8 4.2 6.8 7 12 8-2.4 8.2-6.8 13.8-12 22-5.2-8.2-9.6-13.8-12-22 5.2-1 9.2-3.8 12-8Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M24 8c2.4 3.6 5.8 6 10.4 6.8-2 6.8-5.8 11.6-10.4 18.7C19.4 26.4 15.6 21.6 13.6 14.8 18.2 14 21.6 11.6 24 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 16v16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16 42h16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M19 38h10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
