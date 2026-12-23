import {useState} from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-[#F8F7F4] p-6 text-center text-[#171717]"
      >
        <svg
          width="48"
          height="24"
          viewBox="0 0 48 24"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C8A97E]"
        >
          <path
            d="M4 17.5C4 14 7.5 10.5 12 10.5C16.5 10.5 19.5 13.5 23.5 14C28.5 14.6 33 13 38.5 10C41 8.6 44 10.5 44 14.2V18.5C44 19.6 43.1 20.5 42 20.5H6C4.9 20.5 4 19.6 4 18.5V17.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M4 17.5H44" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-display text-sm font-medium tracking-wide text-[#171717]/80">
          {fallbackTitle || 'NAZARIM AYAKKABI'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
