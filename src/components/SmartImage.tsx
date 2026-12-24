import React, { useEffect, useRef, useState } from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  shimmerClassName?: string;
  eager?: boolean;
  priority?: 'high' | 'low' | 'auto';
}

/**
 * Lightweight progressive image component:
 * - Shows a soft pastel shimmer while downloading (no blank box or layout jump)
 * - Uses native lazy-loading + async decoding for instant page responsiveness
 * - Smoothly fades in on load, and renders immediately if already cached
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  wrapperClassName = '',
  shimmerClassName = '',
  className = '',
  eager = false,
  priority = 'auto',
  onLoad,
  alt,
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [rest.src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 smart-shimmer ${shimmerClassName}`}
        />
      )}
      <img
        ref={imgRef}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...({ fetchpriority: priority } as Record<string, string>)}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`${className} transition-[opacity,transform] duration-500 ease-out ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
        }`}
        {...rest}
      />
    </div>
  );
};
