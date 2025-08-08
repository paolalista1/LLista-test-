
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface InventoryImagePreviewProps {
  imageUrl: string | null;
  dressNumber: string;
  className?: string;
  enableLazyLoading?: boolean;
}

const InventoryImagePreview: React.FC<InventoryImagePreviewProps> = ({ 
  imageUrl, 
  dressNumber, 
  className = 'w-20 h-20',
  enableLazyLoading = true
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(!enableLazyLoading);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Enhanced image URL extraction with better error handling and multiple fallbacks
  const firstImageUrl = useMemo(() => {
    if (!imageUrl || imageUrl.trim() === '' || imageUrl === 'placeholder.jpg') {
      return null;
    }
    
    try {
      const trimmedUrl = imageUrl.trim();
      
      // Handle new separator format first
      if (trimmedUrl.includes('|||SEPARATOR|||')) {
        const urls = trimmedUrl.split('|||SEPARATOR|||')
          .map(url => url.trim())
          .filter(url => url.length > 0 && url !== 'placeholder.jpg' && url !== 'null' && url !== 'undefined');
        
        // Find first valid URL (prioritize http/https, then data URLs)
        const httpUrl = urls.find(url => url.startsWith('http'));
        const dataUrl = urls.find(url => url.startsWith('data:image/'));
        return httpUrl || dataUrl || (urls.length > 0 ? urls[0] : null);
      }
      
      // Handle single URL case
      if (!trimmedUrl.includes(',')) {
        if (trimmedUrl === 'null' || trimmedUrl === 'undefined') return null;
        return trimmedUrl.length > 0 ? trimmedUrl : null;
      }
      
      // Enhanced comma-separated format parsing
      const parts = trimmedUrl.split(',').map(part => part.trim());
      const validParts = parts.filter(part => 
        part.length > 0 && 
        part !== 'placeholder.jpg' && 
        part !== 'null' && 
        part !== 'undefined'
      );
      
      if (validParts.length === 0) return null;
      
      // Try to reconstruct base64 data URLs that might have been split
      const reconstructedUrls = [];
      let currentUrl = '';
      
      for (const part of validParts) {
        if (part.startsWith('data:image/')) {
          // Start of new data URL
          if (currentUrl) reconstructedUrls.push(currentUrl);
          currentUrl = part;
        } else if (part.startsWith('http')) {
          // HTTP URL
          if (currentUrl) reconstructedUrls.push(currentUrl);
          reconstructedUrls.push(part);
          currentUrl = '';
        } else if (currentUrl.startsWith('data:image/')) {
          // Continuation of data URL
          currentUrl += ',' + part;
        } else if (!currentUrl) {
          // Standalone part
          reconstructedUrls.push(part);
        }
      }
      
      if (currentUrl) reconstructedUrls.push(currentUrl);
      
      // Prioritize valid URLs
      const httpUrl = reconstructedUrls.find(url => url.startsWith('http'));
      const dataUrl = reconstructedUrls.find(url => url.startsWith('data:image/'));
      return httpUrl || dataUrl || (reconstructedUrls.length > 0 ? reconstructedUrls[0] : null);
      
    } catch (error) {
      console.error(`Error parsing image for dress ${dressNumber}:`, error, 'Original URL:', imageUrl);
      return null;
    }
  }, [imageUrl, dressNumber]);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!firstImageUrl || !enableLazyLoading || isVisible) return;

    const currentElement = imgRef.current?.parentElement;
    if (!currentElement) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observerRef.current?.disconnect();
        }
      },
      {
        rootMargin: '100px',
        threshold: 0.1
      }
    );

    observerRef.current.observe(currentElement);

    return () => {
      observerRef.current?.disconnect();
    };
  }, [firstImageUrl, enableLazyLoading, isVisible]);

  const handleError = () => {
    console.log(`Image failed to load for dress ${dressNumber}:`, firstImageUrl);
    
    // Try to retry a few times before giving up
    if (retryCount < 2 && firstImageUrl) {
      setTimeout(() => {
        setRetryCount(prev => prev + 1);
        setHasError(false);
        setIsLoading(true);
        setImageLoaded(false);
      }, 1000 * (retryCount + 1)); // Increasing delay
    } else {
      setHasError(true);
      setIsLoading(false);
      setImageLoaded(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
    setImageLoaded(true);
    setRetryCount(0);
  };

  // Reset states when URL changes
  useEffect(() => {
    if (firstImageUrl) {
      setHasError(false);
      setIsLoading(true);
      setImageLoaded(false);
      setRetryCount(0);
    }
  }, [firstImageUrl]);

  if (!firstImageUrl || hasError) {
    return (
      <div className={`${className} bg-gray-100 border rounded-md flex items-center justify-center`}>
        <ImageIcon className="h-8 w-8 text-gray-400" />
      </div>
    );
  }

  return (
    <div className={`${className} relative bg-gray-100 border rounded-md overflow-hidden`}>
      {isLoading && !imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <ImageIcon className="h-8 w-8 text-gray-400 animate-pulse" />
        </div>
      )}
      {isVisible && (
        <img
          ref={imgRef}
          src={firstImageUrl}
          alt={`Dress ${dressNumber}`}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={handleLoad}
          onError={handleError}
          loading={enableLazyLoading ? "lazy" : "eager"}
          decoding="async"
          key={`${firstImageUrl}-${retryCount}`} // Force re-render on retry
        />
      )}
    </div>
  );
};

export default InventoryImagePreview;
