
import React, { useState, useRef, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImageThumbnailProps {
  src: string;
  alt: string;
  onClick: () => void;
  className?: string;
}

const ImageThumbnail: React.FC<ImageThumbnailProps> = ({ src, alt, onClick, className = '' }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!src || isVisible) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observerRef.current?.disconnect();
        }
      },
      {
        rootMargin: '50px',
        threshold: 0.1
      }
    );

    if (containerRef.current) {
      observerRef.current.observe(containerRef.current);
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, [src, isVisible]);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
    setImageLoaded(true);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    setImageLoaded(false);
  };

  // Reset states when src changes
  useEffect(() => {
    if (src) {
      setHasError(false);
      setIsLoading(true);
      setImageLoaded(false);
    }
  }, [src]);

  return (
    <div 
      ref={containerRef}
      className={`relative cursor-pointer border rounded-lg overflow-hidden bg-gray-100 hover:bg-gray-200 transition-colors ${className}`}
      onClick={onClick}
    >
      {isLoading && !imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <ImageIcon className="h-4 w-4 text-gray-400 animate-pulse" />
        </div>
      )}
      
      {hasError ? (
        <div className="w-full h-full flex items-center justify-center bg-red-50">
          <ImageIcon className="h-4 w-4 text-red-400" />
        </div>
      ) : (
        isVisible && (
          <img
            src={src}
            alt={alt}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleLoad}
            onError={handleError}
            loading="lazy"
            decoding="async"
          />
        )
      )}
    </div>
  );
};

export default ImageThumbnail;
