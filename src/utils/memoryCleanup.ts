
import React from 'react';

class MemoryManager {
  private imageCache = new Map<string, string>();
  private maxCacheSize = 50; // Maximum number of images to cache
  private cleanupInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.startCleanupInterval();
  }

  // Cache management for images
  cacheImage(key: string, imageData: string) {
    // Remove oldest entries if cache is full
    if (this.imageCache.size >= this.maxCacheSize) {
      const firstKey = this.imageCache.keys().next().value;
      this.imageCache.delete(firstKey);
    }
    
    this.imageCache.set(key, imageData);
  }

  getCachedImage(key: string): string | undefined {
    return this.imageCache.get(key);
  }

  clearImageCache() {
    this.imageCache.clear();
  }

  // Clean up blob URLs to prevent memory leaks
  cleanupBlobUrls(urls: string[]) {
    urls.forEach(url => {
      if (url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    });
  }

  // Force garbage collection if available (Chrome DevTools)
  forceGarbageCollection() {
    if ('gc' in window && typeof (window as any).gc === 'function') {
      (window as any).gc();
    }
  }

  // Monitor memory usage and trigger cleanup when needed
  checkMemoryPressure(): boolean {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      const usedMB = memory.usedJSHeapSize / 1024 / 1024;
      const limitMB = memory.jsHeapSizeLimit / 1024 / 1024;
      
      // If using more than 80% of available memory
      if (usedMB / limitMB > 0.8) {
        console.warn(`High memory usage detected: ${usedMB.toFixed(1)}MB / ${limitMB.toFixed(1)}MB`);
        return true;
      }
    }
    return false;
  }

  // Automatic cleanup when memory pressure is high
  performMemoryCleanup() {
    if (this.checkMemoryPressure()) {
      console.log('Performing memory cleanup...');
      
      // Clear image cache
      this.clearImageCache();
      
      // Force garbage collection if available
      this.forceGarbageCollection();
      
      // Trigger cleanup in other components
      window.dispatchEvent(new CustomEvent('memory-cleanup'));
      
      return true;
    }
    return false;
  }

  private startCleanupInterval() {
    // Check memory every 30 seconds
    this.cleanupInterval = setInterval(() => {
      this.performMemoryCleanup();
    }, 30000);
  }

  destroy() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
    this.clearImageCache();
  }
}

export const memoryManager = new MemoryManager();

// Hook for components to use memory management
export const useMemoryCleanup = (onCleanup?: () => void) => {
  React.useEffect(() => {
    const handleCleanup = () => {
      if (onCleanup) {
        onCleanup();
      }
    };

    window.addEventListener('memory-cleanup', handleCleanup);
    
    return () => {
      window.removeEventListener('memory-cleanup', handleCleanup);
    };
  }, [onCleanup]);
};
