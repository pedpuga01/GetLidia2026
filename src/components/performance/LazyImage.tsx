import React, { useState } from 'react';
import { useIntersectionObserver } from '@/lib/hooks/useIntersectionObserver';
import { cn } from '@/lib/utils';

type LazyImageProps = {
  src: string;
  alt: string;
  className?: string;
  placeholderClassName?: string;
};

export function LazyImage({ src, alt, className, placeholderClassName }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="relative">
      {!isLoaded && (
        <div 
          className={cn(
            'animate-pulse bg-gray-200',
            placeholderClassName
          )} 
        />
      )}
      {isIntersecting && (
        <img
          src={src}
          alt={alt}
          className={cn(
            'transition-opacity duration-300',
            !isLoaded && 'opacity-0',
            isLoaded && 'opacity-100',
            className
          )}
          onLoad={() => setIsLoaded(true)}
        />
      )}
    </div>
  );
}