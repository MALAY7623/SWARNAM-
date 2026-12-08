import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
  darkBackdrop?: boolean;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  aspectClass = '',
  eager = false,
  darkBackdrop = false,
}: LuxuryImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center text-center p-3 overflow-hidden ${
          darkBackdrop
            ? 'bg-heritage-green-deep text-champagne'
            : 'bg-warm-ivory text-heritage-green'
        } ${aspectClass} ${className}`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="opacity-70 shrink-0"
        >
          <path
            d="M20 3L35 20L20 37L5 20L20 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M20 9L29 20L20 31L11 20L20 9Z"
            stroke="#B3945B"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="20" r="2.2" fill="#B3945B" />
        </svg>
        <span className="mt-2 font-serif text-[10px] tracking-[0.14em] uppercase opacity-75 truncate max-w-full">
          Svarnam
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
