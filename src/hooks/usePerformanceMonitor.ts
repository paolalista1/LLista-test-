
import { useEffect, useRef } from 'react';

interface PerformanceOptions {
  componentName: string;
  threshold?: number; // ms
}

export const usePerformanceMonitor = ({ componentName, threshold = 16 }: PerformanceOptions) => {
  const renderStart = useRef<number>(0);
  const mountTime = useRef<number>(0);

  useEffect(() => {
    mountTime.current = performance.now();
    return () => {
      // Component unmount cleanup
    };
  }, []);

  useEffect(() => {
    renderStart.current = performance.now();
  });

  useEffect(() => {
    const renderEnd = performance.now();
    const renderTime = renderEnd - renderStart.current;
    
    // Only log in development and if render time exceeds threshold
    if (process.env.NODE_ENV === 'development' && renderTime > threshold) {
      console.warn(`${componentName} render took ${renderTime.toFixed(2)}ms (threshold: ${threshold}ms)`);
    }
  });

  const logPerformanceMarker = (operation: string) => {
    if (process.env.NODE_ENV === 'development') {
      performance.mark(`${componentName}-${operation}`);
    }
  };

  return { logPerformanceMarker };
};
