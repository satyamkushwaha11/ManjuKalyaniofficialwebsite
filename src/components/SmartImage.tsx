import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-cream via-amber-50 to-orange-100/80 text-maroon/80 p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-3xl font-display-serif text-saffron mb-2" aria-hidden="true">
          ॐ
        </span>
        <span className="text-sm font-medium text-stone-700 line-clamp-2 max-w-[220px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
};

export default SmartImage;
