export function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ADE9B" />
          <stop offset="1" stopColor="#F5C26B" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#mk)" />
      <path d="M21.5 11.2c-1-1.6-2.9-2.5-5.2-2.5-3 0-5 1.5-5 3.7 0 2.2 1.7 3 4.6 3.7 2.4.6 3.1 1 3.1 1.9 0 .9-.9 1.5-2.3 1.5-1.6 0-2.8-.7-3.6-1.9l-2.1 1.7c1.1 1.8 3.2 2.9 5.7 2.9 3.2 0 5.2-1.6 5.2-4 0-2.3-1.7-3.2-4.5-3.8-2.2-.5-3.1-.9-3.1-1.7 0-.8.8-1.3 2-1.3 1.2 0 2.1.5 2.8 1.4z" fill="#07130D" />
    </svg>
  );
}

