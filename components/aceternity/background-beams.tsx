"use client";

export function BackgroundBeams() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute h-full w-full opacity-[0.15]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute h-px w-full animate-pulse bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
          style={{ top: `${25 + i * 25}%` }}
        />
      ))}
    </div>
  );
}
